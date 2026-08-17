import { db } from '../config/database.js';
import { UserEntity, UserRole, UserStatus } from '../types/index.js';

export interface CreateUserData {
  name: string;
  email: string;
  phone: string;
  password_hash: string;
  role?: UserRole;
  status?: UserStatus;
}

export class UserRepository {
  async findById(id: string): Promise<UserEntity | null> {
    const res = await db.query<UserEntity>(
      `SELECT * FROM users WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    return res.rows[0] || null;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const res = await db.query<UserEntity>(
      `SELECT * FROM users WHERE LOWER(email) = LOWER($1) AND deleted_at IS NULL`,
      [email],
    );
    return res.rows[0] || null;
  }

  async findByPhone(phone: string): Promise<UserEntity | null> {
    const res = await db.query<UserEntity>(
      `SELECT * FROM users WHERE phone = $1 AND deleted_at IS NULL`,
      [phone],
    );
    return res.rows[0] || null;
  }

  async create(data: CreateUserData): Promise<UserEntity> {
    const res = await db.query<UserEntity>(
      `INSERT INTO users (name, email, phone, password_hash, role, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        data.name,
        data.email,
        data.phone,
        data.password_hash,
        data.role || 'CUSTOMER',
        data.status || 'ACTIVE',
      ],
    );
    return res.rows[0];
  }

  async updateLastLogin(id: string): Promise<void> {
    await db.query(
      `UPDATE users SET last_login_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
      [id],
    );
  }

  async softDelete(id: string): Promise<boolean> {
    const res = await db.query(
      `UPDATE users SET deleted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    return (res.rowCount ?? 0) > 0;
  }
}

export const userRepository = new UserRepository();
