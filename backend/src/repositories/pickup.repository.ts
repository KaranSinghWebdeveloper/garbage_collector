import { db } from '../config/database.js';
import { PickupRequestEntity, PickupStatus, PickupType } from '../types/index.js';

export interface CreatePickupData {
  customer_id: string;
  address_id: string;
  scheduled_at: Date;
  pickup_type?: PickupType;
  notes?: string;
  estimated_amount?: number;
}

export class PickupRepository {
  async findById(id: string): Promise<PickupRequestEntity | null> {
    const res = await db.query<PickupRequestEntity>(
      `SELECT * FROM pickup_requests WHERE id = $1`,
      [id],
    );
    return res.rows[0] || null;
  }

  async findByCustomerId(customerId: string, limit: number = 20, cursorCreatedAt?: Date): Promise<PickupRequestEntity[]> {
    let query = `SELECT * FROM pickup_requests WHERE customer_id = $1`;
    const params: any[] = [customerId];

    if (cursorCreatedAt) {
      query += ` AND created_at < $2`;
      params.push(cursorCreatedAt);
    }

    query += ` ORDER BY created_at DESC LIMIT $${params.length + 1}`;
    params.push(limit);

    const res = await db.query<PickupRequestEntity>(query, params);
    return res.rows;
  }

  async findPendingByRadius(limit: number = 50): Promise<PickupRequestEntity[]> {
    const res = await db.query<PickupRequestEntity>(
      `SELECT * FROM pickup_requests WHERE status IN ('REQUESTED', 'ASSIGNED') ORDER BY scheduled_at ASC LIMIT $1`,
      [limit],
    );
    return res.rows;
  }

  async create(data: CreatePickupData): Promise<PickupRequestEntity> {
    const res = await db.query<PickupRequestEntity>(
      `INSERT INTO pickup_requests (
        customer_id, address_id, scheduled_at, pickup_type, notes, estimated_amount, status
       ) VALUES ($1, $2, $3, $4, $5, $6, 'REQUESTED')
       RETURNING *`,
      [
        data.customer_id,
        data.address_id,
        data.scheduled_at,
        data.pickup_type || 'ON_DEMAND',
        data.notes || null,
        data.estimated_amount || 0.00,
      ],
    );
    return res.rows[0];
  }

  async updateStatus(id: string, status: PickupStatus, extraData: { final_amount?: number; completed_at?: Date; cancelled_at?: Date } = {}): Promise<PickupRequestEntity | null> {
    const res = await db.query<PickupRequestEntity>(
      `UPDATE pickup_requests
       SET status = $1,
           final_amount = COALESCE($2, final_amount),
           completed_at = COALESCE($3, completed_at),
           cancelled_at = COALESCE($4, cancelled_at),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5
       RETURNING *`,
      [status, extraData.final_amount || null, extraData.completed_at || null, extraData.cancelled_at || null, id],
    );
    return res.rows[0] || null;
  }
}

export const pickupRepository = new PickupRepository();
