import { Router } from 'express';
import { createClient } from '../lib/supabase/server.js';
import { ApiError } from '../middleware/errorHandler.js';
import { merchantSchema } from '../lib/validations/merchant.js';

const router = Router();

// Get all merchants
router.get('/', async (req, res, next) => {
  try {
    
    const { page = 1, limit = 10, status, search } = req.query;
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
      .from('merchants')
      .select('*', { count: 'exact' })
      .order('joined_date', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
    }

    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    
    const { data, error, count } = await query.range(from, to);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to fetch merchants', 500);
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

// Create a new merchant
router.post('/', async (req, res, next) => {
  try {
    const validation = merchantSchema.safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    const { data: existingMerchant } = await supabase
      .from('merchants')
      .select('id')
      .eq('email', validation.data.email)
      .single();

    if (existingMerchant) {
      throw new ApiError('A merchant with this email already exists', 409);
    }

    const { data, error } = await supabase
      .from('merchants')
      .insert([{
        ...validation.data,
        joined_date: new Date().toISOString(),
        last_active: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to create merchant', 500);
    }

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// Get a single merchant
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Merchant ID is required', 400);
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('merchants')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new ApiError('Merchant not found', 404);
      }
      throw error;
    }

    if (!data) {
      throw new ApiError('Merchant not found', 404);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Update a merchant
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Merchant ID is required', 400);
    }

    const validation = merchantSchema.partial().safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // Check if merchant exists
    const { data: existingMerchant } = await supabase
      .from('merchants')
      .select('id')
      .eq('id', id)
      .single();

    if (!existingMerchant) {
      throw new ApiError('Merchant not found', 404);
    }

    // Check if email is being updated to an existing one
    if (validation.data.email) {
      const { data: emailExists } = await supabase
        .from('merchants')
        .select('id')
        .eq('email', validation.data.email)
        .neq('id', id)
        .single();

      if (emailExists) {
        throw new ApiError('A merchant with this email already exists', 409);
      }
    }

    // Update the merchant
    const { data, error } = await supabase
      .from('merchants')
      .update({
        ...validation.data,
        last_active: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to update merchant', 500);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Delete a merchant
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Merchant ID is required', 400);
    }

    const supabase = createClient();

    // Check if merchant exists
    const { data: existingMerchant } = await supabase
      .from('merchants')
      .select('id')
      .eq('id', id)
      .single();

    if (!existingMerchant) {
      throw new ApiError('Merchant not found', 404);
    }

    // Check if merchant has any active campaigns
    const { data: activeCampaigns } = await supabase
      .from('campaigns')
      .select('id', { count: 'exact' })
      .eq('merchant_id', id)
      .eq('status', 'active');

    if (activeCampaigns && activeCampaigns.length > 0) {
      throw new ApiError(
        'Cannot delete merchant with active campaigns',
        400
      );
    }

    // Delete the merchant
    const { error } = await supabase
      .from('merchants')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to delete merchant', 500);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Update merchant status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!id) {
      throw new ApiError('Merchant ID is required', 400);
    }

    const validStatuses = ['active', 'pending', 'suspended'] as const;
    if (!status || !validStatuses.includes(status as any)) {
      throw new ApiError(
        `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        400
      );
    }

    const supabase = createClient();

    // Check if merchant exists
    const { data: existingMerchant } = await supabase
      .from('merchants')
      .select('id, status')
      .eq('id', id)
      .single();

    if (!existingMerchant) {
      throw new ApiError('Merchant not found', 404);
    }

    // Don't update if status is the same
    if (existingMerchant.status === status) {
      return res.json({ 
        message: 'Status unchanged',
        status: existingMerchant.status 
      });
    }

    // Additional business logic based on status change
    if (status === 'suspended') {
      // Check if merchant has active campaigns that need to be paused
      const { data: activeCampaigns } = await supabase
        .from('campaigns')
        .select('id')
        .eq('merchant_id', id)
        .eq('status', 'active');

      if (activeCampaigns && activeCampaigns.length > 0) {
        // Auto-pause active campaigns
        await supabase
          .from('campaigns')
          .update({ status: 'paused' })
          .eq('merchant_id', id)
          .eq('status', 'active');
      }
    }

    // Update the merchant status
    const { data, error } = await supabase
      .from('merchants')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to update merchant status', 500);
    }

    // Log the status change
    await supabase
      .from('merchant_status_history')
      .insert([{
        merchant_id: id,
        previous_status: existingMerchant.status,
        new_status: status,
        changed_at: new Date().toISOString()
      }]);

    res.json({
      ...data,
      previous_status: existingMerchant.status,
      message: `Merchant status updated to ${status}`
    });
  } catch (error) {
    next(error);
  }
});

export default router;
