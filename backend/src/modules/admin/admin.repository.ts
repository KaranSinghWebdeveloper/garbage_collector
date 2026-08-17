import { pool } from '../../database/pool.js';
import { UserEntity } from '../auth/auth.types.js';

export class AdminRepository {
  async findAllUsers(limit: number, offset: number, role?: string, status?: string): Promise<{ rows: UserEntity[]; count: number }> {
    let countQuery = `SELECT COUNT(*) FROM users WHERE deleted_at IS NULL`;
    let dataQuery = `SELECT id, name, email, phone, role, status, last_login_at, created_at, updated_at FROM users WHERE deleted_at IS NULL`;
    const params: any[] = [];

    if (role) {
      params.push(role);
      countQuery += ` AND role = $${params.length}`;
      dataQuery += ` AND role = $${params.length}`;
    }

    if (status) {
      params.push(status);
      countQuery += ` AND status = $${params.length}`;
      dataQuery += ` AND status = $${params.length}`;
    }

    dataQuery += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;

    const countRes = await pool.query(countQuery, params);
    const dataRes = await pool.query<UserEntity>(dataQuery, [...params, limit, offset]);

    return {
      rows: dataRes.rows,
      count: parseInt(countRes.rows[0].count, 10),
    };
  }

  async updateUserStatus(id: string, status: string): Promise<boolean> {
    const res = await pool.query(
      `UPDATE users SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND deleted_at IS NULL`,
      [status, id],
    );
    return (res.rowCount ?? 0) > 0;
  }
}

export const adminRepository = new AdminRepository();
