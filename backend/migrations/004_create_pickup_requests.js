/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE pickup_requests (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      customer_id UUID NOT NULL,
      address_id UUID NOT NULL,
      scheduled_at TIMESTAMPTZ NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'REQUESTED',
      pickup_type VARCHAR(50) NOT NULL DEFAULT 'ON_DEMAND',
      notes TEXT NULL,
      estimated_amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
      final_amount NUMERIC(10, 2) NULL,
      cancelled_at TIMESTAMPTZ NULL,
      completed_at TIMESTAMPTZ NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX idx_pickup_requests_customer_id ON pickup_requests(customer_id);
    CREATE INDEX idx_pickup_requests_address_id ON pickup_requests(address_id);
    CREATE INDEX idx_pickup_requests_status ON pickup_requests(status);
    CREATE INDEX idx_pickup_requests_scheduled_at ON pickup_requests(scheduled_at);
    CREATE INDEX idx_pickup_requests_customer_status ON pickup_requests(customer_id, status);
    CREATE INDEX idx_pickup_requests_status_scheduled ON pickup_requests(status, scheduled_at);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS pickup_requests CASCADE;
  `);
};
