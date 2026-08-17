/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    -- Add Razorpay fields to subscription_plans
    ALTER TABLE subscription_plans
    ADD COLUMN IF NOT EXISTS razorpay_plan_id VARCHAR(255) NULL;

    CREATE INDEX IF NOT EXISTS idx_sub_plans_rzp_plan_id ON subscription_plans(razorpay_plan_id);

    -- Add Razorpay fields to subscriptions
    ALTER TABLE subscriptions
    ADD COLUMN IF NOT EXISTS razorpay_subscription_id VARCHAR(255) NULL,
    ADD COLUMN IF NOT EXISTS razorpay_customer_id VARCHAR(255) NULL,
    ADD COLUMN IF NOT EXISTS razorpay_plan_id VARCHAR(255) NULL;

    CREATE INDEX IF NOT EXISTS idx_subscriptions_rzp_sub_id ON subscriptions(razorpay_subscription_id);
    CREATE INDEX IF NOT EXISTS idx_subscriptions_rzp_cust_id ON subscriptions(razorpay_customer_id);

    -- Add provider_subscription_id to payments
    ALTER TABLE payments
    ADD COLUMN IF NOT EXISTS provider_subscription_id VARCHAR(255) NULL;

    CREATE INDEX IF NOT EXISTS idx_payments_provider_sub_id ON payments(provider_subscription_id);

    -- Create payment_webhook_events table for webhook idempotency
    CREATE TABLE IF NOT EXISTS payment_webhook_events (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      provider VARCHAR(50) NOT NULL,
      event_id VARCHAR(255) NOT NULL,
      event_type VARCHAR(100) NOT NULL,
      payload JSONB NOT NULL,
      signature VARCHAR(512) NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
      processed_at TIMESTAMPTZ NULL,
      error_message TEXT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_payment_webhook_events_provider_event_id
    ON payment_webhook_events(provider, event_id);

    CREATE INDEX IF NOT EXISTS idx_payment_webhook_events_status ON payment_webhook_events(status);
    CREATE INDEX IF NOT EXISTS idx_payment_webhook_events_event_type ON payment_webhook_events(event_type);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS payment_webhook_events CASCADE;
    ALTER TABLE payments DROP COLUMN IF EXISTS provider_subscription_id;
    ALTER TABLE subscriptions DROP COLUMN IF EXISTS razorpay_subscription_id, DROP COLUMN IF EXISTS razorpay_customer_id, DROP COLUMN IF EXISTS razorpay_plan_id;
    ALTER TABLE subscription_plans DROP COLUMN IF EXISTS razorpay_plan_id;
  `);
};
