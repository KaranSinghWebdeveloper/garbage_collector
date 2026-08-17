import { adminRepository } from './admin.repository.js';
import { pool } from '../../database/pool.js';
import { calculatePagination, createPaginatedMeta } from '../../utils/pagination.js';
import { NotFoundError } from '../../utils/errors.js';

let systemWeeklyOffDay = 'Wednesday';
let systemOperatingRadiusKm = 15;

export class AdminService {
  async getAllUsers(page?: number, limit?: number, role?: string, status?: string) {
    const p = calculatePagination(page, limit);
    const { rows, count } = await adminRepository.findAllUsers(p.limit, p.offset, role, status);
    return {
      data: rows,
      meta: createPaginatedMeta(p.page, p.limit, count),
    };
  }

  async updateUserStatus(userId: string, status: string) {
    const updated = await adminRepository.updateUserStatus(userId, status);
    if (!updated) {
      throw new NotFoundError('User not found');
    }
    return { userId, status };
  }

  async getAdminDashboardStats() {
    const usersCountRes = await pool.query(`SELECT COUNT(*) FROM users WHERE deleted_at IS NULL`);
    const collectorsCountRes = await pool.query(`SELECT COUNT(*) FROM collector_profiles WHERE deleted_at IS NULL`);
    const todayPickupsRes = await pool.query(`SELECT COUNT(*) FROM pickup_requests WHERE DATE(scheduled_at) = CURRENT_DATE`);
    const revenueRes = await pool.query(`SELECT COALESCE(SUM(amount), 0) as total FROM payments WHERE payment_status = 'COMPLETED'`);

    return {
      totalUsers: parseInt(usersCountRes.rows[0]?.count || '0', 10),
      activeCollectors: parseInt(collectorsCountRes.rows[0]?.count || '0', 10),
      todayPickups: parseInt(todayPickupsRes.rows[0]?.count || '0', 10),
      totalRevenue: parseFloat(revenueRes.rows[0]?.total || '0'),
      systemSettings: {
        weeklyOffDay: systemWeeklyOffDay,
        operatingRadiusKm: systemOperatingRadiusKm,
      },
    };
  }

  getWeeklyOffDay() {
    return { weeklyOffDay: systemWeeklyOffDay };
  }

  setWeeklyOffDay(day: string) {
    systemWeeklyOffDay = day;
    return { weeklyOffDay: systemWeeklyOffDay };
  }

  getOperatingRadius() {
    return { operatingRadiusKm: systemOperatingRadiusKm };
  }

  setOperatingRadius(radiusKm: number) {
    systemOperatingRadiusKm = radiusKm;
    return { operatingRadiusKm: systemOperatingRadiusKm };
  }
}

export const adminService = new AdminService();
