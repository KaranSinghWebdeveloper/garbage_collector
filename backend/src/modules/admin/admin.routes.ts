import { Router } from 'express';
import {
  getAllUsers,
  getAllCollectors,
  getAllCustomers,
  getCustomerById,
  updateUserStatus,
  createWasteType,
  deactivateWasteType,
  assignPickup,
  getAdminDashboardStats,
  getWeeklyOffDay,
  setWeeklyOffDay,
  getOperatingRadius,
  setOperatingRadius,
} from './admin.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/role.middleware.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();

router.use(authenticate, requireRole(ROLES.ADMIN));

/**
 * @openapi
 * /admin/dashboard:
 *   get:
 *     summary: Get overall Admin Dashboard statistics & metrics (Total Users, Active Collectors, Today Pickups, Revenue)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin dashboard metrics retrieved
 */
router.get('/dashboard', getAdminDashboardStats);

/**
 * @openapi
 * /admin/settings/weekly-off:
 *   get:
 *     summary: View platform weekly off day (e.g., Wednesday) for household daily plans
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Weekly off day retrieved
 *   patch:
 *     summary: Update platform weekly off day (e.g., Wednesday)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - day
 *             properties:
 *               day:
 *                 type: string
 *                 example: Wednesday
 *     responses:
 *       200:
 *         description: Weekly off day updated
 */
router.get('/settings/weekly-off', getWeeklyOffDay);
router.patch('/settings/weekly-off', setWeeklyOffDay);

/**
 * @openapi
 * /admin/settings/operating-radius:
 *   get:
 *     summary: View platform collector operating radius (km)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Operating radius retrieved
 *   patch:
 *     summary: Update platform collector operating radius (km)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - radiusKm
 *             properties:
 *               radiusKm:
 *                 type: number
 *                 example: 25
 *     responses:
 *       200:
 *         description: Operating radius updated
 */
router.get('/settings/operating-radius', getOperatingRadius);
router.patch('/settings/operating-radius', setOperatingRadius);

/**
 * @openapi
 * /admin/users:
 *   get:
 *     summary: List registered platform users (Admin only)
 *     tags:
 *       - Admin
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
 *         name: role
 *         schema:
 *           type: string
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Users list
 */
router.get('/users', getAllUsers);
router.get('/collectors', getAllCollectors);
router.get('/customers', getAllCustomers);
router.get('/customers/:id', getCustomerById);

/**
 * @openapi
 * /admin/users/{id}/status:
 *   patch:
 *     summary: Update user account status (ACTIVE, SUSPENDED, INACTIVE)
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [ACTIVE, INACTIVE, SUSPENDED, PENDING]
 *                 example: SUSPENDED
 *     responses:
 *       200:
 *         description: User status updated
 */
router.patch('/users/:id/status', updateUserStatus);

/**
 * @openapi
 * /admin/waste-types:
 *   post:
 *     summary: Add new waste category
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - code
 *             properties:
 *               name:
 *                 type: string
 *                 example: Medical Waste
 *               code:
 *                 type: string
 *                 example: MEDICAL
 *               description:
 *                 type: string
 *                 example: Biohazard and clinical waste items
 *     responses:
 *       201:
 *         description: Waste type created
 */
router.post('/waste-types', createWasteType);

/**
 * @openapi
 * /admin/waste-types/{id}:
 *   delete:
 *     summary: Deactivate a waste category
 *     tags:
 *       - Admin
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
 *         description: Waste type deactivated
 */
router.delete('/waste-types/:id', deactivateWasteType);

/**
 * @openapi
 * /admin/pickups/{id}/assign:
 *   post:
 *     summary: Manually assign collector to pickup request
 *     tags:
 *       - Admin
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - collector_id
 *             properties:
 *               collector_id:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Collector assigned
 */
router.post('/pickups/:id/assign', assignPickup);
router.post('/pickups/:id/reassign', assignPickup);

export default router;
