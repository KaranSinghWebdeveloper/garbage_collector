import { Router } from 'express';
import {
  getDashboardStats,
  getProfile,
  updateProfile,
  updateAvailability,
  updateLocation,
  getAssignedJobs,
  getJobById,
  acceptJob,
  cancelAcceptance,
  rejectJob,
  startJob,
  arriveJob,
  completeJob,
  getEarnings,
} from './collectors.controller.js';
import {
  getOperatingRadius,
  getWeeklyOffDay,
} from '../admin/admin.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/role.middleware.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();

router.use(authenticate, requireRole(ROLES.COLLECTOR, ROLES.ADMIN));

/**
 * @openapi
 * /collector/dashboard:
 *   get:
 *     summary: View Collector Dashboard metrics (Completed today, pending jobs, today earnings, duty status)
 *     tags:
 *       - Collector Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Collector dashboard stats
 */
router.get('/dashboard', getDashboardStats);

/**
 * @openapi
 * /collector/settings:
 *   get:
 *     summary: Read global system settings (operating radius, weekly off day) for collector reference
 *     tags:
 *       - Collector Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: System settings
 */
router.get('/settings/operating-radius', getOperatingRadius);
router.get('/settings/weekly-off', getWeeklyOffDay);

/**
 * @openapi
 * /collector/profile:
 *   get:
 *     summary: Retrieve collector fleet profile & vehicle details
 *     tags:
 *       - Collector Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Collector profile retrieved
 *   patch:
 *     summary: Update vehicle number & vehicle type
 *     tags:
 *       - Collector Portal
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               vehicle_number:
 *                 type: string
 *                 example: MH-02-AZ-9988
 *               vehicle_type:
 *                 type: string
 *                 example: Electric Mini Van
 *     responses:
 *       200:
 *         description: Profile updated
 */
router.get('/profile', getProfile);
router.patch('/profile', updateProfile);

/**
 * @openapi
 * /collector/availability:
 *   patch:
 *     summary: Toggle driver duty availability status (ONLINE / OFFLINE / BUSY)
 *     tags:
 *       - Collector Portal
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - availability_status
 *             properties:
 *               availability_status:
 *                 type: string
 *                 enum: [ONLINE, OFFLINE, BUSY, ON_BREAK]
 *                 example: ONLINE
 *     responses:
 *       200:
 *         description: Duty status updated
 */
router.patch('/availability', updateAvailability);

/**
 * @openapi
 * /collector/location:
 *   patch:
 *     summary: Broadcast live driver GPS coordinates (Latitude & Longitude)
 *     tags:
 *       - Collector Portal
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - latitude
 *               - longitude
 *             properties:
 *               latitude:
 *                 type: number
 *                 example: 19.1176
 *               longitude:
 *                 type: number
 *                 example: 72.8273
 *     responses:
 *       200:
 *         description: GPS location updated
 */
router.patch('/location', updateLocation);

/**
 * @openapi
 * /collector/jobs:
 *   get:
 *     summary: Get assigned pickup jobs feed & daily route tasks
 *     tags:
 *       - Collector Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Assigned jobs list
 */
router.get('/jobs', getAssignedJobs);

/**
 * @openapi
 * /collector/jobs/{id}:
 *   get:
 *     summary: Get detailed pickup job with customer address & doorstep notes
 *     tags:
 *       - Collector Portal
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
 *         description: Job details
 */
router.get('/jobs/:id', getJobById);

/**
 * @openapi
 * /collector/jobs/{id}/accept:
 *   post:
 *     summary: Collector accepts assigned pickup job
 *     tags:
 *       - Collector Portal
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
 *         description: Job accepted
 */
router.post('/jobs/:id/accept', acceptJob);
router.post('/jobs/:id/cancel-accept', cancelAcceptance);

/**
 * @openapi
 * /collector/jobs/{id}/reject:
 *   post:
 *     summary: Collector rejects assigned pickup job
 *     tags:
 *       - Collector Portal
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
 *         description: Job rejected
 */
router.post('/jobs/:id/reject', rejectJob);

/**
 * @openapi
 * /collector/jobs/{id}/start:
 *   post:
 *     summary: Collector starts route to customer location (ON_THE_WAY)
 *     tags:
 *       - Collector Portal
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
router.post('/jobs/:id/start', startJob);

/**
 * @openapi
 * /collector/jobs/{id}/arrive:
 *   post:
 *     summary: Collector arrives at doorstep (ARRIVED)
 *     tags:
 *       - Collector Portal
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
 *         description: Arrived at doorstep
 */
router.post('/jobs/:id/arrive', arriveJob);

/**
 * @openapi
 * /collector/jobs/{id}/complete:
 *   post:
 *     summary: Collector completes waste pickup (COLLECTED)
 *     tags:
 *       - Collector Portal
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
 *         description: Job completed
 */
router.post('/jobs/:id/complete', completeJob);

/**
 * @openapi
 * /collector/earnings:
 *   get:
 *     summary: View collector daily/weekly earnings ledger & payout history
 *     tags:
 *       - Collector Portal
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Earnings ledger retrieved
 */
router.get('/earnings', getEarnings);

export default router;
