import { Router } from 'express';
import {
  getPlans,
  getSubscriptions,
  getSubscriptionById,
  createSubscription,
  cancelSubscription,
  pauseSubscription,
  resumeSubscription,
} from './subscriptions.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validateRequest } from '../../middlewares/validation.middleware.js';
import { createSubscriptionSchema } from './subscriptions.validation.js';

const router = Router();

/**
 * @openapi
 * /subscriptions/plans:
 *   get:
 *     summary: List all active recurring subscription plans (Daily, Weekly, Monthly)
 *     tags:
 *       - Subscriptions
 *     responses:
 *       200:
 *         description: List of active subscription plans
 */
router.get('/plans', getPlans);

router.use(authenticate);

/**
 * @openapi
 * /subscriptions:
 *   post:
 *     summary: Create a new Razorpay recurring subscription order
 *     tags:
 *       - Subscriptions
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - planId
 *               - addressId
 *             properties:
 *               planId:
 *                 type: string
 *                 format: uuid
 *               addressId:
 *                 type: string
 *                 format: uuid
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: '2026-08-18'
 *     responses:
 *       201:
 *         description: Subscription order created
 *   get:
 *     summary: List customer's active recurring subscriptions
 *     tags:
 *       - Subscriptions
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Subscriptions list
 */
router.post('/', validateRequest(createSubscriptionSchema), createSubscription);
router.get('/', getSubscriptions);

/**
 * @openapi
 * /subscriptions/{id}:
 *   get:
 *     summary: Get details of a subscription by ID
 *     tags:
 *       - Subscriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Subscription details
 */
router.get('/:id', getSubscriptionById);

/**
 * @openapi
 * /subscriptions/{id}/cancel:
 *   post:
 *     summary: Cancel a subscription plan
 *     tags:
 *       - Subscriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Subscription cancelled
 */
router.post('/:id/cancel', cancelSubscription);

/**
 * @openapi
 * /subscriptions/{id}/pause:
 *   post:
 *     summary: Pause an active subscription plan
 *     tags:
 *       - Subscriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Subscription paused
 */
router.post('/:id/pause', pauseSubscription);

/**
 * @openapi
 * /subscriptions/{id}/resume:
 *   post:
 *     summary: Resume a paused subscription plan
 *     tags:
 *       - Subscriptions
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Subscription resumed
 */
router.post('/:id/resume', resumeSubscription);

export default router;
