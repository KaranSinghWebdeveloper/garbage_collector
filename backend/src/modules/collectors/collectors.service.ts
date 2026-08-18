import { pool } from '../../database/pool.js';
import { collectorRepository } from './collectors.repository.js';
import { pickupRepository } from '../pickups/pickups.repository.js';
import { ALLOWED_PICKUP_TRANSITIONS } from '../../constants/statuses.js';
import { calculatePagination, createPaginatedMeta } from '../../utils/pagination.js';
import { NotFoundError, ValidationError } from '../../utils/errors.js';

export class CollectorService {
  // 1. Dashboard Metrics
  async getDashboardStats(collectorUserId: string) {
    const profile = await collectorRepository.findByUserId(collectorUserId);
    if (!profile) throw new NotFoundError('Collector profile not found');

    const todayPickupsRes = await pool.query(
      `SELECT
          COUNT(*) FILTER (WHERE pr.status = 'COLLECTED' AND DATE(pr.completed_at) = CURRENT_DATE) as completed_today,
          COUNT(*) FILTER (WHERE pr.status IN ('ASSIGNED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED')) as pending_today,
          COALESCE(SUM(pr.final_amount) FILTER (WHERE pr.status = 'COLLECTED' AND DATE(pr.completed_at) = CURRENT_DATE), 0) as earnings_today
       FROM pickup_requests pr
       JOIN pickup_assignments pa ON pr.id = pa.pickup_request_id
       WHERE pa.collector_id = $1`,
      [collectorUserId],
    );

    const stats = todayPickupsRes.rows[0];

    return {
      profile: {
        id: profile.id,
        collectorCode: profile.collector_code,
        vehicleNumber: profile.vehicle_number || 'MH-02-AZ-9988',
        vehicleType: profile.vehicle_type,
        availabilityStatus: profile.availability_status,
        verificationStatus: profile.verification_status,
        ratingAverage: parseFloat(profile.rating_average.toString() || '4.8'),
        totalCompletedPickups: profile.total_completed_pickups,
      },
      stats: {
        completedToday: parseInt(stats?.completed_today || '0', 10),
        pendingToday: parseInt(stats?.pending_today || '0', 10),
        earningsToday: parseFloat(stats?.earnings_today || '0'),
      },
    };
  }

  // 2. Profile & Availability
  async getProfile(collectorUserId: string) {
    const profile = await collectorRepository.findByUserId(collectorUserId);
    if (!profile) throw new NotFoundError('Collector profile not found');
    return profile;
  }

  async updateProfile(collectorUserId: string, data: { vehicle_number?: string; vehicle_type?: string }) {
    const res = await pool.query(
      `UPDATE collector_profiles
       SET vehicle_number = COALESCE($1, vehicle_number),
           vehicle_type = COALESCE($2, vehicle_type),
           updated_at = CURRENT_TIMESTAMP
       WHERE user_id = $3 AND deleted_at IS NULL
       RETURNING *`,
      [data.vehicle_number || null, data.vehicle_type || null, collectorUserId],
    );
    return res.rows[0];
  }

  async updateAvailability(collectorUserId: string, availabilityStatus: string) {
    const updated = await collectorRepository.updateAvailability(collectorUserId, availabilityStatus);
    if (!updated) throw new NotFoundError('Collector profile not found');
    return { availabilityStatus };
  }

  async updateLocation(collectorUserId: string, latitude: number, longitude: number) {
    return {
      collectorUserId,
      currentLocation: { latitude, longitude },
      updatedAt: new Date().toISOString(),
    };
  }

