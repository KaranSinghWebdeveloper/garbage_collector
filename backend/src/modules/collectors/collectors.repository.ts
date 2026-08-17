import { pool } from '../../database/pool.js';
import { CollectorProfileEntity } from './collectors.types.js';

export class CollectorRepository {
  async findByUserId(userId: string): Promise<CollectorProfileEntity | null> {
    const res = await pool.query<CollectorProfileEntity>(
      `SELECT * FROM collector_profiles WHERE user_id = $1 AND deleted_at IS NULL`,
      [userId],
    );
    return res.rows[0] || null;
  }

  async updateAvailability(userId: string, availability: string): Promise<boolean> {
    const res = await pool.query(
      `UPDATE collector_profiles SET availability_status = $1, updated_at = CURRENT_TIMESTAMP WHERE user_id = $2 AND deleted_at IS NULL`,
      [availability, userId],
    );
    return (res.rowCount ?? 0) > 0;
  }
}

export const collectorRepository = new CollectorRepository();
