import { subscriptionRepository } from './subscriptions.repository.js';
import { addressRepository } from '../addresses/addresses.repository.js';
import { razorpayProvider } from '../payments/providers/razorpay/razorpay.provider.js';
import { NotFoundError, ValidationError, AuthorizationError } from '../../utils/errors.js';
import { CreateSubscriptionDto, SubscriptionEntity, SubscriptionPlanEntity } from './subscriptions.types.js';

export class SubscriptionService {
  async getPlans(): Promise<SubscriptionPlanEntity[]> {
    return await subscriptionRepository.findAllPlans();
  }

  async getCustomerSubscriptions(customerId: string): Promise<SubscriptionEntity[]> {
    return await subscriptionRepository.findByCustomerId(customerId);
  }

  async getSubscriptionById(id: string, customerId: string): Promise<SubscriptionEntity> {
    const sub = await subscriptionRepository.findById(id, customerId);
    if (!sub) {
      throw new NotFoundError('Subscription not found');
    }
    return sub;
  }

  async createSubscription(customerId: string, data: CreateSubscriptionDto) {
    const plan = await subscriptionRepository.findPlanById(data.planId);
    if (!plan || !plan.is_active) {
      throw new ValidationError('Selected subscription plan is invalid or inactive');
    }

    const address = await addressRepository.findById(data.addressId, customerId);
    if (!address) {
      throw new ValidationError('Invalid address selected for subscription');
    }

    const todayStr = data.startDate || new Date().toISOString().split('T')[0];

    // Isolated Provider API call
    const providerSub = await razorpayProvider.createSubscription({
      planId: plan.id,
      razorpayPlanId: plan.razorpay_plan_id || undefined,
    });

    const newSub = await subscriptionRepository.createSubscription({
      customer_id: customerId,
      address_id: data.addressId,
      subscription_plan_id: plan.id,
      start_date: todayStr,
      razorpay_subscription_id: providerSub.providerSubscriptionId,
      razorpay_plan_id: plan.razorpay_plan_id || undefined,
    });

    return {
      subscription: newSub,
      checkout: {
        subscriptionId: providerSub.providerSubscriptionId,
        keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock',
      },
    };
  }

  async cancelSubscription(id: string, customerId: string): Promise<void> {
    const sub = await subscriptionRepository.findById(id, customerId);
    if (!sub) {
      throw new NotFoundError('Subscription not found');
    }

    if (sub.razorpay_subscription_id) {
      await razorpayProvider.cancelSubscription(sub.razorpay_subscription_id);
    }
    await subscriptionRepository.updateStatus(id, 'CANCELLED');
  }

  async pauseSubscription(id: string, customerId: string): Promise<void> {
    const sub = await subscriptionRepository.findById(id, customerId);
    if (!sub) {
      throw new NotFoundError('Subscription not found');
    }

    if (sub.razorpay_subscription_id) {
      await razorpayProvider.pauseSubscription(sub.razorpay_subscription_id);
    }
    await subscriptionRepository.updateStatus(id, 'PAUSED');
  }

  async resumeSubscription(id: string, customerId: string): Promise<void> {
    const sub = await subscriptionRepository.findById(id, customerId);
    if (!sub) {
      throw new NotFoundError('Subscription not found');
    }

    if (sub.razorpay_subscription_id) {
      await razorpayProvider.resumeSubscription(sub.razorpay_subscription_id);
    }
    await subscriptionRepository.updateStatus(id, 'ACTIVE');
  }
}

export const subscriptionService = new SubscriptionService();
