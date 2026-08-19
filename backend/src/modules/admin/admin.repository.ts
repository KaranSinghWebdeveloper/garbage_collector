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

  async findAllCollectors(): Promise<any[]> {
    const res = await pool.query(
      `SELECT 
         u.id, u.name, u.email, u.phone, u.status as user_status, u.created_at,
         cp.id as profile_id, cp.collector_code, cp.vehicle_number, cp.vehicle_type,
         cp.availability_status, cp.verification_status, cp.rating_average,
         cp.total_completed_pickups, cp.shift_preference, cp.hub_address, cp.hub_lat, cp.hub_lng
       FROM users u
       LEFT JOIN collector_profiles cp ON u.id = cp.user_id AND cp.deleted_at IS NULL
       WHERE u.role = 'COLLECTOR' AND u.deleted_at IS NULL
       ORDER BY u.created_at DESC`
    );
    return res.rows;
  }

  async findAllCustomers(): Promise<any[]> {
    const res = await pool.query(
      `SELECT 
         u.id, u.name, u.email, u.phone, u.status as user_status, u.created_at,
         s.id as subscription_id, s.status as subscription_status, sp.name as plan_name
       FROM users u
       LEFT JOIN subscriptions s ON u.id = s.customer_id AND s.status = 'ACTIVE'
       LEFT JOIN subscription_plans sp ON s.subscription_plan_id = sp.id
       WHERE u.role = 'CUSTOMER' AND u.deleted_at IS NULL
       ORDER BY u.created_at DESC`
    );
    return res.rows;
  }

  async findCustomerById(customerId: string): Promise<any> {
    const userRes = await pool.query(
      `SELECT id, name, email, phone, status, created_at FROM users WHERE id = $1 AND role = 'CUSTOMER' AND deleted_at IS NULL`,
      [customerId],
    );
    if (userRes.rows.length === 0) return null;

    const user = userRes.rows[0];

    const addrRes = await pool.query(
      `SELECT * FROM addresses WHERE user_id = $1 AND deleted_at IS NULL ORDER BY is_default DESC, created_at DESC`,
      [customerId],
    );

    const subRes = await pool.query(
      `SELECT s.*, sp.name as plan_name, sp.price
       FROM subscriptions s
       LEFT JOIN subscription_plans sp ON s.subscription_plan_id = sp.id
       WHERE s.customer_id = $1 AND s.status = 'ACTIVE' LIMIT 1`,
      [customerId],
    );

    const pickupRes = await pool.query(
      `SELECT COUNT(*) as total,
              COUNT(*) FILTER (WHERE status IN ('COLLECTED', 'COMPLETED')) as completed
       FROM pickup_requests WHERE customer_id = $1`,
      [customerId],
    );

    return {
      user,
      addresses: addrRes.rows,
      subscription: subRes.rows[0] || null,
      stats: {
        totalPickups: parseInt(pickupRes.rows[0]?.total || '0', 10),
        completedPickups: parseInt(pickupRes.rows[0]?.completed || '0', 10),
      },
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
