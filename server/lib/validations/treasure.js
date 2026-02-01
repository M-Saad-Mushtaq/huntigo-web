import { z } from 'zod';
export const treasureRarities = [
    'common',
    'uncommon',
    'rare',
    'epic',
    'legendary'
];
export const treasureStatuses = [
    'available',
    'claimed',
    'expired',
    'cancelled'
];
export const treasureSchema = z.object({
    name: z.string().min(3).max(100),
    description: z.string().max(1000).optional(),
    rarity: z.enum(treasureRarities),
    status: z.enum(treasureStatuses).default('available'),
    campaign_id: z.string().uuid(),
    merchant_id: z.string().uuid(),
    image_url: z.string().url().optional(),
    value: z.number().min(0),
    quantity: z.number().int().min(0).default(1),
    expiry_date: z.string().datetime().optional(),
    attributes: z.record(z.any()).optional(),
    is_tradeable: z.boolean().default(false),
    is_giftable: z.boolean().default(false),
});
