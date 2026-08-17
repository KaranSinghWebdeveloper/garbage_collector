import { pool } from '../../database/pool.js';
import { WasteTypeEntity } from './waste-types.types.js';

export class WasteTypeRepository {
  async findAllActive(): Promise<WasteTypeEntity[]> {
    const res = await pool.query<WasteTypeEntity>(
      `SELECT * FROM waste_types WHERE is_active = TRUE ORDER BY name ASC`,
    );
    return res.rows;
  }

  async findById(id: string): Promise<WasteTypeEntity | null> {
    const res = await pool.query<WasteTypeEntity>(
      `SELECT * FROM waste_types WHERE id = $1`,
      [id],
    );
    return res.rows[0] || null;
  }

  async create(name: string, code: string, description?: string): Promise<WasteTypeEntity> {
    const res = await pool.query<WasteTypeEntity>(
      `INSERT INTO waste_types (name, code, description) VALUES ($1, UPPER($2), $3) RETURNING *`,
      [name, code, description || null],
    );
    return res.rows[0];
  }

  async deactivate(id: string): Promise<boolean> {
    const res = await pool.query(
      `UPDATE waste_types SET is_active = FALSE, updated_at = CURRENT_TIMESTAMP WHERE id = $1`,
      [id],
    );
    return (res.rowCount ?? 0) > 0;
  }
}

export const wasteTypeRepository = new WasteTypeRepository();
