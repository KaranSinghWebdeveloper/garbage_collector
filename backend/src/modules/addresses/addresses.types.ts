export interface AddressEntity {
  id: string;
  user_id: string;
  label: string;
  address_line_1: string;
  address_line_2?: string | null;
  landmark?: string | null;
  city: string;
  state: string;
  country: string;
  postal_code: string;
  latitude?: number | null;
  longitude?: number | null;
  is_default: boolean;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date | null;
}

export interface CreateAddressDto {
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
