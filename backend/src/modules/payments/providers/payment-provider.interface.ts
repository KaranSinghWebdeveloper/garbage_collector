export interface CreateProviderSubscriptionInput {
  planId: string;
  razorpayPlanId?: string;
  totalCount?: number;
  customerDetails?: {
    name: string;
    email: string;
    phone: string;
  };
}

export interface ProviderSubscriptionResult {
  providerSubscriptionId: string;
  providerCustomerId?: string;
  status: string;
  checkoutUrl?: string;
}

export interface PaymentProvider {
  createSubscription(input: CreateProviderSubscriptionInput): Promise<ProviderSubscriptionResult>;
  fetchSubscription(subscriptionId: string): Promise<any>;
  cancelSubscription(subscriptionId: string): Promise<boolean>;
  pauseSubscription(subscriptionId: string): Promise<boolean>;
  resumeSubscription(subscriptionId: string): Promise<boolean>;
  verifyWebhookSignature(rawBody: string | Buffer, signature: string, secret: string): boolean;
}
