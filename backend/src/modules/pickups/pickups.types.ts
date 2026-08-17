export interface PickupRequestEntity {
  id: string;
  customer_id: string;
  address_id: string;
  scheduled_at: Date;
  status: string;
  pickup_type: string;
  notes?: string | null;
  estimated_amount: number;
  final_amount?: number | null;
  cancelled_at?: Date | null;
  completed_at?: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface PickupItemInput {
  waste_type_id: string;
  estimated_quantity: number;
  unit?: string;
}

export interface CreatePickupDto {
  address_id: string;
  scheduled_at: string;
  pickup_type?: string;
  notes?: string;
  estimated_amount?: number;
  items?: PickupItemInput[];
}
