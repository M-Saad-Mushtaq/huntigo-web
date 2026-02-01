import { z } from 'zod';
export const locationTypes = [
    'physical',
    'virtual',
    'warehouse',
    'popup',
    'headquarters'
];
export const locationStatus = [
    'active',
    'inactive',
    'temporarily_closed',
    'coming_soon'
];
export const locationSchema = z.object({
    name: z.string().min(2).max(100),
    type: z.enum(locationTypes),
    status: z.enum(locationStatus).default('active'),
    merchant_id: z.string().uuid(),
    brand_id: z.string().uuid().optional(),
    address_line1: z.string().max(200),
    address_line2: z.string().max(200).optional(),
    city: z.string().max(100),
    state: z.string().max(100).optional(),
    country: z.string().max(100),
    postal_code: z.string().max(20),
    latitude: z.number().min(-90).max(90).optional(),
    longitude: z.number().min(-180).max(180).optional(),
    phone: z.string().max(20).optional(),
    email: z.string().email().optional(),
    website: z.string().url().optional(),
    operating_hours: z.record(z.any()).optional(),
    is_primary: z.boolean().default(false),
    description: z.string().max(1000).optional(),
    cover_image_url: z.string().url().optional(),
    logo_url: z.string().url().optional(),
    attributes: z.record(z.any()).optional(),
});
