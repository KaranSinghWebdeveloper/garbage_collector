/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    -- Add hub location and shift preference to collector_profiles
    ALTER TABLE collector_profiles
    ADD COLUMN IF NOT EXISTS shift_preference VARCHAR(50) NOT NULL DEFAULT 'MORNING',
    ADD COLUMN IF NOT EXISTS hub_address TEXT NULL,
    ADD COLUMN IF NOT EXISTS hub_lat NUMERIC(10, 6) NULL,
    ADD COLUMN IF NOT EXISTS hub_lng NUMERIC(10, 6) NULL;
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    ALTER TABLE collector_profiles
    DROP COLUMN IF EXISTS shift_preference,
    DROP COLUMN IF EXISTS hub_address,
    DROP COLUMN IF EXISTS hub_lat,
    DROP COLUMN IF EXISTS hub_lng;
  `);
};
