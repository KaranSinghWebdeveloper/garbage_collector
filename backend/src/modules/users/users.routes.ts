import { Router } from 'express';
import { getMe, updateMe } from './users.controller.js';
import { authenticate } from '../../middlewares/auth.middleware.js';
import { validateRequest } from '../../middlewares/validation.middleware.js';
import { updateUserProfileSchema } from './users.validation.js';

const router = Router();

router.use(authenticate);

/**
 * @openapi
 * /users/me:
 *   get:
 *     summary: Get profile details of currently authenticated user
 *     tags:
 *       - Users
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profile retrieved
 *   patch:
 *     summary: Update profile details (Name & Phone)
 *     tags:
 *       - Users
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
 *         description: Profile updated successfully
 */
router.get('/me', getMe);
router.patch('/me', validateRequest(updateUserProfileSchema), updateMe);

export default router;
