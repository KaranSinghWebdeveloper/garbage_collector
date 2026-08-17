import { Router } from 'express';
import { getWasteTypes } from './waste-types.controller.js';

const router = Router();

/**
 * @openapi
 * /waste-types:
 *   get:
 *     summary: List all active waste categories (Dry, Wet, E-Waste, Plastic, etc.)
 *     tags:
 *       - Waste Types
 *     responses:
 *       200:
 *         description: List of active waste categories
 */
router.get('/', getWasteTypes);

export default router;
