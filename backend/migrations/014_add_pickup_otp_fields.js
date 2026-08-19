/**
 * Migration 014: Add OTP fields and acceptance lock to pickup_requests
 */
export const up = async (pgm) => {
  await pgm.sql(`
    ALTER TABLE pickup_requests
      ADD COLUMN IF NOT EXISTS pickup_otp                VARCHAR(6),
      ADD COLUMN IF NOT EXISTS otp_verified_at           TIMESTAMP WITH TIME ZONE,
      ADD COLUMN IF NOT EXISTS accepted_by_collector_id  UUID REFERENCES users(id) ON DELETE SET NULL,
      ADD COLUMN IF NOT EXISTS accepted_at               TIMESTAMP WITH TIME ZONE;
  `);
  await pgm.sql(`
    UPDATE pickup_requests
    SET pickup_otp = LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0')
    WHERE pickup_otp IS NULL;
  `);
  await pgm.sql(`
    CREATE INDEX IF NOT EXISTS idx_pickup_requests_accepted_by
      ON pickup_requests (accepted_by_collector_id)
      WHERE accepted_by_collector_id IS NOT NULL;
  `);
};

export const down = async (pgm) => {
  await pgm.sql(`DROP INDEX IF EXISTS idx_pickup_requests_accepted_by;`);
  await pgm.sql(`
    ALTER TABLE pickup_requests
      DROP COLUMN IF EXISTS accepted_at,
      DROP COLUMN IF EXISTS accepted_by_collector_id,
      DROP COLUMN IF EXISTS otp_verified_at,
      DROP COLUMN IF EXISTS pickup_otp;
  `);
};

