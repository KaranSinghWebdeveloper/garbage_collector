/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE collector_profiles (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      collector_code VARCHAR(50) NOT NULL,
      vehicle_number VARCHAR(50) NULL,
      vehicle_type VARCHAR(50) NOT NULL DEFAULT 'AUTO_RICKSHAW',
      availability_status VARCHAR(50) NOT NULL DEFAULT 'ONLINE',
      verification_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
      rating_average NUMERIC(3, 2) NOT NULL DEFAULT 5.00,
      total_completed_pickups INT NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      deleted_at TIMESTAMPTZ NULL
    );

    CREATE UNIQUE INDEX idx_collector_profiles_user_id ON collector_profiles(user_id) WHERE deleted_at IS NULL;
    CREATE UNIQUE INDEX idx_collector_profiles_code ON collector_profiles(collector_code);
    CREATE INDEX idx_collector_profiles_availability ON collector_profiles(availability_status);
    CREATE INDEX idx_collector_profiles_verification ON collector_profiles(verification_status);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS collector_profiles CASCADE;
  `);
};
