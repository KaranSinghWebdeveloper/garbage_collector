import { z } from 'zod';

export const createSubscriptionSchema = z.object({
  body: z.object({
    planId: z.string().uuid('Invalid planId'),
    addressId: z.string().uuid('Invalid addressId'),
    startDate: z.string().optional(),
  }),
});
