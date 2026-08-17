import { Router } from 'express';
import { getAddresses, getAddressById, createAddress, deleteAddress } from './addresses.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validateRequest } from '../../middlewares/validation.middleware.js';
import { createAddressSchema } from './addresses.validation.js';

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /addresses:
 *   get:
 *     summary: List all doorstep addresses for the authenticated user
 *     tags:
 *       - Addresses
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Addresses retrieved
 *   post:
 *     summary: Add a new doorstep address
 *     tags:
 *       - Addresses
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
 *               address_line_2:
 *                 type: string
 *                 example: Off Link Road
 *               landmark:
 *                 type: string
 *                 example: Near Infinity Mall
 *               city:
 *                 type: string
 *                 example: Mumbai
 *               state:
 *                 type: string
 *                 example: Maharashtra
 *               postal_code:
 *                 type: string
 *                 example: '400053'
 *               latitude:
 *                 type: number
 *                 example: 19.1176
 *               longitude:
 *                 type: number
 *                 example: 72.8273
 *               is_default:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Address created
 */
router.get('/', getAddresses);
router.post('/', validateRequest(createAddressSchema), createAddress);

/**
 * @openapi
 * /addresses/{id}:
 *   get:
 *     summary: Get doorstep address details by ID
 *     tags:
 *       - Addresses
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
 *         description: Address details
 *   delete:
 *     summary: Soft-delete an address
 *     tags:
 *       - Addresses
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
router.get('/:id', getAddressById);
router.delete('/:id', deleteAddress);

export default router;
