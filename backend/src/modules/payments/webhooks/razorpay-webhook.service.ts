import { pool } from '../../../database/pool.js';
import { withTransaction } from '../../../database/transaction.js';
import { subscriptionRepository } from '../../subscriptions/subscriptions.repository.js';
import { paymentRepository } from '../payments.repository.js';
import { notificationRepository } from '../../notifications/notifications.repository.js';
import { logger } from '../../../config/logger.js';

export class RazorpayWebhookService {
  async processWebhookEvent(eventId: string, eventType: string, payload: any, signature: string): Promise<boolean> {
    // 1. Idempotency Check using payment_webhook_events
    const existing = await pool.query(
      `SELECT id, status FROM payment_webhook_events WHERE provider = 'RAZORPAY' AND event_id = $1`,
      [eventId],
    );

    if (existing.rows.length > 0 && existing.rows[0].status === 'PROCESSED') {
      logger.info({ eventId, eventType }, 'Webhook event already processed (idempotent ignore)');
      return true;
    }

    if (existing.rows.length === 0) {
      await pool.query(
        `INSERT INTO payment_webhook_events (provider, event_id, event_type, payload, signature, status)
         VALUES ('RAZORPAY', $1, $2, $3, $4, 'PENDING')`,
        [eventId, eventType, JSON.stringify(payload), signature],
      );
    }

    try {
      await withTransaction(async (client) => {
        // Handle specific Razorpay webhook events
        const entity = payload?.payload?.subscription?.entity || payload?.payload?.payment?.entity;
        const razorpaySubId = entity?.subscription_id || entity?.id;

        if (razorpaySubId) {
          const sub = await subscriptionRepository.findByRazorpaySubscriptionId(razorpaySubId);

          if (sub) {
            switch (eventType) {
              case 'subscription.authenticated':
              case 'subscription.activated':
              case 'subscription.resumed':
                await subscriptionRepository.updateStatus(sub.id, 'ACTIVE');
                await notificationRepository.create(
                  sub.customer_id,
                  'SUBSCRIPTION_ACTIVE',
                  'Daily Household Subscription Active 🗓️',
                  'Your daily doorstep garbage collection subscription is active.',
                );
                break;

              case 'subscription.charged':
                await subscriptionRepository.updateStatus(sub.id, 'ACTIVE');
                const paymentAmount = (entity?.amount || 0) / 100;
                await paymentRepository.create({
                  user_id: sub.customer_id,
                  subscription_id: sub.id,
                  amount: paymentAmount,
                  currency: entity?.currency || 'INR',
                  payment_status: 'COMPLETED',
                  payment_method: 'UPI',
                  provider: 'RAZORPAY',
                  provider_transaction_id: entity?.id,
                  provider_subscription_id: razorpaySubId,
                  metadata: payload,
                });
                await notificationRepository.create(
                  sub.customer_id,
                  'PAYMENT_SUCCESS',
                  'Subscription Renewal Payment Received 💰',
                  `Payment of ₹${paymentAmount} processed successfully for your daily garbage pickup subscription.`,
                );
                break;

              case 'subscription.paused':
                await subscriptionRepository.updateStatus(sub.id, 'PAUSED');
                await notificationRepository.create(
                  sub.customer_id,
                  'SUBSCRIPTION_PAUSED',
                  'Subscription Paused ⏸️',
                  'Your daily subscription plan has been paused.',
                );
                break;

              case 'subscription.cancelled':
                await subscriptionRepository.updateStatus(sub.id, 'CANCELLED');
                await notificationRepository.create(
                  sub.customer_id,
                  'SUBSCRIPTION_CANCELLED',
                  'Subscription Cancelled ✕',
                  'Your daily subscription plan has been cancelled.',
                );
                break;

              case 'subscription.halted':
              case 'subscription.pending':
                await subscriptionRepository.updateStatus(sub.id, 'PAYMENT_FAILED');
                await notificationRepository.create(
                  sub.customer_id,
                  'PAYMENT_FAILED',
                  'Subscription Payment Issue ⚠️',
                  'We were unable to process your recurring subscription payment. Please check your payment method.',
                );
                break;
            }
          }
        }

        // Mark webhook event processed
        await client.query(
          `UPDATE payment_webhook_events
           SET status = 'PROCESSED', processed_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
           WHERE provider = 'RAZORPAY' AND event_id = $1`,
          [eventId],
        );
      });

      return true;
    } catch (error: any) {
      logger.error({ err: error, eventId, eventType }, 'Webhook event processing error');
      await pool.query(
        `UPDATE payment_webhook_events
         SET status = 'FAILED', error_message = $1, updated_at = CURRENT_TIMESTAMP
         WHERE provider = 'RAZORPAY' AND event_id = $2`,
        [error.message || 'Processing failed', eventId],
      );
      throw error;
    }
  }
}

export const razorpayWebhookService = new RazorpayWebhookService();
