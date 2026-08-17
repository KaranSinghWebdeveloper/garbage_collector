export interface RecyclingRequestEntity {
  id: string;
  customer_id: string;
  address_id: string;
  materials: string[];
  estimated_weight_kg: number;
  scheduled_date: string;
  time_slot: string;
  status: string;
  eco_points_earned: number;
  payout_amount: number;
  created_at: Date;
  updated_at: Date;
}

export interface CreateRecyclingRequestDto {
  address_id: string;
  materials: string[];
  estimated_weight_kg?: number;
  scheduled_date: string;
  time_slot?: string;
}
