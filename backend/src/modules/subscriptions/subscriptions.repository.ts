import { pool } from '../../database/pool.js';
import { SubscriptionEntity, SubscriptionPlanEntity } from './subscriptions.types.js';

export class SubscriptionRepository {
  async findPlanById(planId: string): Promise<SubscriptionPlanEntity | null> {
    const res = await pool.query<SubscriptionPlanEntity>(
      `SELECT * FROM subscription_plans WHERE id = $1 AND deleted_at IS NULL`,
      [planId],
    );
    return res.rows[0] || null;
  }

  async findAllPlans(): Promise<SubscriptionPlanEntity[]> {
    const res = await pool.query<SubscriptionPlanEntity>(
      `SELECT * FROM subscription_plans WHERE is_active = TRUE AND deleted_at IS NULL ORDER BY price ASC`,
    );
    return res.rows;
  }

  async findById(id: string, customerId?: string): Promise<SubscriptionEntity | null> {
    let query = `SELECT * FROM subscriptions WHERE id = $1`;
    const params: any[] = [id];
    if (customerId) {
      query += ` AND customer_id = $2`;
      params.push(customerId);
    }
    const res = await pool.query<SubscriptionEntity>(query, params);
    return res.rows[0] || null;
  }

  async findByRazorpaySubscriptionId(razorpaySubId: string): Promise<SubscriptionEntity | null> {
    const res = await pool.query<SubscriptionEntity>(
      `SELECT * FROM subscriptions WHERE razorpay_subscription_id = $1`,
      [razorpaySubId],
    );
    return res.rows[0] || null;
  }

  async findByCustomerId(customerId: string): Promise<SubscriptionEntity[]> {
    const res = await pool.query<SubscriptionEntity>(
      `SELECT * FROM subscriptions WHERE customer_id = $1 ORDER BY created_at DESC`,
      [customerId],
    );
    return res.rows;
  }

  async createSubscription(data: {
    customer_id: string;
    address_id: string;
    subscription_plan_id: string;
    start_date: string;
    next_pickup_at?: Date;
    razorpay_subscription_id?: string;
    razorpay_plan_id?: string;
  }): Promise<SubscriptionEntity> {
    const res = await pool.query<SubscriptionEntity>(
      `INSERT INTO subscriptions (
        customer_id, address_id, subscription_plan_id, start_date, next_pickup_at, status, razorpay_subscription_id, razorpay_plan_id
       ) VALUES ($1, $2, $3, $4, $5, 'PENDING', $6, $7)
       RETURNING *`,
      [
        data.customer_id,
        data.address_id,
        data.subscription_plan_id,
        data.start_date,
        data.next_pickup_at || null,
        data.razorpay_subscription_id || null,
        data.razorpay_plan_id || null,
      ],
    );
    return res.rows[0];
  }

  async updateStatus(id: string, status: string): Promise<boolean> {
    const res = await pool.query(
      `UPDATE subscriptions SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`,
      [status, id],
    );
    return (res.rowCount ?? 0) > 0;
  }
}

export const subscriptionRepository = new SubscriptionRepository();
