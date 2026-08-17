/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE payments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      pickup_request_id UUID NULL,
      subscription_id UUID NULL,
      amount NUMERIC(10, 2) NOT NULL,
      currency VARCHAR(3) NOT NULL DEFAULT 'INR',
      payment_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
      payment_method VARCHAR(50) NOT NULL DEFAULT 'UPI',
      provider VARCHAR(50) NOT NULL DEFAULT 'RAZORPAY',
      provider_transaction_id VARCHAR(255) NULL,
      provider_order_id VARCHAR(255) NULL,
      paid_at TIMESTAMPTZ NULL,
      failure_reason TEXT NULL,
      metadata JSONB NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX idx_payments_user_id ON payments(user_id);
    CREATE INDEX idx_payments_pickup_request_id ON payments(pickup_request_id);
    CREATE INDEX idx_payments_subscription_id ON payments(subscription_id);
    CREATE INDEX idx_payments_status ON payments(payment_status);
    CREATE INDEX idx_payments_provider_txn ON payments(provider_transaction_id);
    CREATE INDEX idx_payments_created_at ON payments(created_at);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS payments CASCADE;
  `);
};
