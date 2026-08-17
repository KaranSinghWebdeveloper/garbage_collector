import { db } from '../config/database.js';
import { PaymentEntity, PaymentStatus, PaymentMethod, PaymentProvider } from '../types/index.js';

export interface CreatePaymentData {
  user_id: string;
  pickup_request_id?: string;
  subscription_id?: string;
  amount: number;
  currency?: string;
  payment_method?: PaymentMethod;
  provider?: PaymentProvider;
  provider_transaction_id?: string;
  provider_order_id?: string;
  metadata?: Record<string, any>;
}

export class PaymentRepository {
  async findById(id: string): Promise<PaymentEntity | null> {
    const res = await db.query<PaymentEntity>(
      `SELECT * FROM payments WHERE id = $1`,
      [id],
    );
    return res.rows[0] || null;
  }

  async findByTransactionId(providerTxnId: string): Promise<PaymentEntity | null> {
    const res = await db.query<PaymentEntity>(
      `SELECT * FROM payments WHERE provider_transaction_id = $1`,
      [providerTxnId],
    );
    return res.rows[0] || null;
  }

  async create(data: CreatePaymentData): Promise<PaymentEntity> {
    const res = await db.query<PaymentEntity>(
      `INSERT INTO payments (
        user_id, pickup_request_id, subscription_id, amount, currency, payment_status, payment_method, provider, provider_transaction_id, provider_order_id, metadata
       ) VALUES ($1, $2, $3, $4, $5, 'PENDING', $6, $7, $8, $9, $10)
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
        data.metadata ? JSON.stringify(data.metadata) : null,
      ],
    );
    return res.rows[0];
  }

  async updateStatus(id: string, status: PaymentStatus, providerTxnId?: string, failureReason?: string): Promise<PaymentEntity | null> {
    const res = await db.query<PaymentEntity>(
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
