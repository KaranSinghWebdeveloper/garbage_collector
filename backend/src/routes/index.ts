import { Router } from 'express';
import authRoutes from '../modules/auth/auth.routes.js';
import userRoutes from '../modules/users/users.routes.js';
import customerRoutes from '../modules/customer/customer.routes.js';
import addressRoutes from '../modules/addresses/addresses.routes.js';
import wasteTypeRoutes from '../modules/waste-types/waste-types.routes.js';
import pickupRoutes from '../modules/pickups/pickups.routes.js';
import collectorRoutes from '../modules/collectors/collectors.routes.js';
import subscriptionRoutes from '../modules/subscriptions/subscriptions.routes.js';
import notificationRoutes from '../modules/notifications/notifications.routes.js';
import paymentRoutes from '../modules/payments/payments.routes.js';
import recyclingRoutes from '../modules/recycling/recycling.routes.js';
import adminRoutes from '../modules/admin/admin.routes.js';
import webhookRoutes from '../modules/payments/webhooks/razorpay-webhook.routes.js';
import { checkDatabaseHealth } from '../config/database.js';
import { sendSuccess, sendError } from '../utils/response.js';

const router = Router();

// Health Check Endpoints
router.get('/health', async (_req, res) => {
  const isDbHealthy = await checkDatabaseHealth();
  if (!isDbHealthy) {
    return sendError(res, 'Database health check failed', 500, 'DATABASE_UNHEALTHY');
  }
  return sendSuccess(
    res,
    { status: 'healthy', timestamp: new Date().toISOString(), service: 'garbage-collection-backend' },
    'Backend and PostgreSQL database operational',
  );
});

// Module API v1 Routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/customer', customerRoutes);
router.use('/addresses', addressRoutes);
router.use('/waste-types', wasteTypeRoutes);
router.use('/pickups', pickupRoutes);
router.use('/collector', collectorRoutes);
router.use('/subscriptions', subscriptionRoutes);
router.use('/payments', paymentRoutes);
router.use('/recycling', recyclingRoutes);
router.use('/notifications', notificationRoutes);
router.use('/admin', adminRoutes);

// Webhook Routes (No JWT authentication, uses Raw Body signature check)
router.use('/webhooks', webhookRoutes);

export default router;
