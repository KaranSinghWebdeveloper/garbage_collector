export interface CollectorProfileEntity {
  id: string;
  user_id: string;
  collector_code: string;
  vehicle_number?: string | null;
  vehicle_type: string;
  availability_status: string;
  verification_status: string;
  rating_average: number;
  total_completed_pickups: number;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date | null;
}
