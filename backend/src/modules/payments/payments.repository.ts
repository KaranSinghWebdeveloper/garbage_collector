import { pool } from '../../database/pool.js';
import { PaymentEntity, CreatePaymentDto } from './payments.types.js';

export class PaymentRepository {
  async findById(id: string, userId?: string): Promise<PaymentEntity | null> {
    let query = `SELECT * FROM payments WHERE id = $1`;
    const params: any[] = [id];
    if (userId) {
      query += ` AND user_id = $2`;
      params.push(userId);
    }
    const res = await pool.query<PaymentEntity>(query, params);
    return res.rows[0] || null;
  }

  async findByUserId(userId: string, limit: number, offset: number): Promise<{ rows: PaymentEntity[]; count: number }> {
    const countRes = await pool.query(`SELECT COUNT(*) FROM payments WHERE user_id = $1`, [userId]);
    const dataRes = await pool.query<PaymentEntity>(
      `SELECT * FROM payments WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
      [userId, limit, offset],
    );
    return {
      rows: dataRes.rows,
      count: parseInt(countRes.rows[0].count, 10),
    };
  }

  async create(data: CreatePaymentDto): Promise<PaymentEntity> {
    const res = await pool.query<PaymentEntity>(
      `INSERT INTO payments (
        user_id, pickup_request_id, subscription_id, amount, currency, payment_status, payment_method, provider, provider_transaction_id, provider_order_id, provider_subscription_id, metadata
       ) VALUES ($1, $2, $3, $4, $5, 'PENDING', $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
        data.user_id,
        data.pickup_request_id || null,
        data.subscription_id || null,
        data.amount,
        data.currency || 'INR',
        data.payment_method || 'UPI',
        data.provider || 'RAZORPAY',
        data.provider_transaction_id || null,
        data.provider_order_id || null,
        data.provider_subscription_id || null,
        data.metadata ? JSON.stringify(data.metadata) : null,
      ],
    );
    return res.rows[0];
  }

  async updateStatus(id: string, status: string, providerTxnId?: string, failureReason?: string): Promise<PaymentEntity | null> {
    const res = await pool.query<PaymentEntity>(
      `UPDATE payments
       SET payment_status = $1,
           provider_transaction_id = COALESCE($2, provider_transaction_id),
           paid_at = CASE WHEN $1 = 'COMPLETED' THEN CURRENT_TIMESTAMP ELSE paid_at END,
           failure_reason = COALESCE($3, failure_reason),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING *`,
      [status, providerTxnId || null, failureReason || null, id],
    );
    return res.rows[0] || null;
  }
}

export const paymentRepository = new PaymentRepository();
