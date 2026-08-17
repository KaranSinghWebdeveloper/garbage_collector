export interface PaymentEntity {
  id: string;
  user_id: string;
  pickup_request_id?: string | null;
  subscription_id?: string | null;
  amount: number;
  currency: string;
  payment_status: string;
  payment_method: string;
  provider: string;
  provider_transaction_id?: string | null;
  provider_order_id?: string | null;
  provider_subscription_id?: string | null;
  paid_at?: Date | null;
  failure_reason?: string | null;
  metadata?: Record<string, any> | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreatePaymentDto {
  user_id: string;
  pickup_request_id?: string;
  subscription_id?: string;
  amount: number;
  currency?: string;
  payment_method?: string;
  provider?: string;
  provider_transaction_id?: string;
  provider_order_id?: string;
  provider_subscription_id?: string;
  metadata?: Record<string, any>;
}
