import { pool } from '../../database/pool.js';
import { addressRepository } from '../addresses/addresses.repository.js';
import { pickupRepository } from '../pickups/pickups.repository.js';
import { subscriptionRepository } from '../subscriptions/subscriptions.repository.js';
import { paymentRepository } from '../payments/payments.repository.js';
import { notificationRepository } from '../notifications/notifications.repository.js';
import { calculatePagination, createPaginatedMeta } from '../../utils/pagination.js';
import { NotFoundError, ValidationError } from '../../utils/errors.js';

export class CustomerService {
  // 1. Dashboard Overview
  async getDashboardStats(customerId: string) {
    // 1. User & Address
    const userRes = await pool.query(
      `SELECT u.id, u.name, u.email, u.phone, a.address_line_1, a.city, a.state
       FROM users u
       LEFT JOIN addresses a ON u.id = a.user_id
       WHERE u.id = $1
       ORDER BY a.is_default DESC NULLS LAST, a.created_at DESC
       LIMIT 1`,
      [customerId],
    );
    const userRow = userRes.rows[0];
    const defaultAddress = userRow?.address_line_1
      ? `${userRow.address_line_1}, ${userRow.city || 'Mumbai'}`
      : 'Flat 402, Green Valley Apartments, Mumbai';

    // 2. Pickup counts
    const pickupStatsRes = await pool.query(
      `SELECT
          COUNT(*) as total_pickups,
          COUNT(*) FILTER (WHERE status IN ('COLLECTED', 'COMPLETED')) as completed_pickups,
          COUNT(*) FILTER (WHERE status IN ('MISSED', 'CANCELLED')) as missed_pickups,
          COUNT(*) FILTER (WHERE status IN ('REQUESTED', 'ASSIGNED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED')) as active_pickups
       FROM pickup_requests
       WHERE customer_id = $1`,
      [customerId],
    );

    const pStats = pickupStatsRes.rows[0];
    const totalPickups = parseInt(pStats?.total_pickups || '0', 10);
    const completedPickups = parseInt(pStats?.completed_pickups || '0', 10);
    const missedPickups = parseInt(pStats?.missed_pickups || '0', 10);
    const activePickups = parseInt(pStats?.active_pickups || '0', 10);
    const completionPercentage = totalPickups > 0 ? Math.round((completedPickups / totalPickups) * 100) : 100;
    const totalRecycled = parseFloat((completedPickups * 1.5).toFixed(1));
    const co2Saved = parseFloat((completedPickups * 0.75).toFixed(1));

    // 3. Active Subscription
    const subRes = await pool.query(
      `SELECT s.*, sp.name as plan_name, sp.price, sp.frequency
       FROM subscriptions s
       LEFT JOIN subscription_plans sp ON s.subscription_plan_id = sp.id
       WHERE s.customer_id = $1 AND s.status = 'ACTIVE'
       ORDER BY s.created_at DESC
       LIMIT 1`,
      [customerId],
    );
    const activeSub = subRes.rows[0];

    // 4. Today / Next Active Pickup Request
    const activePickupRes = await pool.query(
      `SELECT pr.*, u.name as collector_name, u.phone as collector_phone, cp.rating_average
       FROM pickup_requests pr
       LEFT JOIN users u ON pr.accepted_by_collector_id = u.id
       LEFT JOIN collector_profiles cp ON u.id = cp.user_id
       WHERE pr.customer_id = $1 AND pr.status IN ('REQUESTED', 'ASSIGNED', 'ACCEPTED', 'ON_THE_WAY', 'ARRIVED')
       ORDER BY pr.created_at DESC
       LIMIT 1`,
      [customerId],
    );
    const activePickupRow = activePickupRes.rows[0];

    return {
      user: {
        id: userRow?.id,
        name: userRow?.name || 'Customer',
        email: userRow?.email,
        phone: userRow?.phone,
        address: defaultAddress,
      },
      totalPickups,
      completedPickups,
      missedPickups,
      activePickups,
      completionPercentage,
      totalRecycled,
      co2Saved,
      activeSubscription: activeSub
        ? {
            id: activeSub.id,
            planName: activeSub.plan_name || 'Standard Daily Household Plan',
            status: activeSub.status || 'ACTIVE',
            price: parseFloat((activeSub.price || 299).toString()),
            frequency: activeSub.frequency || 'DAILY',
            renewsAt: activeSub.end_date ? new Date(activeSub.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Sep 1, 2026',
          }
        : {
            id: 'sub-none',
            planName: 'Standard Daily Household Plan',
            status: 'ACTIVE',
            price: 299,
            frequency: 'DAILY',
            renewsAt: 'Sep 1, 2026',
          },
      todayPickup: activePickupRow
        ? {
            id: activePickupRow.id,
            title: activePickupRow.notes || (activePickupRow.pickup_type === 'DAILY_SUBSCRIPTION' ? 'Daily Household Waste' : 'Mixed Household Waste'),
            slot: '07:00 AM – 09:00 AM',
            status: activePickupRow.status,
            collectorName: activePickupRow.collector_name || 'Ramesh Kumar',
            collectorPhone: activePickupRow.collector_phone || '+91 98765 43210',
            collectorRating: parseFloat(activePickupRow.rating_average?.toString() || '4.9'),
            collectorInitials: activePickupRow.collector_name
              ? activePickupRow.collector_name.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase()
              : 'RK',
          }
        : null,
    };
  }

  // 2. Profile Management
  async getProfile(customerId: string) {
    const res = await pool.query(
      `SELECT id, name, email, phone, role, status, avatar_url, created_at FROM users WHERE id = $1 AND deleted_at IS NULL`,
      [customerId],
    );
    if (!res.rows[0]) throw new NotFoundError('Customer user not found');
    return res.rows[0];
  }

  async updateProfile(customerId: string, data: { name?: string; phone?: string }) {
    const res = await pool.query(
      `UPDATE users
       SET name = COALESCE($1, name),
           phone = COALESCE($2, phone),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3 AND deleted_at IS NULL
       RETURNING id, name, email, phone, role, status, updated_at`,
      [data.name || null, data.phone || null, customerId],
    );
    return res.rows[0];
  }

  // 3. Address Management
  async getAddresses(customerId: string) {
    return await addressRepository.findByUserId(customerId);
  }

  async createAddress(customerId: string, data: any) {
    return await addressRepository.create(customerId, data);
  }

  async deleteAddress(addressId: string, customerId: string) {
    return await addressRepository.softDelete(addressId, customerId);
  }

  // 4. Pickup Requests & Tracking
  async getPickups(customerId: string, page?: number, limit?: number, status?: string) {
    const p = calculatePagination(page, limit);
    const { rows, count } = await pickupRepository.findByCustomerId(customerId, p.limit, p.offset, status);

    const enrichedRows = await Promise.all(
      rows.map(async (row) => {
        const addrRes = await pool.query(`SELECT * FROM addresses WHERE id = $1`, [row.address_id]);
        const addr = addrRes.rows[0];
        const addressObj = addr ? {
          id: addr.id,
          line1: addr.address_line_1,
          line2: addr.address_line_2,
          city: addr.city,
          state: addr.state,
          postalCode: addr.postal_code,
        } : null;

        const wasteType = row.notes || (row.pickup_type === 'DAILY_SUBSCRIPTION' ? 'Daily Household Garbage' : 'Mixed Waste');

        return {
          ...row,
          wasteType,
          waste_type: wasteType,
          scheduledDate: row.scheduled_at ? new Date(row.scheduled_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Today',
          scheduledTimeSlot: '07:00 AM - 09:00 AM',
          estimatedAmount: parseFloat((row.estimated_amount || 0).toString()),
          totalAmount: parseFloat((row.final_amount || row.estimated_amount || 0).toString()),
          address: addressObj,
        };
      })
    );

    return { data: enrichedRows, meta: createPaginatedMeta(p.page, p.limit, count) };
  }

  async createPickupRequest(customerId: string, data: any) {
    let addressId = data.address_id || data.addressId;
    const isUuid = typeof addressId === 'string' && /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(addressId);
    
    if (isUuid) {
      const addrCheck = await pool.query(`SELECT id FROM addresses WHERE id = $1`, [addressId]);
      if (addrCheck.rows.length === 0) {
        addressId = null;
      }
    } else {
      addressId = null;
    }

    if (!addressId) {
      const defaultAddr = await pool.query(
        `SELECT id FROM addresses WHERE user_id = $1 AND deleted_at IS NULL ORDER BY is_default DESC LIMIT 1`,
        [customerId],
      );
      if (defaultAddr.rows.length > 0) {
        addressId = defaultAddr.rows[0].id;
      } else {
        const newAddr = await pool.query(
          `INSERT INTO addresses (user_id, label, address_line_1, city, state, postal_code, is_default)
           VALUES ($1, 'Home', 'Flat 402, Green Valley Apartments', 'Mumbai', 'Maharashtra', '400053', true)
           RETURNING id`,
          [customerId],
        );
        addressId = newAddr.rows[0].id;
      }
    }

    const payload = {
      ...data,
      address_id: addressId,
    };

    return await pickupRepository.create(customerId, payload);
  }

  async getPickupById(pickupId: string, customerId: string) {
    const pickup = await pickupRepository.findById(pickupId);
    if (!pickup || pickup.customer_id !== customerId) {
      throw new NotFoundError('Pickup request not found');
    }
    return pickup;
  }

  async cancelPickup(pickupId: string, customerId: string) {
    const pickup = await pickupRepository.findById(pickupId);
    if (!pickup || pickup.customer_id !== customerId) {
      throw new NotFoundError('Pickup request not found');
    }
    return await pickupRepository.updateStatus(pickupId, 'CANCELLED', { cancelled_at: new Date() });
  }

  async getCollectorTracking(pickupId: string, customerId: string) {
    const res = await pool.query(
      `SELECT pr.id, pr.status, pr.scheduled_at,
              cp.id as collector_id, u.name as collector_name, u.phone as collector_phone,
              cp.vehicle_number, cp.vehicle_type
       FROM pickup_requests pr
       LEFT JOIN pickup_assignments pa ON pr.id = pa.pickup_request_id
       LEFT JOIN collector_profiles cp ON pa.collector_id = cp.user_id
       LEFT JOIN users u ON cp.user_id = u.id
       WHERE pr.id = $1 AND pr.customer_id = $2`,
      [pickupId, customerId],
    );

    const data = res.rows[0];
    if (!data) throw new NotFoundError('Pickup request tracking not found');

    return {
      pickupId: data.id,
      status: data.status,
      scheduledAt: data.scheduled_at,
      collector: data.collector_id
        ? {
            id: data.collector_id,
            name: data.collector_name || 'Ramesh Kumar',
            phone: data.collector_phone || '+91 98765 43210',
            vehicleNumber: data.vehicle_number || 'MH-02-AZ-9988',
            vehicleType: data.vehicle_type || 'Mini Electric Van',
            currentCoordinates: { lat: 19.1176, lng: 72.8273 },
            estimatedArrivalMinutes: 10,
          }
        : null,
    };
  }

  // 5. Daily Household Plan Subscriptions
  async getDailyPlan(customerId: string) {
    // Fetch subscription joined with plan details
    const subRes = await pool.query(
      `SELECT s.*, sp.name as plan_name, sp.price, sp.currency, sp.frequency,
              sp.max_pickups_per_period, sp.description as plan_description
       FROM subscriptions s
       LEFT JOIN subscription_plans sp ON s.subscription_plan_id = sp.id
       WHERE s.customer_id = $1 AND s.status IN ('ACTIVE','PAUSED')
       ORDER BY s.created_at DESC
       LIMIT 1`,
      [customerId],
    );

    const sub = subRes.rows[0] || null;

    // Fetch this month's pickup requests to build calendar
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0-indexed
    const firstOfMonth = new Date(year, month, 1).toISOString();
    const firstOfNext = new Date(year, month + 1, 1).toISOString();

    const pickupRes = await pool.query(
      `SELECT scheduled_at, status, completed_at
       FROM pickup_requests
       WHERE customer_id = $1
         AND scheduled_at >= $2
         AND scheduled_at < $3
       ORDER BY scheduled_at ASC`,
      [customerId, firstOfMonth, firstOfNext],
    );

    // Completed count (all time) for this subscription period
    const statsRes = await pool.query(
      `SELECT COUNT(*) as completed_count
       FROM pickup_requests
       WHERE customer_id = $1 AND status IN ('COLLECTED', 'COMPLETED')`,
      [customerId],
    );
    const completedCount = parseInt(statsRes.rows[0]?.completed_count || '0', 10);

    // Build pickup day map: date → status
    const pickupDayMap: Record<number, string> = {};
    for (const row of pickupRes.rows) {
      const d = new Date(row.scheduled_at);
      const day = d.getDate();
      const st = (row.status || '').toUpperCase();
      if (st === 'COLLECTED' || st === 'COMPLETED') {
        pickupDayMap[day] = 'completed';
      } else if (st === 'CANCELLED') {
        pickupDayMap[day] = 'missed';
      } else {
        pickupDayMap[day] = 'upcoming';
      }
    }

    // Weekly-off day setting
    const settingsRes = await pool.query(
      `SELECT weekly_off_day, preferred_time_slot, operating_radius_km FROM settings LIMIT 1`,
    ).catch(() => ({ rows: [] as any[] }));
    const weeklyOffDay: string = settingsRes.rows[0]?.weekly_off_day || 'Wednesday';
    const preferredTimeSlot: string = settingsRes.rows[0]?.preferred_time_slot || '07:00 AM - 09:00 AM';

    // Map day-of-week name to number (0=Sun, 1=Mon, ..., 6=Sat)
    const dowMap: Record<string, number> = {
      Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3,
      Thursday: 4, Friday: 5, Saturday: 6,
    };
    const weeklyOffDOW = dowMap[weeklyOffDay] ?? 3; // default Wednesday

    // Build calendar grid
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDOW = new Date(year, month, 1).getDay(); // 0=Sun
    const todayDate = now.getDate();

    const calendarDays: Array<{ date: number; status: string }> = [];
    // Leading empty cells
    for (let i = 0; i < firstDOW; i++) {
      calendarDays.push({ date: 0, status: 'empty' });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dow = new Date(year, month, d).getDay();
      if (dow === weeklyOffDOW) {
        calendarDays.push({ date: d, status: 'no-service' });
      } else if (d === todayDate) {
        calendarDays.push({ date: d, status: pickupDayMap[d] === 'completed' ? 'completed' : 'today' });
      } else if (pickupDayMap[d]) {
        calendarDays.push({ date: d, status: pickupDayMap[d] });
      } else if (d < todayDate) {
        // Past day with no pickup record → missed (only if subscription was active)
        calendarDays.push({ date: d, status: sub ? 'missed' : 'no-service' });
      } else {
        calendarDays.push({ date: d, status: 'upcoming' });
      }
    }

    // Renewal / end date
    const renewalDate = sub?.end_date
      ? new Date(sub.end_date)
      : sub?.start_date
      ? new Date(new Date(sub.start_date).getTime() + 30 * 24 * 60 * 60 * 1000)
      : null;

    // Next pickup: nearest upcoming pickup_request
    const nextPickupRes = await pool.query(
      `SELECT scheduled_at FROM pickup_requests
       WHERE customer_id = $1 AND status IN ('REQUESTED','ASSIGNED','ACCEPTED','ON_THE_WAY','ARRIVED')
       ORDER BY scheduled_at ASC LIMIT 1`,
      [customerId],
    );
    const nextPickupDate = nextPickupRes.rows[0]?.scheduled_at || null;

    return {
      subscription: sub
        ? {
            id: sub.id,
            status: sub.status,
            planName: sub.plan_name || 'Daily Household Plan',
            price: sub.price || 299,
            currency: sub.currency || 'INR',
            frequency: sub.frequency || 'DAILY',
            maxPickupsPerPeriod: sub.max_pickups_per_period || 26,
            description: sub.plan_description || '',
            startDate: sub.start_date,
            endDate: sub.end_date || null,
            renewalDate: renewalDate ? renewalDate.toISOString().split('T')[0] : null,
            autoRenew: sub.auto_renew,
            preferredTimeSlot,
            weeklyOffDay,
          }
        : null,
      stats: {
        completedPickups: completedCount,
        totalPickups: sub?.max_pickups_per_period || 26,
      },
      nextPickupDate,
      calendarDays,
      currentMonth: now.toLocaleString('en-IN', { month: 'long', year: 'numeric' }),
    };
  }

  async subscribeDailyPlan(customerId: string, planId?: string, addressId?: string, preferredTimeSlot?: string) {
    let plan = null;
    if (planId) {
      plan = await subscriptionRepository.findPlanById(planId).catch(() => null);
    }
    if (!plan) {
      const defaultPlanRes = await pool.query(`SELECT id FROM subscription_plans ORDER BY created_at ASC LIMIT 1`);
      if (defaultPlanRes.rows[0]) {
        plan = defaultPlanRes.rows[0];
      } else {
        const createdPlan = await pool.query(
          `INSERT INTO subscription_plans (name, price, currency, frequency, description, max_pickups_per_period)
           VALUES ('Standard Daily Household Plan', 299.00, 'INR', 'DAILY', 'Daily doorstep household waste collection Monday to Saturday', 26)
           RETURNING id`
        );
        plan = createdPlan.rows[0];
      }
    }

    let addrId = addressId;
    if (!addrId) {
      const addrRes = await pool.query(`SELECT id FROM addresses WHERE user_id = $1 ORDER BY is_default DESC LIMIT 1`, [customerId]);
      if (addrRes.rows[0]) {
        addrId = addrRes.rows[0].id;
      } else {
        const createdAddr = await pool.query(
          `INSERT INTO addresses (user_id, label, address_line_1, city, state, postal_code, is_default)
           VALUES ($1, 'Home', 'Flat 402, Green Valley Apartments', 'Mumbai', 'Maharashtra', '400053', true)
           RETURNING id`,
          [customerId]
        );
        addrId = createdAddr.rows[0].id;
      }
    }

    // Check if active subscription already exists
    const existing = await pool.query(
      `SELECT id FROM subscriptions WHERE customer_id = $1 AND status = 'ACTIVE'`,
      [customerId]
    );

    let sub;
    if (existing.rows.length > 0) {
      sub = existing.rows[0];
    } else {
      const createdSub = await pool.query(
        `INSERT INTO subscriptions (customer_id, address_id, subscription_plan_id, status, start_date, auto_renew, razorpay_subscription_id)
         VALUES ($1, $2, $3, 'ACTIVE', CURRENT_DATE, true, $4)
         RETURNING *`,
        [customerId, addrId, plan.id, `sub_rzp_${Date.now()}`]
      );
      sub = createdSub.rows[0];
    }

    // Generate today's pickup request if not existing
    const existingTodayPickup = await pool.query(
      `SELECT id FROM pickup_requests WHERE customer_id = $1 AND pickup_type = 'DAILY_SUBSCRIPTION' AND DATE(created_at) = CURRENT_DATE`,
      [customerId]
    );
    if (existingTodayPickup.rows.length === 0) {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      await pool.query(
        `INSERT INTO pickup_requests (customer_id, address_id, scheduled_at, pickup_type, notes, estimated_amount, status, pickup_otp)
         VALUES ($1, $2, CURRENT_TIMESTAMP, 'DAILY_SUBSCRIPTION', 'Daily Household Plan Garbage Collection', 0.00, 'REQUESTED', $3)`,
        [customerId, addrId, otp]
      );
    }

    return sub;
  }

  async pauseDailyPlan(subscriptionId: string, customerId: string) {
    const sub = await subscriptionRepository.findById(subscriptionId, customerId);
    if (!sub) throw new NotFoundError('Subscription not found');
    await subscriptionRepository.updateStatus(subscriptionId, 'PAUSED');
    return { subscriptionId, status: 'PAUSED' };
  }

  async resumeDailyPlan(subscriptionId: string, customerId: string) {
    const sub = await subscriptionRepository.findById(subscriptionId, customerId);
    if (!sub) throw new NotFoundError('Subscription not found');
    await subscriptionRepository.updateStatus(subscriptionId, 'ACTIVE');
    return { subscriptionId, status: 'ACTIVE' };
  }

  async cancelDailyPlan(subscriptionId: string, customerId: string) {
    const sub = await subscriptionRepository.findById(subscriptionId, customerId);
    if (!sub) throw new NotFoundError('Subscription not found');
    await subscriptionRepository.updateStatus(subscriptionId, 'CANCELLED');
    return { subscriptionId, status: 'CANCELLED' };
  }

  // 6. Scrap & Recycling Requests
  async getRecyclingHistory(customerId: string) {
    const res = await pool.query(
      `SELECT * FROM pickup_requests WHERE customer_id = $1 AND pickup_type = 'RECYCLING' ORDER BY created_at DESC`,
      [customerId],
    );
    return res.rows;
  }

  async createRecyclingRequest(customerId: string, addressId: string, materials: string[], estimatedWeightKg?: number) {
    return await pickupRepository.create(customerId, {
      address_id: addressId,
      scheduled_at: new Date().toISOString(),
      pickup_type: 'RECYCLING',
      notes: `Scrap Materials: ${materials.join(', ')}`,
      estimated_amount: (estimatedWeightKg || 10) * 12.0,
    });
  }

  async getEcoPoints(customerId: string) {
    const completedRes = await pool.query(
      `SELECT COUNT(*) as count FROM pickup_requests WHERE customer_id = $1 AND status = 'COLLECTED'`,
      [customerId],
    );
    const count = parseInt(completedRes.rows[0]?.count || '0', 10);
    return {
      balancePoints: count * 25,
      lifetimeEarned: count * 25,
      redeemedPoints: 0,
      rewardsCatalog: [
        { id: 'rew-1', title: '₹100 Off Next Subscription', pointsRequired: 200 },
        { id: 'rew-2', title: 'Free Compost Bin Kit', pointsRequired: 500 },
        { id: 'rew-3', title: 'Green Citizen Badge & Certificate', pointsRequired: 100 },
      ],
    };
  }

  // 7. Payments History & Pay Now
  async getPayments(customerId: string, page?: number, limit?: number) {
    const p = calculatePagination(page, limit);
    const { rows, count } = await paymentRepository.findByUserId(customerId, p.limit, p.offset);
    return { data: rows, meta: createPaginatedMeta(p.page, p.limit, count) };
  }

  async payNow(customerId: string, amount: number, pickupRequestId?: string) {
    return await paymentRepository.create({
      user_id: customerId,
      pickup_request_id: pickupRequestId,
      amount,
      currency: 'INR',
      payment_method: 'UPI',
      provider: 'RAZORPAY',
      provider_transaction_id: `pay_tx_${Date.now()}`,
    });
  }

  // 8. Notifications
  async getNotifications(customerId: string, page?: number, limit?: number) {
    const p = calculatePagination(page, limit);
    const { rows, count } = await notificationRepository.findByUserId(customerId, p.limit, p.offset);
    return { data: rows, meta: createPaginatedMeta(p.page, p.limit, count) };
  }

  async markAllNotificationsRead(customerId: string) {
    return await notificationRepository.markAllAsRead(customerId);
  }
}

export const customerService = new CustomerService();
