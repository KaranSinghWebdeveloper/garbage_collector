export interface SubscriptionPlanEntity {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  frequency: string;
  price: number;
  currency: string;
  max_pickups_per_period: number;
  is_active: boolean;
  razorpay_plan_id?: string | null;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date | null;
}

export interface SubscriptionEntity {
  id: string;
  customer_id: string;
  address_id: string;
  subscription_plan_id: string;
  status: string;
  start_date: string;
  end_date?: string | null;
  next_pickup_at?: Date | null;
  auto_renew: boolean;
  razorpay_subscription_id?: string | null;
  razorpay_customer_id?: string | null;
  razorpay_plan_id?: string | null;
  created_at: Date;
  updated_at: Date;
  cancelled_at?: Date | null;
}

export interface CreateSubscriptionDto {
  planId: string;
  addressId: string;
  startDate?: string;
}
