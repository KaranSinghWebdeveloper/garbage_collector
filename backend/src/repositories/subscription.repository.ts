import { db } from '../config/database.js';
import { SubscriptionEntity, SubscriptionPlanEntity, SubscriptionStatus } from '../types/index.js';

export class SubscriptionRepository {
  async findActiveByCustomerId(customerId: string): Promise<SubscriptionEntity | null> {
    const res = await db.query<SubscriptionEntity>(
      `SELECT * FROM subscriptions WHERE customer_id = $1 AND status = 'ACTIVE' ORDER BY created_at DESC LIMIT 1`,
      [customerId],
    );
    return res.rows[0] || null;
  }

  async findAllPlans(): Promise<SubscriptionPlanEntity[]> {
    const res = await db.query<SubscriptionPlanEntity>(
      `SELECT * FROM subscription_plans WHERE is_active = TRUE AND deleted_at IS NULL ORDER BY price ASC`,
    );
    return res.rows;
  }

  async createSubscription(data: {
    customer_id: string;
    address_id: string;
    subscription_plan_id: string;
    start_date: string;
    next_pickup_at?: Date;
  }): Promise<SubscriptionEntity> {
    const res = await db.query<SubscriptionEntity>(
      `INSERT INTO subscriptions (customer_id, address_id, subscription_plan_id, start_date, next_pickup_at, status)
       VALUES ($1, $2, $3, $4, $5, 'ACTIVE')
       RETURNING *`,
      [data.customer_id, data.address_id, data.subscription_plan_id, data.start_date, data.next_pickup_at || null],
    );
    return res.rows[0];
  }

  async updateStatus(id: string, status: SubscriptionStatus): Promise<boolean> {
    const res = await db.query(
      `UPDATE subscriptions SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`,
      [status, id],
    );
    return (res.rowCount ?? 0) > 0;
  }
}

export const subscriptionRepository = new SubscriptionRepository();
