export type UserRole = 'CUSTOMER' | 'COLLECTOR' | 'ADMIN';

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING';

export type PickupStatus =
  | 'REQUESTED'
  | 'ASSIGNED'
  | 'ACCEPTED'
  | 'ON_THE_WAY'
  | 'ARRIVED'
  | 'COLLECTED'
  | 'CANCELLED'
  | 'FAILED';

export type PickupType = 'ON_DEMAND' | 'SCHEDULED' | 'DAILY_SUBSCRIPTION' | 'RECYCLING';

export type VehicleType = 'AUTO_RICKSHAW' | 'PICKUP_TRUCK' | 'E_RICKSHAW' | 'BICYCLE' | 'MINI_TRUCK';

export type CollectorAvailability = 'ONLINE' | 'OFFLINE' | 'BUSY' | 'ON_BREAK';

export type CollectorVerificationStatus = 'PENDING' | 'VERIFIED' | 'REJECTED' | 'SUSPENDED';

export type AssignmentStatus = 'ASSIGNED' | 'ACCEPTED' | 'REJECTED' | 'STARTED' | 'COMPLETED' | 'CANCELLED';

export type SubscriptionFrequency = 'DAILY' | 'WEEKLY' | 'BIWEEKLY' | 'MONTHLY';

export type SubscriptionStatus = 'ACTIVE' | 'PAUSED' | 'CANCELLED' | 'EXPIRED' | 'PENDING';

export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';

export type PaymentMethod = 'UPI' | 'CARD' | 'NET_BANKING' | 'WALLET' | 'CASH';

export type PaymentProvider = 'RAZORPAY' | 'STRIPE' | 'PAYTM' | 'CASH_ON_DELIVERY';

export interface UserEntity {
  id: string;
  name: string;
  email: string;
  phone: string;
  password_hash: string;
  role: UserRole;
  status: UserStatus;
  last_login_at?: Date | null;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date | null;
}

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

export interface WasteTypeEntity {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface PickupRequestEntity {
  id: string;
  customer_id: string;
  address_id: string;
  scheduled_at: Date;
  status: PickupStatus;
  pickup_type: PickupType;
  notes?: string | null;
  estimated_amount: number;
  final_amount?: number | null;
  cancelled_at?: Date | null;
  completed_at?: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface PickupRequestItemEntity {
  id: string;
  pickup_request_id: string;
  waste_type_id: string;
  estimated_quantity: number;
  actual_quantity?: number | null;
  unit: string;
  created_at: Date;
  updated_at: Date;
}

export interface CollectorProfileEntity {
  id: string;
  user_id: string;
  collector_code: string;
  vehicle_number?: string | null;
  vehicle_type: VehicleType;
  availability_status: CollectorAvailability;
  verification_status: CollectorVerificationStatus;
  rating_average: number;
  total_completed_pickups: number;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date | null;
}

export interface PickupAssignmentEntity {
  id: string;
  pickup_request_id: string;
  collector_id: string;
  assignment_status: AssignmentStatus;
  assigned_at: Date;
  accepted_at?: Date | null;
  started_at?: Date | null;
  completed_at?: Date | null;
  cancelled_at?: Date | null;
  rejection_reason?: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface SubscriptionPlanEntity {
  id: string;
  name: string;
  code: string;
  description?: string | null;
  frequency: SubscriptionFrequency;
  price: number;
  currency: string;
  max_pickups_per_period: number;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date | null;
}

export interface SubscriptionEntity {
  id: string;
  customer_id: string;
  address_id: string;
  subscription_plan_id: string;
  status: SubscriptionStatus;
  start_date: string;
  end_date?: string | null;
  next_pickup_at?: Date | null;
  auto_renew: boolean;
  created_at: Date;
  updated_at: Date;
  cancelled_at?: Date | null;
}

export interface PaymentEntity {
  id: string;
  user_id: string;
  pickup_request_id?: string | null;
  subscription_id?: string | null;
  amount: number;
  currency: string;
  payment_status: PaymentStatus;
  payment_method: PaymentMethod;
  provider: PaymentProvider;
  provider_transaction_id?: string | null;
  provider_order_id?: string | null;
  paid_at?: Date | null;
  failure_reason?: string | null;
  metadata?: Record<string, any> | null;
  created_at: Date;
  updated_at: Date;
}

export interface NotificationEntity {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  data?: Record<string, any> | null;
  is_read: boolean;
  read_at?: Date | null;
  created_at: Date;
}
