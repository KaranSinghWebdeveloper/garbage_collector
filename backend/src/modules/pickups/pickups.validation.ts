import { z } from 'zod';

export const createPickupSchema = z.object({
  body: z.object({
    address_id: z.string().uuid('Invalid address ID'),
    scheduled_at: z.string().datetime({ message: 'scheduled_at must be an ISO datetime string' }),
    pickup_type: z.enum(['ON_DEMAND', 'SCHEDULED', 'DAILY_SUBSCRIPTION', 'RECYCLING']).optional().default('ON_DEMAND'),
    notes: z.string().optional(),
    estimated_amount: z.number().optional().default(0),
    items: z
      .array(
        z.object({
          waste_type_id: z.string().uuid('Invalid waste_type_id'),
          estimated_quantity: z.number().positive('Quantity must be positive'),
          unit: z.string().optional().default('KG'),
        }),
      )
      .optional(),
  }),
});

export const assignPickupSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid pickup ID'),
  }),
  body: z.object({
    collector_id: z.string().uuid('Invalid collector ID'),
  }),
});
