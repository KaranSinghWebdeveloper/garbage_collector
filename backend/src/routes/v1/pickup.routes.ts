import { Router } from 'express';
import { createPickup, getPickupById, getCustomerPickups, updatePickupStatus } from '../../controllers/pickup.controller.js';

const router = Router();

router.post('/', createPickup);
router.get('/:id', getPickupById);
router.get('/customer/:customerId', getCustomerPickups);
router.patch('/:id/status', updatePickupStatus);

export default router;
