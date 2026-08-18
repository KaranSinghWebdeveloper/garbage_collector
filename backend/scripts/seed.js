const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/garbage_collector',
});

async function seed() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    console.log('🌱 Starting database seed script...');

    // 1. Clean existing mock data safely
    await client.query(`
      DELETE FROM notifications;
      DELETE FROM payments;
      DELETE FROM subscriptions;
      DELETE FROM pickup_assignments;
      DELETE FROM pickup_request_items;
      DELETE FROM pickup_requests;
      DELETE FROM collector_profiles;
      DELETE FROM addresses;
      DELETE FROM users;
      DELETE FROM waste_types;
      DELETE FROM subscription_plans;
    `);

    // 2. Insert Waste Types
    console.log('📦 Inserting Waste Types...');
    await client.query(`
      INSERT INTO waste_types (id, name, code, description, is_active) VALUES
      ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'Dry Waste', 'DRY', 'Paper, plastic, cardboard, glass, and metal', true),
      ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 'Wet / Organic Waste', 'WET', 'Kitchen waste, food scraps, and garden waste', true),
      ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 'E-Waste', 'EWASTE', 'Electronic appliances, gadgets, cables, batteries', true),
      ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 'Recyclable Scrap', 'SCRAP', 'High-value metal, brass, copper, and paper bundles', true);
    `);

    // 3. Insert Subscription Plans
    console.log('📅 Inserting Subscription Plans...');
    await client.query(`
      INSERT INTO subscription_plans (id, name, code, description, frequency, price, currency, max_pickups_per_period, is_active) VALUES
      ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b11', 'Essential Daily Plan', 'ESSENTIAL_DAILY', 'Daily door-to-door waste collection for small households', 'DAILY', 299.00, 'INR', 26, true),
      ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b12', 'Standard Household Plan', 'STANDARD_DAILY', 'Daily waste collection with Sunday scrap segregation', 'DAILY', 499.00, 'INR', 26, true),
      ('b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b13', 'Commercial Enterprise Plan', 'COMMERCIAL_DAILY', 'Daily bulk collection for offices & restaurants', 'DAILY', 1299.00, 'INR', 30, true);
    `);

    // 4. Insert Users (Customer, Collector, Admin)
    // Password for all accounts: Password123! ($2a$10$TBPM1ZDG1ZZpNcYff7yTz.BOWAUSqcFMRKUsd4tMOxzq.sfZrpL6m)
    console.log('👤 Inserting Demo Users...');
    await client.query(`
      INSERT INTO users (id, name, email, phone, password_hash, role, status) VALUES
      ('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c11', 'Priya Sharma', 'customer@example.com', '+919876543210', '$2a$10$TBPM1ZDG1ZZpNcYff7yTz.BOWAUSqcFMRKUsd4tMOxzq.sfZrpL6m', 'CUSTOMER', 'ACTIVE'),
      ('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c12', 'Ramesh Kumar', 'collector@example.com', '+915556677788', '$2a$10$TBPM1ZDG1ZZpNcYff7yTz.BOWAUSqcFMRKUsd4tMOxzq.sfZrpL6m', 'COLLECTOR', 'ACTIVE'),
      ('c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c13', 'Admin Manager', 'admin@example.com', '+919990000001', '$2a$10$TBPM1ZDG1ZZpNcYff7yTz.BOWAUSqcFMRKUsd4tMOxzq.sfZrpL6m', 'ADMIN', 'ACTIVE');
    `);

    const customerId = 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c11';
    const collectorUserId = 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380c12';

    // 5. Insert Collector Profile
    console.log('🚛 Inserting Collector Profile...');
    await client.query(`
      INSERT INTO collector_profiles (id, user_id, collector_code, vehicle_number, vehicle_type, availability_status, verification_status, rating_average, total_completed_pickups) VALUES
      ('d0eebc99-9c0b-4ef8-bb6d-6bb9bd380d11', '${collectorUserId}', 'COL-1001', 'MH-02-AZ-4421', 'AUTO_RICKSHAW', 'ONLINE', 'VERIFIED', 4.85, 142);
    `);

    // 6. Insert Addresses
    console.log('📍 Inserting Customer Addresses...');
    await client.query(`
      INSERT INTO addresses (id, user_id, label, address_line_1, address_line_2, landmark, city, state, postal_code, latitude, longitude, is_default) VALUES
      ('e0eebc99-9c0b-4ef8-bb6d-6bb9bd380e11', '${customerId}', 'Home', 'Flat 402, Green Valley Apartments', 'Off Link Road, Andheri West', 'Near Metro Station', 'Mumbai', 'Maharashtra', '400053', 19.1136, 72.8697, true),
      ('e0eebc99-9c0b-4ef8-bb6d-6bb9bd380e12', '${customerId}', 'Office', 'Suite 1204, Pinnacle Business Park', 'MIDC Central Road, Andheri East', 'Opposite ICICI Bank', 'Mumbai', 'Maharashtra', '400093', 19.1197, 72.8777, false);
    `);
    const homeAddressId = 'e0eebc99-9c0b-4ef8-bb6d-6bb9bd380e11';

    // 7. Insert Active Subscription
    console.log('💳 Inserting Active Subscription...');
    await client.query(`
      INSERT INTO subscriptions (id, customer_id, address_id, subscription_plan_id, status, start_date, end_date, next_pickup_at, auto_renew) VALUES
      ('f0eebc99-9c0b-4ef8-bb6d-6bb9bd380f11', '${customerId}', '${homeAddressId}', 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380b11', 'ACTIVE', '2026-08-01', '2026-08-31', CURRENT_TIMESTAMP + INTERVAL '1 day', true);
    `);
    const subscriptionId = 'f0eebc99-9c0b-4ef8-bb6d-6bb9bd380f11';

    // 8. Insert Pickup Requests
    console.log('🗑️ Inserting Pickup Requests...');
    await client.query(`
      INSERT INTO pickup_requests (id, customer_id, address_id, scheduled_at, status, pickup_type, notes, estimated_amount, final_amount, completed_at) VALUES
      ('11eebc99-9c0b-4ef8-bb6d-6bb9bd380111', '${customerId}', '${homeAddressId}', CURRENT_TIMESTAMP - INTERVAL '2 days', 'COLLECTED', 'ON_DEMAND', 'Paper and dry plastic bags', 49.00, 49.00, CURRENT_TIMESTAMP - INTERVAL '2 days'),
      ('11eebc99-9c0b-4ef8-bb6d-6bb9bd380112', '${customerId}', '${homeAddressId}', CURRENT_TIMESTAMP + INTERVAL '4 hours', 'ASSIGNED', 'ON_DEMAND', 'Daily Household Dry & Wet Waste', 69.00, NULL, NULL),
      ('11eebc99-9c0b-4ef8-bb6d-6bb9bd380113', '${customerId}', '${homeAddressId}', CURRENT_TIMESTAMP + INTERVAL '1 day', 'REQUESTED', 'SCRAP', 'Old newspapers and copper wires', 120.00, NULL, NULL);
    `);

    // 9. Insert Pickup Assignments
    console.log('📌 Inserting Pickup Assignments...');
    await client.query(`
      INSERT INTO pickup_assignments (id, pickup_request_id, collector_id, assignment_status, assigned_at, completed_at) VALUES
      ('22eebc99-9c0b-4ef8-bb6d-6bb9bd380211', '11eebc99-9c0b-4ef8-bb6d-6bb9bd380111', '${collectorUserId}', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '2 days', CURRENT_TIMESTAMP - INTERVAL '2 days'),
      ('22eebc99-9c0b-4ef8-bb6d-6bb9bd380212', '11eebc99-9c0b-4ef8-bb6d-6bb9bd380112', '${collectorUserId}', 'ACCEPTED', CURRENT_TIMESTAMP - INTERVAL '1 hour', NULL);
    `);

    // 10. Insert Payments Ledger
    console.log('💰 Inserting Payments...');
    await client.query(`
      INSERT INTO payments (id, user_id, pickup_request_id, subscription_id, amount, currency, payment_status, payment_method, provider, provider_transaction_id, paid_at) VALUES
      ('33eebc99-9c0b-4ef8-bb6d-6bb9bd380311', '${customerId}', NULL, '${subscriptionId}', 299.00, 'INR', 'SUCCESS', 'UPI', 'RAZORPAY', 'pay_Nzk1NzM0OTAx', CURRENT_TIMESTAMP - INTERVAL '16 days'),
      ('33eebc99-9c0b-4ef8-bb6d-6bb9bd380312', '${customerId}', '11eebc99-9c0b-4ef8-bb6d-6bb9bd380111', NULL, 49.00, 'INR', 'SUCCESS', 'UPI', 'RAZORPAY', 'pay_Nzk1NzM0OTAy', CURRENT_TIMESTAMP - INTERVAL '2 days');
    `);

    // 11. Insert Notifications
    console.log('🔔 Inserting Notifications...');
    await client.query(`
      INSERT INTO notifications (id, user_id, type, title, message, is_read, created_at) VALUES
      ('44eebc99-9c0b-4ef8-bb6d-6bb9bd380411', '${customerId}', 'PICKUP_SCHEDULED', 'Pickup Scheduled Successfully', 'Your waste pickup has been scheduled for today at 10:00 AM.', false, CURRENT_TIMESTAMP - INTERVAL '2 hours'),
      ('44eebc99-9c0b-4ef8-bb6d-6bb9bd380412', '${customerId}', 'COLLECTOR_ASSIGNED', 'Collector Assigned', 'Ramesh Kumar (MH-02-AZ-4421) has been assigned to your route.', true, CURRENT_TIMESTAMP - INTERVAL '1 hour'),
      ('44eebc99-9c0b-4ef8-bb6d-6bb9bd380413', '${collectorUserId}', 'NEW_JOB', 'New Pickup Job Assigned', 'Pickup request #1112 at Green Valley Apartments is ready.', false, CURRENT_TIMESTAMP - INTERVAL '1 hour');
    `);

    await client.query('COMMIT');
    console.log('✨ SUCCESS: Database fully seeded with valid bcrypt password hashes!');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    client.release();
    pool.end();
  }
}

seed();
