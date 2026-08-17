/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE pickup_assignments (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      pickup_request_id UUID NOT NULL,
      collector_id UUID NOT NULL,
      assignment_status VARCHAR(50) NOT NULL DEFAULT 'ASSIGNED',
      assigned_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      accepted_at TIMESTAMPTZ NULL,
      started_at TIMESTAMPTZ NULL,
      completed_at TIMESTAMPTZ NULL,
      cancelled_at TIMESTAMPTZ NULL,
      rejection_reason TEXT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX idx_pickup_assignments_request_id ON pickup_assignments(pickup_request_id);
    CREATE INDEX idx_pickup_assignments_collector_id ON pickup_assignments(collector_id);
    CREATE INDEX idx_pickup_assignments_status ON pickup_assignments(assignment_status);
    CREATE INDEX idx_pickup_assignments_coll_status ON pickup_assignments(collector_id, assignment_status);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS pickup_assignments CASCADE;
  `);
};
