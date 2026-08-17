import { db } from '../config/database.js';
import { CollectorProfileEntity, VehicleType, CollectorAvailability, CollectorVerificationStatus } from '../types/index.js';

export interface CreateCollectorProfileData {
  user_id: string;
  collector_code: string;
  vehicle_number?: string;
  vehicle_type?: VehicleType;
}

export class CollectorRepository {
  async findByUserId(userId: string): Promise<CollectorProfileEntity | null> {
    const res = await db.query<CollectorProfileEntity>(
      `SELECT * FROM collector_profiles WHERE user_id = $1 AND deleted_at IS NULL`,
      [userId],
    );
    return res.rows[0] || null;
  }

  async findByCode(code: string): Promise<CollectorProfileEntity | null> {
    const res = await db.query<CollectorProfileEntity>(
      `SELECT * FROM collector_profiles WHERE collector_code = $1 AND deleted_at IS NULL`,
      [code],
    );
    return res.rows[0] || null;
  }

  async create(data: CreateCollectorProfileData): Promise<CollectorProfileEntity> {
    const res = await db.query<CollectorProfileEntity>(
      `INSERT INTO collector_profiles (user_id, collector_code, vehicle_number, vehicle_type)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [data.user_id, data.collector_code, data.vehicle_number || null, data.vehicle_type || 'AUTO_RICKSHAW'],
    );
    return res.rows[0];
  }

  async updateAvailability(userId: string, availability: CollectorAvailability): Promise<boolean> {
    const res = await db.query(
      `UPDATE collector_profiles SET availability_status = $1, updated_at = CURRENT_TIMESTAMP WHERE user_id = $2 AND deleted_at IS NULL`,
      [availability, userId],
    );
    return (res.rowCount ?? 0) > 0;
  }

  async incrementCompletedPickups(id: string): Promise<void> {
    await db.query(
      `UPDATE collector_profiles SET total_completed_pickups = total_completed_pickups + 1, updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
      [id],
    );
  }
}

export const collectorRepository = new CollectorRepository();
