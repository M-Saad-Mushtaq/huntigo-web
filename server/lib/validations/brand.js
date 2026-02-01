import { z } from 'zod';
export const brandStatuses = [
    'active',
    'inactive',
    'pending',
    'suspended'
];
export const brandSchema = z.object({
    name: z.string().min(2).max(100),
    description: z.string().max(2000).optional(),
    logo_url: z.string().url().optional(),
    website_url: z.string().url().optional(),
    status: z.enum(brandStatuses).default('active'),
    industry: z.string().max(100).optional(),
    contact_email: z.string().email(),
    contact_phone: z.string().max(20).optional(),
    address: z.string().max(500).optional(),
    city: z.string().max(100).optional(),
    state: z.string().max(100).optional(),
    country: z.string().max(100).optional(),
    postal_code: z.string().max(20).optional(),
    tax_id: z.string().max(50).optional(),
    vat_number: z.string().max(50).optional(),
    social_media: z.record(z.string().url()).optional(),
    settings: z.record(z.any()).optional(),
    metadata: z.record(z.any()).optional(),
});
