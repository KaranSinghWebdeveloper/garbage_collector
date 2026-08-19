import { pool } from '../../database/pool.js';
import { PoolClient } from 'pg';
import { PickupRequestEntity, CreatePickupDto } from './pickups.types.js';

export class PickupRepository {
  async findById(id: string): Promise<PickupRequestEntity | null> {
    const res = await pool.query<PickupRequestEntity>(
      `SELECT * FROM pickup_requests WHERE id = $1`,
      [id],
    );
    return res.rows[0] || null;
  }

  async findByCustomerId(customerId: string, limit: number, offset: number, status?: string): Promise<{ rows: PickupRequestEntity[]; count: number }> {
    let countQuery = `SELECT COUNT(*) FROM pickup_requests WHERE customer_id = $1`;
    let dataQuery = `SELECT * FROM pickup_requests WHERE customer_id = $1`;
    const params: any[] = [customerId];

    if (status) {
      countQuery += ` AND status = $2`;
      dataQuery += ` AND status = $2`;
      params.push(status);
    }

    dataQuery += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;

    const countRes = await pool.query(countQuery, params);
    const dataRes = await pool.query<PickupRequestEntity>(dataQuery, [...params, limit, offset]);

    return {
      rows: dataRes.rows,
      count: parseInt(countRes.rows[0].count, 10),
    };
  }

  async findAssignedToCollector(collectorId: string, limit: number, offset: number): Promise<{ rows: PickupRequestEntity[]; count: number }> {
    const countRes = await pool.query(
      `SELECT COUNT(DISTINCT pr.id) FROM pickup_requests pr
       LEFT JOIN pickup_assignments pa ON pr.id = pa.pickup_request_id
       WHERE pr.accepted_by_collector_id = $1
          OR pa.collector_id = $1
          OR (pr.accepted_by_collector_id IS NULL AND pa.collector_id IS NULL AND pr.status NOT IN ('COLLECTED', 'COMPLETED', 'CANCELLED'))`,
      [collectorId],
    );

    const dataRes = await pool.query<PickupRequestEntity>(
      `SELECT DISTINCT pr.* FROM pickup_requests pr
       LEFT JOIN pickup_assignments pa ON pr.id = pa.pickup_request_id
       WHERE pr.accepted_by_collector_id = $1
          OR pa.collector_id = $1
          OR (pr.accepted_by_collector_id IS NULL AND pa.collector_id IS NULL AND pr.status NOT IN ('COLLECTED', 'COMPLETED', 'CANCELLED'))
       ORDER BY pr.created_at DESC
       LIMIT $2 OFFSET $3`,
      [collectorId, limit, offset],
    );

    return {
      rows: dataRes.rows,
      count: parseInt(countRes.rows[0]?.count || '0', 10),
    };
  }

  async create(customerId: string, data: CreatePickupDto, client?: PoolClient): Promise<PickupRequestEntity> {
    const dbClient = client || pool;
    // Generate 6-digit numeric OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const res = await dbClient.query<PickupRequestEntity>(
      `INSERT INTO pickup_requests (customer_id, address_id, scheduled_at, pickup_type, notes, estimated_amount, status, pickup_otp)
       VALUES ($1, $2, $3, $4, $5, $6, 'REQUESTED', $7)
       RETURNING *`,
      [
        customerId,
        data.address_id,
        new Date(data.scheduled_at),
        data.pickup_type || 'ON_DEMAND',
        data.notes || null,
        data.estimated_amount || 0.00,
        otp,
      ],
    );
    return res.rows[0];
  }

  async addItems(pickupRequestId: string, items: { waste_type_id: string; estimated_quantity: number; unit?: string }[], client?: PoolClient): Promise<void> {
    const dbClient = client || pool;
    for (const item of items) {
      await dbClient.query(
        `INSERT INTO pickup_request_items (pickup_request_id, waste_type_id, estimated_quantity, unit)
         VALUES ($1, $2, $3, $4)`,
        [pickupRequestId, item.waste_type_id, item.estimated_quantity, item.unit || 'KG'],
      );
    }
  }

  async updateStatus(id: string, status: string, extra: { final_amount?: number; completed_at?: Date; cancelled_at?: Date } = {}): Promise<PickupRequestEntity | null> {
    const res = await pool.query<PickupRequestEntity>(
      `UPDATE pickup_requests
       SET status = $1,
           final_amount = COALESCE($2, final_amount),
           completed_at = COALESCE($3, completed_at),
           cancelled_at = COALESCE($4, cancelled_at),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING *`,
      [status, extra.final_amount || null, extra.completed_at || null, extra.cancelled_at || null, id],
    );
    return res.rows[0] || null;
  }

  async createAssignment(pickupRequestId: string, collectorId: string, client?: PoolClient): Promise<void> {
    const dbClient = client || pool;
    await dbClient.query(
      `INSERT INTO pickup_assignments (pickup_request_id, collector_id, assignment_status)
       VALUES ($1, $2, 'ASSIGNED')`,
      [pickupRequestId, collectorId],
    );
  }
}

export const pickupRepository = new PickupRepository();
