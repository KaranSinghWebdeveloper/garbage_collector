/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE addresses (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL,
      label VARCHAR(100) NOT NULL DEFAULT 'Home',
      address_line_1 VARCHAR(255) NOT NULL,
      address_line_2 VARCHAR(255) NULL,
      landmark VARCHAR(255) NULL,
      city VARCHAR(100) NOT NULL,
      state VARCHAR(100) NOT NULL,
      country VARCHAR(100) NOT NULL DEFAULT 'India',
      postal_code VARCHAR(20) NOT NULL,
      latitude NUMERIC(10, 7) NULL,
      longitude NUMERIC(10, 7) NULL,
      is_default BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      deleted_at TIMESTAMPTZ NULL
    );

    CREATE INDEX idx_addresses_user_id ON addresses(user_id);
    CREATE INDEX idx_addresses_lat_lng ON addresses(latitude, longitude);
    CREATE INDEX idx_addresses_user_default ON addresses(user_id, is_default);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS addresses CASCADE;
  `);
};
