import { z } from 'zod'

export const merchantSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  business_type: z.string().min(2, 'Business type is required'),
  location: z.string().min(2, 'Location is required'),
  status: z.enum(['active', 'pending', 'suspended']).default('pending'),
  campaigns_count: z.number().int().nonnegative().default(0),
  total_revenue: z.number().nonnegative().default(0),
  avg_rating: z.number().min(0).max(5).default(0),
  joined_date: z.string().datetime().optional(),
  last_active: z.string().datetime().optional()
})

export type MerchantInput = z.infer<typeof merchantSchema>
