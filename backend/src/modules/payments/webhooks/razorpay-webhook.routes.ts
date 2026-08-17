import { Router } from 'express';
import { handleRazorpayWebhook } from './razorpay-webhook.controller.js';

const router = Router();

/**
 * @openapi
 * /webhooks/razorpay:
 *   post:
 *     summary: Idempotent Razorpay Webhook listener (Signature verified via raw request body)
 *     tags:
 *       - Webhooks
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event:
 *                 type: string
 *                 example: subscription.charged
 *               event_id:
 *                 type: string
 *                 example: evt_test_12345
 *               payload:
 *                 type: object
 *     responses:
 *       200:
 *         description: Webhook event processed successfully
 *       400:
 *         description: Webhook signature verification failed
 */
router.post('/razorpay', handleRazorpayWebhook);

export default router;
