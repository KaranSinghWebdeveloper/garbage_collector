import { pool } from '../database/pool.js';
import { logger } from '../config/logger.js';

export async function generateDailySubscriptionPickups(): Promise<{ generatedCount: number }> {
  try {
    const now = new Date();
    const settingsRes = await pool.query('SELECT weekly_off_day FROM settings LIMIT 1').catch(() => ({ rows: [] as any[] }));
    const weeklyOffDay: string = settingsRes.rows[0]?.weekly_off_day || 'Wednesday';

    const currentDayName = now.toLocaleString('en-US', { weekday: 'long' });
    if (currentDayName.toLowerCase() === weeklyOffDay.toLowerCase()) {
      logger.info(`[DailySubscriptionJob] Today (${currentDayName}) is weekly off day (${weeklyOffDay}). Skipping pickup generation.`);
      return { generatedCount: 0 };
    }

    const activeSubsRes = await pool.query(
      `SELECT s.id, s.customer_id, s.address_id, s.subscription_plan_id FROM subscriptions s WHERE s.status = 'ACTIVE'`
    );

    let count = 0;
    for (const sub of activeSubsRes.rows) {
      const existingRes = await pool.query(
        `SELECT id FROM pickup_requests WHERE customer_id = $1 AND pickup_type = 'DAILY_SUBSCRIPTION' AND DATE(created_at) = CURRENT_DATE`,
        [sub.customer_id]
      );

      if (existingRes.rows.length === 0) {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        await pool.query(
          `INSERT INTO pickup_requests (customer_id, address_id, scheduled_at, pickup_type, notes, estimated_amount, status, pickup_otp)
           VALUES ($1, $2, CURRENT_TIMESTAMP, 'DAILY_SUBSCRIPTION', 'Daily Household Plan Garbage Collection', 0.00, 'REQUESTED', $3)`,
          [sub.customer_id, sub.address_id, otp]
        );
        count++;
      }
    }

    if (count > 0) {
      logger.info(`[DailySubscriptionJob] Successfully generated ${count} daily subscription pickup request(s) for active subscribers.`);
    }
    return { generatedCount: count };
  } catch (error) {
    logger.error({ err: error }, '[DailySubscriptionJob] Failed to generate daily subscription pickups');
    return { generatedCount: 0 };
  }
}

let lastRunDateStr = '';

export function initDailySubscriptionJob(): void {
  generateDailySubscriptionPickups().catch(() => {});

  setInterval(() => {
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const currentHour = now.getHours();

    if (currentHour === 1 && lastRunDateStr !== todayStr) {
      lastRunDateStr = todayStr;
      generateDailySubscriptionPickups().catch(() => {});
    }
  }, 60 * 60 * 1000);
}

