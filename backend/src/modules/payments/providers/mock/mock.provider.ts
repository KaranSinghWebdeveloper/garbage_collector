import { PaymentProvider, CreateProviderSubscriptionInput, ProviderSubscriptionResult } from '../payment-provider.interface.js';

export class MockPaymentProvider implements PaymentProvider {
  async createSubscription(input: CreateProviderSubscriptionInput): Promise<ProviderSubscriptionResult> {
    return {
      providerSubscriptionId: `sub_mock_${Date.now()}`,
      status: 'authenticated',
    };
  }

  async fetchSubscription(subscriptionId: string): Promise<any> {
    return { id: subscriptionId, status: 'active' };
  }

  async cancelSubscription(_subscriptionId: string): Promise<boolean> {
    return true;
  }

  async pauseSubscription(_subscriptionId: string): Promise<boolean> {
    return true;
  }

  async resumeSubscription(_subscriptionId: string): Promise<boolean> {
    return true;
  }

  verifyWebhookSignature(_rawBody: string | Buffer, _signature: string, _secret: string): boolean {
    return true;
  }
}
