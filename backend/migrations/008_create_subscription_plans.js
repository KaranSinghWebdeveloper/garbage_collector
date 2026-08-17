/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE subscription_plans (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      name VARCHAR(100) NOT NULL,
      code VARCHAR(50) NOT NULL,
      description TEXT NULL,
      frequency VARCHAR(50) NOT NULL DEFAULT 'DAILY',
      price NUMERIC(10, 2) NOT NULL,
      currency VARCHAR(3) NOT NULL DEFAULT 'INR',
      max_pickups_per_period INT NOT NULL DEFAULT 26,
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      deleted_at TIMESTAMPTZ NULL
    );

    CREATE UNIQUE INDEX idx_sub_plans_code_unique ON subscription_plans(code) WHERE deleted_at IS NULL;
    CREATE INDEX idx_sub_plans_active ON subscription_plans(is_active);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS subscription_plans CASCADE;
  `);
};
