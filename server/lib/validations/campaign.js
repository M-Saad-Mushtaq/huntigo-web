import { z } from 'zod';
export const campaignStatuses = [
    'draft',
    'active',
    'paused',
    'completed',
    'cancelled'
];
export const campaignTypes = [
    'discount',
    'referral',
    'loyalty',
    'giveaway',
    'flash_sale'
];
export const campaignSchema = z.object({
    name: z.string().min(3).max(100),
    description: z.string().max(1000).optional(),
    merchant_id: z.string().uuid(),
    brand_id: z.string().uuid().optional(),
    start_date: z.string().datetime(),
    end_date: z.string().datetime().optional(),
    status: z.enum(campaignStatuses).default('draft'),
    type: z.enum(campaignTypes),
    budget: z.number().min(0).optional(),
    target_metrics: z.record(z.any()).optional(),
    settings: z.record(z.any()).optional(),
    is_public: z.boolean().default(true),
    tags: z.array(z.string()).optional(),
    image_url: z.string().url().optional(),
    terms_conditions: z.string().optional(),
});
export const campaignAnalyticsSchema = z.object({
    start_date: z.string().datetime().optional(),
    end_date: z.string().datetime().optional(),
    group_by: z.enum(['day', 'week', 'month']).optional(),
});
