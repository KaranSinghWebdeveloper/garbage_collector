import { Router } from 'express';
import { getCustomerRequests, createRequest, getAllForAdmin } from './recycling.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { requireRole } from '../../middlewares/role.middleware.js';
import { ROLES } from '../../constants/roles.js';

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /recycling:
 *   get:
 *     summary: Retrieve customer scrap recycling & eco-rewards history
 *     tags:
 *       - Recycling & Scrap
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Recycling requests list
 *   post:
 *     summary: Submit a new scrap recycling pickup request (Paper, Metal, E-Waste, Plastic)
 *     tags:
 *       - Recycling & Scrap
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
 *               - materials
 *               - scheduled_date
 *             properties:
 *               address_id:
 *                 type: string
 *                 format: uuid
 *               materials:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["Paper", "Plastic", "Cardboard"]
 *               estimated_weight_kg:
 *                 type: number
 *                 example: 12.5
 *               scheduled_date:
 *                 type: string
 *                 format: date
 *                 example: '2026-08-19'
 *     responses:
 *       201:
 *         description: Recycling request submitted successfully
 */
router.get('/', requireRole(ROLES.CUSTOMER, ROLES.ADMIN), getCustomerRequests);
router.post('/', requireRole(ROLES.CUSTOMER, ROLES.ADMIN), createRequest);

/**
 * @openapi
 * /recycling/admin:
 *   get:
 *     summary: List all platform scrap recycling requests (Admin only)
 *     tags:
 *       - Recycling & Scrap
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: All recycling requests list
 */
router.get('/admin', requireRole(ROLES.ADMIN), getAllForAdmin);

export default router;
