import { db } from '../config/database.js';
import { NotificationEntity } from '../types/index.js';

export class NotificationRepository {
  async findByUserId(userId: string, limit: number = 20): Promise<NotificationEntity[]> {
    const res = await db.query<NotificationEntity>(
      `SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2`,
      [userId, limit],
    );
    return res.rows;
  }

  async create(userId: string, type: string, title: string, message: string, data?: Record<string, any>): Promise<NotificationEntity> {
    const res = await db.query<NotificationEntity>(
      `INSERT INTO notifications (user_id, type, title, message, data)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [userId, type, title, message, data ? JSON.stringify(data) : null],
    );
    return res.rows[0];
  }

  async markAsRead(id: string, userId: string): Promise<boolean> {
    const res = await db.query(
      `UPDATE notifications SET is_read = TRUE, read_at = CURRENT_TIMESTAMP WHERE id = $1 AND user_id = $2`,
      [id, userId],
    );
    return (res.rowCount ?? 0) > 0;
  }
}

export const notificationRepository = new NotificationRepository();
