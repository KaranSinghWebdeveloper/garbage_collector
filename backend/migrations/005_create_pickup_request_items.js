/* eslint-disable @typescript-eslint/no-var-requires */
exports.up = (pgm) => {
  pgm.sql(`
    CREATE TABLE pickup_request_items (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      pickup_request_id UUID NOT NULL,
      waste_type_id UUID NOT NULL,
      estimated_quantity NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
      actual_quantity NUMERIC(10, 2) NULL,
      unit VARCHAR(20) NOT NULL DEFAULT 'KG',
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX idx_pickup_request_items_request_id ON pickup_request_items(pickup_request_id);
    CREATE INDEX idx_pickup_request_items_waste_type_id ON pickup_request_items(waste_type_id);
  `);
};

exports.down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS pickup_request_items CASCADE;
  `);
};
