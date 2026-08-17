import { Router } from 'express';
import {
  createPickup,
  getCustomerPickups,
  getPickupById,
  cancelPickup,
  acceptPickup,
  rejectPickup,
  startPickup,
  arrivePickup,
  completePickup,
} from './pickups.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/role.middleware.js';
import { validateRequest } from '../../middlewares/validation.middleware.js';
import { createPickupSchema } from './pickups.validation.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /pickups:
 *   post:
 *     summary: Create an on-demand or scheduled doorstep pickup request
 *     tags:
 *       - Pickups
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address_id
 *               - scheduled_at
 *             properties:
 *               address_id:
 *                 type: string
 *                 format: uuid
 *               scheduled_at:
 *                 type: string
 *                 format: date-time
 *                 example: '2026-08-18T08:00:00Z'
 *               pickup_type:
 *                 type: string
 *                 enum: [ON_DEMAND, SCHEDULED, DAILY_SUBSCRIPTION, RECYCLING]
 *                 example: ON_DEMAND
 *               notes:
 *                 type: string
 *                 example: Medium wet waste bin near gate
 *               estimated_amount:
 *                 type: number
 *                 example: 45
 *     responses:
 *       201:
 *         description: Pickup created
 *   get:
 *     summary: List user's pickup requests with pagination & status filters
 *     tags:
 *       - Pickups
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
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Pickups list
 */
router.post('/', requireRole(ROLES.CUSTOMER, ROLES.ADMIN), validateRequest(createPickupSchema), createPickup);
router.get('/', requireRole(ROLES.CUSTOMER, ROLES.ADMIN), getCustomerPickups);

/**
 * @openapi
 * /pickups/{id}:
 *   get:
 *     summary: Get pickup request details by ID
 *     tags:
 *       - Pickups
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
 *         description: Pickup details
 */
router.get('/:id', getPickupById);

/**
 * @openapi
 * /pickups/{id}/cancel:
 *   post:
 *     summary: Cancel a pickup request
 *     tags:
 *       - Pickups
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
 *         description: Pickup cancelled
 */
router.post('/:id/cancel', cancelPickup);

// Collector status workflow endpoints
/**
 * @openapi
 * /pickups/{id}/accept:
 *   post:
 *     summary: Collector accepts assigned pickup
 *     tags:
 *       - Collectors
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
 *         description: Accepted
 */
router.post('/:id/accept', requireRole(ROLES.COLLECTOR, ROLES.ADMIN), acceptPickup);

/**
 * @openapi
 * /pickups/{id}/reject:
 *   post:
 *     summary: Collector rejects assignment
 *     tags:
 *       - Collectors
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
 *         description: Rejected
 */
router.post('/:id/reject', requireRole(ROLES.COLLECTOR, ROLES.ADMIN), rejectPickup);

/**
 * @openapi
 * /pickups/{id}/start:
 *   post:
 *     summary: Collector starts route (ON_THE_WAY)
 *     tags:
 *       - Collectors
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
 *         description: On the way
 */
router.post('/:id/start', requireRole(ROLES.COLLECTOR, ROLES.ADMIN), startPickup);

/**
 * @openapi
 * /pickups/{id}/arrive:
 *   post:
 *     summary: Collector arrives at address (ARRIVED)
 *     tags:
 *       - Collectors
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
 *         description: Arrived
 */
router.post('/:id/arrive', requireRole(ROLES.COLLECTOR, ROLES.ADMIN), arrivePickup);

/**
 * @openapi
 * /pickups/{id}/complete:
 *   post:
 *     summary: Collector marks pickup completed (COLLECTED)
 *     tags:
 *       - Collectors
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
 *         description: Collected
 */
router.post('/:id/complete', requireRole(ROLES.COLLECTOR, ROLES.ADMIN), completePickup);

export default router;
