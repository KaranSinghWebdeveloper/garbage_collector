import { db } from '../config/database.js';
import { AddressEntity } from '../types/index.js';

export interface CreateAddressData {
  user_id: string;
  label?: string;
  address_line_1: string;
  address_line_2?: string;
  landmark?: string;
  city: string;
  state: string;
  country?: string;
  postal_code: string;
  latitude?: number;
  longitude?: number;
  is_default?: boolean;
}

export class AddressRepository {
  async findById(id: string): Promise<AddressEntity | null> {
    const res = await db.query<AddressEntity>(
      `SELECT * FROM addresses WHERE id = $1 AND deleted_at IS NULL`,
      [id],
    );
    return res.rows[0] || null;
  }

  async findByUserId(userId: string): Promise<AddressEntity[]> {
    const res = await db.query<AddressEntity>(
      `SELECT * FROM addresses WHERE user_id = $1 AND deleted_at IS NULL ORDER BY is_default DESC, created_at DESC`,
      [userId],
    );
    return res.rows;
  }

  async create(data: CreateAddressData): Promise<AddressEntity> {
    const res = await db.query<AddressEntity>(
      `INSERT INTO addresses (
        user_id, label, address_line_1, address_line_2, landmark, city, state, country, postal_code, latitude, longitude, is_default
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING *`,
      [
        data.user_id,
        data.label || 'Home',
        data.address_line_1,
        data.address_line_2 || null,
        data.landmark || null,
        data.city,
        data.state,
        data.country || 'India',
        data.postal_code,
        data.latitude || null,
        data.longitude || null,
        data.is_default || false,
      ],
    );
    return res.rows[0];
  }

  async softDelete(id: string, userId: string): Promise<boolean> {
    const res = await db.query(
      `UPDATE addresses SET deleted_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP WHERE id = $1 AND user_id = $2 AND deleted_at IS NULL`,
      [id, userId],
    );
    return (res.rowCount ?? 0) > 0;
  }
}

export const addressRepository = new AddressRepository();
