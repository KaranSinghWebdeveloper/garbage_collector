import { pool } from '../../database/pool.js';
import { CreateRecyclingRequestDto, RecyclingRequestEntity } from './recycling.types.js';

export class RecyclingService {
  async getCustomerRequests(customerId: string): Promise<RecyclingRequestEntity[]> {
    const res = await pool.query<RecyclingRequestEntity>(
      `SELECT * FROM pickup_requests
       WHERE customer_id = $1 AND pickup_type = 'RECYCLING'
       ORDER BY created_at DESC`,
      [customerId],
    );
    return res.rows;
  }

  async createRequest(customerId: string, data: CreateRecyclingRequestDto): Promise<RecyclingRequestEntity> {
    const res = await pool.query<RecyclingRequestEntity>(
      `INSERT INTO pickup_requests (
        customer_id, address_id, scheduled_at, pickup_type, notes, status, estimated_amount
       ) VALUES ($1, $2, $3, 'RECYCLING', $4, 'REQUESTED', $5)
       RETURNING *`,
      [
        customerId,
        data.address_id,
        new Date(data.scheduled_date),
        `Recyclable Materials: ${data.materials.join(', ')}`,
        (data.estimated_weight_kg || 1) * 15.00,
      ],
    );
    return res.rows[0];
  }

  async getAllForAdmin(): Promise<RecyclingRequestEntity[]> {
    const res = await pool.query<RecyclingRequestEntity>(
      `SELECT * FROM pickup_requests WHERE pickup_type = 'RECYCLING' ORDER BY created_at DESC`,
    );
    return res.rows;
  }
}

export const recyclingService = new RecyclingService();
