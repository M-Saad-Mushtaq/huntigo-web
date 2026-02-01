import { z } from 'zod';
export const dateRangeSchema = z.object({
    start_date: z.string().datetime().optional(),
    end_date: z.string().datetime().optional(),
    group_by: z.enum(['hour', 'day', 'week', 'month']).optional(),
});
export const locationMetricsSchema = dateRangeSchema.extend({
    group_by_location: z.boolean().default(true),
    include_coordinates: z.boolean().default(false),
    status: z.enum(['active', 'inactive', 'all']).default('active'),
});
export const campaignPerformanceSchema = dateRangeSchema.extend({
    campaign_ids: z.array(z.string().uuid()).optional(),
    status: z.enum(['active', 'completed', 'all']).default('active'),
    sort_by: z.enum(['name', 'start_date', 'end_date', 'conversion_rate', 'revenue']).default('name'),
    sort_order: z.enum(['asc', 'desc']).default('desc'),
});
export const activityFiltersSchema = dateRangeSchema.extend({
    types: z.array(z.string()).optional(),
    user_id: z.string().uuid().optional(),
    merchant_id: z.string().uuid().optional(),
    campaign_id: z.string().uuid().optional(),
    limit: z.number().int().min(1).max(100).default(50),
});
