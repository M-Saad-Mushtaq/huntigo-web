import { Router } from 'express';
import { createClient } from '../lib/supabase/server.js';
import { ApiError } from '../middleware/errorHandler.js';
import { couponSchema } from '../lib/validations/coupon.js';

const router = Router();

// Get all coupons
router.get('/', async (req, res, next) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      type, 
      merchant_id, 
      campaign_id,
      search 
    } = req.query;
    
    const pageNum = parseInt(page as string) || 1;
    const limitNum = Math.min(parseInt(limit as string) || 10, 100);

    if (isNaN(pageNum) || pageNum < 1) {
      throw new ApiError('Invalid page number', 400);
    }

    if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
      throw new ApiError('Limit must be between 1 and 100', 400);
    }

    const supabase = createClient();
    let query = supabase
      .from('coupons')
      .select('*, merchant:merchants(id, name), campaign:campaigns(id, name)', { count: 'exact' })
      .order('created_at', { ascending: false });

    // Apply filters
    if (status) {
      query = query.eq('status', status);
    }
    if (type) {
      query = query.eq('type', type);
    }
    if (merchant_id) {
      query = query.eq('merchant_id', merchant_id);
    }
    if (campaign_id) {
      query = query.eq('campaign_id', campaign_id);
    }
    if (search) {
      query = query.or(`code.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    
    const { data, error, count } = await query.range(from, to);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to fetch coupons', 500);
    }

    res.json({
      data: data || [],
      pagination: {
        currentPage: pageNum,
        totalPages: Math.ceil((count || 0) / limitNum),
        totalItems: count || 0,
        itemsPerPage: limitNum
      }
    });
  } catch (error) {
    next(error);
  }
});

// Create a new coupon
router.post('/', async (req, res, next) => {
  try {
    const validation = couponSchema.safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // Check if coupon code already exists
    const { data: existingCoupon } = await supabase
      .from('coupons')
      .select('id')
      .eq('code', validation.data.code)
      .maybeSingle();

    if (existingCoupon) {
      throw new ApiError('A coupon with this code already exists', 409);
    }

    const { data, error } = await supabase
      .from('coupons')
      .insert([{
        ...validation.data,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select('*, merchant:merchants(id, name), campaign:campaigns(id, name)')
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to create coupon', 500);
    }

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// Get a single coupon
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Coupon ID is required', 400);
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('coupons')
      .select('*, merchant:merchants(*), campaign:campaigns(*)')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new ApiError('Coupon not found', 404);
      }
      throw error;
    }

    if (!data) {
      throw new ApiError('Coupon not found', 404);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Update a coupon
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Coupon ID is required', 400);
    }

    const validation = couponSchema.partial().safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // Check if coupon exists
    const { data: existingCoupon } = await supabase
      .from('coupons')
      .select('id, code')
      .eq('id', id)
      .single();

    if (!existingCoupon) {
      throw new ApiError('Coupon not found', 404);
    }

    // Check if code is being updated to an existing one
    if (validation.data.code && validation.data.code !== existingCoupon.code) {
      const { data: codeExists } = await supabase
        .from('coupons')
        .select('id')
        .eq('code', validation.data.code)
        .single();

      if (codeExists) {
        throw new ApiError('A coupon with this code already exists', 409);
      }
    }

    // Update the coupon
    const { data, error } = await supabase
      .from('coupons')
      .update({
        ...validation.data,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select('*, merchant:merchants(id, name), campaign:campaigns(id, name)')
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to update coupon', 500);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Delete a coupon
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Coupon ID is required', 400);
    }

    const supabase = createClient();

    // Check if coupon exists
    const { data: existingCoupon } = await supabase
      .from('coupons')
      .select('id, status')
      .eq('id', id)
      .single();

    if (!existingCoupon) {
      throw new ApiError('Coupon not found', 404);
    }

    // Check if coupon has been used
    if (existingCoupon.status === 'used') {
      throw new ApiError(
        'Cannot delete a coupon that has already been used',
        400
      );
    }

    // Delete the coupon
    const { error } = await supabase
      .from('coupons')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to delete coupon', 500);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Validate a coupon
router.post('/validate', async (req, res, next) => {
  try {
    const { code, merchant_id } = req.body;

    if (!code) {
      throw new ApiError('Coupon code is required', 400);
    }

    const supabase = createClient();
    const { data: coupon, error } = await supabase
      .from('coupons')
      .select('*, merchant:merchants(*)')
      .eq('code', code)
      .eq('status', 'active')
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new ApiError('Invalid or expired coupon', 404);
      }
      throw error;
    }

    if (!coupon) {
      throw new ApiError('Invalid or expired coupon', 404);
    }

    // Check if coupon is for a specific merchant
    if (merchant_id && coupon.merchant_id !== merchant_id) {
      throw new ApiError('This coupon is not valid for this merchant', 400);
    }

    // Check if coupon has expired
    const now = new Date();
    if (coupon.end_date && new Date(coupon.end_date) < now) {
      throw new ApiError('This coupon has expired', 400);
    }

    // Check if coupon has reached its usage limit
    if (coupon.usage_limit && coupon.usage_count >= coupon.usage_limit) {
      throw new ApiError('This coupon has reached its usage limit', 400);
    }

    res.json({
      valid: true,
      coupon: {
        id: coupon.id,
        code: coupon.code,
        type: coupon.type,
        discount_value: coupon.discount_value,
        min_purchase: coupon.min_purchase,
        max_discount: coupon.max_discount,
        description: coupon.description,
        merchant: coupon.merchant,
        expiry_date: coupon.end_date,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
