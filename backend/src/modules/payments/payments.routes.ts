import { Router } from 'express';
import { getUserPayments, getPaymentById } from './payments.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /payments:
 *   get:
 *     summary: Retrieve user's payment transaction history
 *     tags:
 *       - Payments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: Payments history list
 */
router.get('/', getUserPayments);

/**
 * @openapi
 * /payments/{id}:
 *   get:
 *     summary: Get details of a specific payment transaction
 *     tags:
 *       - Payments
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
 *         description: Payment transaction details
 */
router.get('/:id', getPaymentById);

export default router;
