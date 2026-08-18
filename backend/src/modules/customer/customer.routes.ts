import { Router } from 'express';
import {
  getDashboardStats,
  getProfile,
  updateProfile,
  getAddresses,
  createAddress,
  deleteAddress,
  getPickups,
  createPickupRequest,
  getPickupById,
  cancelPickup,
  getCollectorTracking,
  getDailyPlan,
  subscribeDailyPlan,
  pauseDailyPlan,
  resumeDailyPlan,
  cancelDailyPlan,
  getRecyclingHistory,
  createRecyclingRequest,
  getEcoPoints,
  getPayments,
  payNow,
  getNotifications,
  markAllNotificationsRead,
} from './customer.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/role.middleware.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();

router.use(authenticate, requireRole(ROLES.CUSTOMER, ROLES.ADMIN));

/**
 * @openapi
 * /customer/dashboard:
 *   get:
 *     summary: Retrieve Customer Dashboard summary stats (Active subscription, Next pickup date, Eco points, Total weight collected)
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer dashboard metrics retrieved successfully
 */
router.get('/dashboard', getDashboardStats);

/**
 * @openapi
 * /customer/profile:
 *   get:
 *     summary: View customer profile details
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer profile retrieved
 *   patch:
 *     summary: Update customer profile details (Name & Phone)
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Alex Smith
 *               phone:
 *                 type: string
 *                 example: '9876543210'
 *     responses:
 *       200:
 *         description: Customer profile updated
 */
router.get('/profile', getProfile);
router.patch('/profile', updateProfile);
router.put('/profile', updateProfile);

/**
 * @openapi
 * /customer/addresses:
 *   get:
 *     summary: View customer's saved doorstep addresses
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Addresses list retrieved
 *   post:
 *     summary: Add a new customer doorstep address with GPS coordinates
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - address_line_1
 *               - city
 *               - state
 *               - postal_code
 *             properties:
 *               label:
 *                 type: string
 *                 example: Home
 *               address_line_1:
 *                 type: string
 *                 example: 304 Green Valley Apts
 *               city:
 *                 type: string
 *                 example: Mumbai
 *               state:
 *                 type: string
 *                 example: Maharashtra
 *               postal_code:
 *                 type: string
 *                 example: '400053'
 *     responses:
 *       201:
 *         description: Address created
 */
router.get('/addresses', getAddresses);
router.post('/addresses', createAddress);

/**
 * @openapi
 * /customer/addresses/{id}:
 *   delete:
 *     summary: Soft-delete a customer address by ID
 *     tags:
 *       - Customer Portal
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
 *         description: Address deleted
 */
router.delete('/addresses/:id', deleteAddress);

/**
 * @openapi
 * /customer/pickups:
 *   get:
 *     summary: View customer's doorstep pickup requests history with pagination & status filters
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer pickups list
 *   post:
 *     summary: Submit a new doorstep waste pickup request
 *     tags:
 *       - Customer Portal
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
 *                 example: ON_DEMAND
 *               notes:
 *                 type: string
 *                 example: Wet waste bin near main gate
 *     responses:
 *       201:
 *         description: Pickup request created
 */
router.get('/pickups', getPickups);
router.post('/pickups', createPickupRequest);

/**
 * @openapi
 * /customer/pickups/{id}:
 *   get:
 *     summary: Get details of a customer's pickup request
 *     tags:
 *       - Customer Portal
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
router.get('/pickups/:id', getPickupById);

/**
 * @openapi
 * /customer/pickups/{id}/cancel:
 *   post:
 *     summary: Cancel a customer's pickup request
 *     tags:
 *       - Customer Portal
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
 *         description: Pickup request cancelled
 */
router.post('/pickups/:id/cancel', cancelPickup);

/**
 * @openapi
 * /customer/tracking/{pickupId}:
 *   get:
 *     summary: Live GPS tracking of assigned collector for active pickup request
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: pickupId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Live driver tracking details
 */
router.get('/tracking/:pickupId', getCollectorTracking);

/**
 * @openapi
 * /customer/daily-plan:
 *   get:
 *     summary: View customer's daily household subscription plan & weekly schedule
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daily plan details retrieved
 */
router.get('/daily-plan', getDailyPlan);

/**
 * @openapi
 * /customer/daily-plan/subscribe:
 *   post:
 *     summary: Subscribe to daily household doorstep collection plan
 *     tags:
 *       - Customer Portal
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
 *               preferredTimeSlot:
 *                 type: string
 *                 example: 07:00 AM - 09:00 AM
 *     responses:
 *       201:
 *         description: Daily plan subscribed
 */
router.post('/daily-plan/subscribe', subscribeDailyPlan);

/**
 * @openapi
 * /customer/daily-plan/{id}/pause:
 *   patch:
 *     summary: Pause daily household subscription plan
 *     tags:
 *       - Customer Portal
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
router.patch('/daily-plan/:id/pause', pauseDailyPlan);

/**
 * @openapi
 * /customer/daily-plan/{id}/resume:
 *   patch:
 *     summary: Resume daily household subscription plan
 *     tags:
 *       - Customer Portal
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
router.patch('/daily-plan/:id/resume', resumeDailyPlan);

/**
 * @openapi
 * /customer/daily-plan/{id}/cancel:
 *   patch:
 *     summary: Cancel daily household subscription plan
 *     tags:
 *       - Customer Portal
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
router.patch('/daily-plan/:id/cancel', cancelDailyPlan);

/**
 * @openapi
 * /customer/recycle:
 *   get:
 *     summary: View customer scrap recycling & eco-rewards history
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Scrap recycling history
 */
router.get('/recycle', getRecyclingHistory);

/**
 * @openapi
 * /customer/recycle/request:
 *   post:
 *     summary: Submit a new scrap sell request (Paper, Metal, Plastic, E-Waste)
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - addressId
 *               - materials
 *             properties:
 *               addressId:
 *                 type: string
 *                 format: uuid
 *               materials:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["Newspapers", "Cardboard", "Iron Scrap"]
 *               estimatedWeightKg:
 *                 type: number
 *                 example: 15
 *     responses:
 *       201:
 *         description: Scrap request created
 */
router.post('/recycle/request', createRecyclingRequest);

/**
 * @openapi
 * /customer/recycle/points:
 *   get:
 *     summary: View customer eco-points balance & available rewards catalog
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Eco points & rewards catalog retrieved
 */
router.get('/recycle/points', getEcoPoints);

/**
 * @openapi
 * /customer/payments:
 *   get:
 *     summary: View customer payment transaction ledger history
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Payments history list
 */
router.get('/payments', getPayments);

/**
 * @openapi
 * /customer/payments/pay-now:
 *   post:
 *     summary: Initiate instant payment for one-off pickup request
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - amount
 *             properties:
 *               amount:
 *                 type: number
 *                 example: 150
 *               pickupRequestId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       201:
 *         description: Payment transaction initiated
 */
router.post('/payments/pay-now', payNow);

/**
 * @openapi
 * /customer/notifications:
 *   get:
 *     summary: View customer's in-app notification feed
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer notifications feed
 */
router.get('/notifications', getNotifications);

/**
 * @openapi
 * /customer/notifications/read-all:
 *   patch:
 *     summary: Mark all unread customer notifications as read
 *     tags:
 *       - Customer Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Notifications marked read
 */
router.patch('/notifications/read-all', markAllNotificationsRead);

export default router;
