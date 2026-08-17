import { z } from 'zod';

export const createAddressSchema = z.object({
  body: z.object({
    label: z.string().optional().default('Home'),
    address_line_1: z.string().min(3, 'Address Line 1 is required'),
    address_line_2: z.string().optional(),
    landmark: z.string().optional(),
    city: z.string().min(2, 'City is required'),
    state: z.string().min(2, 'State is required'),
    country: z.string().optional().default('India'),
    postal_code: z.string().min(5, 'Postal code is required'),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    is_default: z.boolean().optional(),
  }),
});

export const updateAddressSchema = z.object({
  params: z.object({
    id: z.string().uuid('Invalid address ID'),
  }),
  body: z.object({
    label: z.string().optional(),
    address_line_1: z.string().optional(),
    address_line_2: z.string().optional(),
    landmark: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    country: z.string().optional(),
    postal_code: z.string().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    is_default: z.boolean().optional(),
  }),
});
