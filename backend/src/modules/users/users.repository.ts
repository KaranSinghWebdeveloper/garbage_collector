import { pool } from '../../database/pool.js';
import { UserEntity, SafeUser } from '../auth/auth.types.js';

export class UserRepository {
  async findById(id: string): Promise<UserEntity | null> {
    const res = await pool.query<UserEntity>(
      `SELECT * FROM users WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    return res.rows[0] || null;
  }

  async updateProfile(id: string, name?: string, phone?: string): Promise<SafeUser | null> {
    const res = await pool.query<UserEntity>(
      `UPDATE users
       SET name = COALESCE($1, name),
           phone = COALESCE($2, phone),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3 AND deleted_at IS NULL
       RETURNING id, name, email, phone, role, status, last_login_at, created_at, updated_at, deleted_at`,
      [name || null, phone || null, id],
    );
    return res.rows[0] || null;
  }
}

export const userRepository = new UserRepository();
