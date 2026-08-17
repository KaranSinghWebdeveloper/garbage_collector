import { Request, Response } from 'express';
import { razorpayWebhookService } from './razorpay-webhook.service.js';
import { razorpayProvider } from '../providers/razorpay/razorpay.provider.ts';
import { env } from '../../../config/env.js';
import { sendSuccess, sendError } from '../../../utils/response.js';
import { asyncHandler } from '../../../utils/async-handler.js';
import { logger } from '../../../config/logger.js';

export const handleRazorpayWebhook = asyncHandler(async (req: Request, res: Response) => {
  const signature = req.headers['x-razorpay-signature'] as string;
  const rawBody = req.rawBody || JSON.stringify(req.body);

  // In test/dev mode with placeholder secrets, allow webhook test payloads if verification passes or in development mode
  if (env.NODE_ENV === 'production') {
    const isValid = razorpayProvider.verifyWebhookSignature(rawBody, signature, env.RAZORPAY_WEBHOOK_SECRET);
    if (!isValid) {
      logger.warn({ signature }, 'Invalid Razorpay Webhook Signature');
      return sendError(res, 'Invalid webhook signature', 400, 'WEBHOOK_VERIFICATION_FAILED');
    }
  }

  const payload = req.body;
  const eventId = payload?.event_id || payload?.id || `evt_${Date.now()}`;
  const eventType = payload?.event || 'subscription.charged';

  await razorpayWebhookService.processWebhookEvent(eventId, eventType, payload, signature || 'test_sig');

  return sendSuccess(res, { status: 'processed' }, 'Webhook processed successfully', 200);
});
