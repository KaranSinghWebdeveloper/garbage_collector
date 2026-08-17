import { db } from '../config/database.js';
import { WasteTypeEntity } from '../types/index.js';

export class WasteTypeRepository {
  async findAllActive(): Promise<WasteTypeEntity[]> {
    const res = await db.query<WasteTypeEntity>(
      `SELECT * FROM waste_types WHERE is_active = TRUE ORDER BY name ASC`,
    );
    return res.rows;
  }

  async findByCode(code: string): Promise<WasteTypeEntity | null> {
    const res = await db.query<WasteTypeEntity>(
      `SELECT * FROM waste_types WHERE UPPER(code) = UPPER($1)`,
      [code],
    );
    return res.rows[0] || null;
  }

  async create(name: string, code: string, description?: string): Promise<WasteTypeEntity> {
    const res = await db.query<WasteTypeEntity>(
      `INSERT INTO waste_types (name, code, description) VALUES ($1, UPPER($2), $3) RETURNING *`,
      [name, code, description || null],
    );
    return res.rows[0];
  }
}

export const wasteTypeRepository = new WasteTypeRepository();
