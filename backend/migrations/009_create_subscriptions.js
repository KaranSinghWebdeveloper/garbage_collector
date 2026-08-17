/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE subscriptions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      customer_id UUID NOT NULL,
      address_id UUID NOT NULL,
      subscription_plan_id UUID NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE',
      start_date DATE NOT NULL,
      end_date DATE NULL,
      next_pickup_at TIMESTAMPTZ NULL,
      auto_renew BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      cancelled_at TIMESTAMPTZ NULL
    );

    CREATE INDEX idx_subscriptions_customer_id ON subscriptions(customer_id);
    CREATE INDEX idx_subscriptions_address_id ON subscriptions(address_id);
    CREATE INDEX idx_subscriptions_plan_id ON subscriptions(subscription_plan_id);
    CREATE INDEX idx_subscriptions_status ON subscriptions(status);
    CREATE INDEX idx_subscriptions_next_pickup ON subscriptions(next_pickup_at);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS subscriptions CASCADE;
  `);
};
