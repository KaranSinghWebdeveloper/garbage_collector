/**
 * Migration 015: Add unique constraint on (pickup_request_id, collector_id) in pickup_assignments
 */
export const up = async (pgm) => {
  await pgm.sql(`
    ALTER TABLE pickup_assignments
      ADD CONSTRAINT uq_pickup_assignments_req_collector UNIQUE (pickup_request_id, collector_id);
  `);
};

export const down = async (pgm) => {
  await pgm.sql(`
    ALTER TABLE pickup_assignments
      DROP CONSTRAINT IF EXISTS uq_pickup_assignments_req_collector;
  `);
};

