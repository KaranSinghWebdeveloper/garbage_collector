import { pool } from '../../database/pool.js';
import { NotificationEntity } from './notifications.types.js';

export class NotificationRepository {
  async findByUserId(userId: string, limit: number, offset: number): Promise<{ rows: NotificationEntity[]; count: number }> {
    const countRes = await pool.query(`SELECT COUNT(*) FROM notifications WHERE user_id = $1`, [userId]);
    const dataRes = await pool.query<NotificationEntity>(
      `SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
      [userId, limit, offset],
    );
    return {
      rows: dataRes.rows,
      count: parseInt(countRes.rows[0].count, 10),
    };
  }

  async create(userId: string, type: string, title: string, message: string, data?: Record<string, any>): Promise<NotificationEntity> {
    const res = await pool.query<NotificationEntity>(
      `INSERT INTO notifications (user_id, type, title, message, data)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [userId, type, title, message, data ? JSON.stringify(data) : null],
    );
    return res.rows[0];
  }

  async markAsRead(id: string, userId: string): Promise<boolean> {
    const res = await pool.query(
      `UPDATE notifications SET is_read = TRUE, read_at = CURRENT_TIMESTAMP WHERE id = $1 AND user_id = $2`,
      [id, userId],
    );
    return (res.rowCount ?? 0) > 0;
  }

  async markAllAsRead(userId: string): Promise<number> {
    const res = await pool.query(
      `UPDATE notifications SET is_read = TRUE, read_at = CURRENT_TIMESTAMP WHERE user_id = $1 AND is_read = FALSE`,
      [userId],
    );
    return res.rowCount ?? 0;
  }
}

export const notificationRepository = new NotificationRepository();
