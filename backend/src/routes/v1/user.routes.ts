import { Router } from 'express';
import { getProfile, getAddresses, createAddress } from '../../controllers/user.controller.js';

const router = Router();

router.get('/:userId/profile', getProfile);
router.get('/:userId/addresses', getAddresses);
router.post('/:userId/addresses', createAddress);

export default router;
