import { z } from 'zod';
export const couponTypes = [
    'percentage',
    'fixed_amount',
    'free_shipping',
    'bogo',
    'bundle'
];
export const couponStatuses = [
    'active',
    'used',
    'expired',
    'cancelled'
];
export const couponSchema = z.object({
    code: z.string().min(4).max(50),
    description: z.string().max(500).optional(),
    type: z.enum(couponTypes),
    status: z.enum(couponStatuses).default('active'),
    merchant_id: z.string().uuid(),
    campaign_id: z.string().uuid().optional(),
    discount_value: z.number().min(0),
    min_purchase: z.number().min(0).optional(),
    max_discount: z.number().min(0).optional(),
    start_date: z.string().datetime(),
    end_date: z.string().datetime().optional(),
    usage_limit: z.number().int().min(1).optional(),
    usage_count: z.number().int().min(0).default(0),
    is_single_use: z.boolean().default(false),
    is_public: z.boolean().default(true),
    applies_to: z.array(z.string().uuid()).optional(),
    conditions: z.record(z.any()).optional(),
});
