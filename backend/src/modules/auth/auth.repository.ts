import { pool } from '../../database/pool.js';
import { UserEntity } from './auth.types.js';

export class AuthRepository {
  async findById(id: string): Promise<UserEntity | null> {
    const res = await pool.query<UserEntity>(
      `SELECT * FROM users WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    return res.rows[0] || null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const res = await pool.query<UserEntity>(
      `SELECT * FROM users WHERE LOWER(email) = LOWER($1) AND deleted_at IS NULL`,
      [email],
    );
    return res.rows[0] || null;
  }

  async findByPhone(phone: string): Promise<UserEntity | null> {
    const res = await pool.query<UserEntity>(
      `SELECT * FROM users WHERE phone = $1 AND deleted_at IS NULL`,
      [phone],
    );
    return res.rows[0] || null;
  }

  async createUser(data: { name: string; email: string; phone: string; password_hash: string; role?: string }): Promise<UserEntity> {
    const res = await pool.query<UserEntity>(
      `INSERT INTO users (name, email, phone, password_hash, role, status)
       VALUES ($1, $2, $3, $4, $5, 'ACTIVE')
       RETURNING *`,
      [data.name, data.email, data.phone, data.password_hash, data.role || 'CUSTOMER'],
    );
    return res.rows[0];
  }

  async updateLastLogin(id: string): Promise<void> {
    await pool.query(
      `UPDATE users SET last_login_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
      [id],
    );
  }
}

export const authRepository = new AuthRepository();