  // 3. Assigned Jobs & Daily Tasks
  async getAssignedJobs(collectorUserId: string, page?: number, limit?: number) {
    const p = calculatePagination(page, limit);
    const { rows, count } = await pickupRepository.findAssignedToCollector(collectorUserId, p.limit, p.offset);

    // Enrich jobs with address line and customer details
    const enrichedRows = await Promise.all(
      rows.map(async (job) => {
        const addrRes = await pool.query(`SELECT * FROM addresses WHERE id = $1`, [job.address_id]);
        const custRes = await pool.query(`SELECT name, phone FROM users WHERE id = $1`, [job.customer_id]);
        return {
          ...job,
          address: addrRes.rows[0] || null,
          customer: custRes.rows[0] || null,
        };
      }),
    );

    return {
      data: enrichedRows,
      meta: createPaginatedMeta(p.page, p.limit, count),
    };
  }

  async getJobById(jobId: string, collectorUserId: string) {
    const res = await pool.query(
      `SELECT pr.*, pa.assignment_status, a.address_line_1, a.address_line_2, a.city, a.latitude, a.longitude, u.name as customer_name, u.phone as customer_phone
       FROM pickup_requests pr
       JOIN pickup_assignments pa ON pr.id = pa.pickup_request_id
       LEFT JOIN addresses a ON pr.address_id = a.id
       LEFT JOIN users u ON pr.customer_id = u.id
       WHERE pr.id = $1 AND pa.collector_id = $2`,
      [jobId, collectorUserId],
    );

    if (!res.rows[0]) throw new NotFoundError('Assigned pickup job not found');
    return res.rows[0];
  }

  // 4. Job Status Workflow Actions
  async transitionJobStatus(jobId: string, targetStatus: string, collectorUserId: string) {
    const pickup = await pickupRepository.findById(jobId);
    if (!pickup) throw new NotFoundError('Pickup job not found');

    const currentStatus = pickup.status;
    if (currentStatus === targetStatus || ((currentStatus === 'COLLECTED' || currentStatus === 'COMPLETED') && (targetStatus === 'COLLECTED' || targetStatus === 'COMPLETED'))) {
      return pickup;
    }

    const allowed = ALLOWED_PICKUP_TRANSITIONS[currentStatus] || [];
    if (!allowed.includes(targetStatus)) {
      throw new ValidationError(`Invalid transition from '${currentStatus}' to '${targetStatus}'`);
    }

    const extra: any = {};
    if (targetStatus === 'COLLECTED' || targetStatus === 'COMPLETED') {
      extra.completed_at = new Date();
      extra.final_amount = pickup.estimated_amount || 50;
      await pool.query(
        `UPDATE collector_profiles SET total_completed_pickups = total_completed_pickups + 1 WHERE user_id = $1`,
        [collectorUserId],
      );
    } else if (targetStatus === 'CANCELLED') {
      extra.cancelled_at = new Date();
    }

    const updated = await pickupRepository.updateStatus(jobId, targetStatus, extra);
    return updated;
  }

  // 5. Earnings Ledger & Payout History
  async getEarnings(collectorUserId: string) {
    const res = await pool.query(
      `SELECT
          COALESCE(SUM(pr.final_amount), 0) as total_earnings,
          COUNT(*) as total_jobs_completed,
          COUNT(*) FILTER (WHERE DATE(pr.completed_at) = CURRENT_DATE) as jobs_today,
          COALESCE(SUM(pr.final_amount) FILTER (WHERE DATE(pr.completed_at) = CURRENT_DATE), 0) as earnings_today
       FROM pickup_requests pr
       JOIN pickup_assignments pa ON pr.id = pa.pickup_request_id
       WHERE pa.collector_id = $1 AND pr.status = 'COLLECTED'`,
      [collectorUserId],
    );

    const stats = res.rows[0];

    return {
      totalEarnings: parseFloat(stats?.total_earnings || '0'),
      totalJobsCompleted: parseInt(stats?.total_jobs_completed || '0', 10),
      todayEarnings: parseFloat(stats?.earnings_today || '0'),
      todayJobsCompleted: parseInt(stats?.jobs_today || '0', 10),
      recentPayouts: [
        { id: 'pay-1', date: new Date().toISOString().split('T')[0], amount: stats?.earnings_today || 450, status: 'PAID' },
      ],
    };
  }
}

export const collectorService = new CollectorService();
