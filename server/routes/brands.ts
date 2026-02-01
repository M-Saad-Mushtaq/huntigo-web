import { Router } from 'express';
import { createClient } from '../lib/supabase/server.js';
import { ApiError } from '../middleware/errorHandler.js';
import { brandSchema } from '../lib/validations/brand.js';

const router = Router();

// Get all brands
router.get('/', async (req, res, next) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      industry,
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
      .from('brands')
      .select('*', { count: 'exact' })
      .order('name', { ascending: true });

    // Apply filters
    if (status) {
      query = query.eq('status', status);
    }
    if (industry) {
      query = query.eq('industry', industry);
    }
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    
    const { data, error, count } = await query.range(from, to);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to fetch brands', 500);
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

// Create a new brand
router.post('/', async (req, res, next) => {
  try {
    const validation = brandSchema.safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // Check if brand with the same name already exists
    const { data: existingBrand } = await supabase
      .from('brands')
      .select('id')
      .eq('name', validation.data.name)
      .maybeSingle();

    if (existingBrand) {
      throw new ApiError('A brand with this name already exists', 409);
    }

    const { data, error } = await supabase
      .from('brands')
      .insert([{
        ...validation.data,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to create brand', 500);
    }

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// Get a single brand
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Brand ID is required', 400);
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('brands')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new ApiError('Brand not found', 404);
      }
      throw error;
    }

    if (!data) {
      throw new ApiError('Brand not found', 404);
    }

    // Get related data
    const [
      { data: campaigns },
      { data: locations },
      { data: coupons },
      { data: merchants },
    ] = await Promise.all([
      supabase
        .from('campaigns')
        .select('id, name, status, start_date, end_date')
        .eq('brand_id', id)
        .limit(5),
      
      supabase
        .from('locations')
        .select('id, name, city, country, is_primary')
        .eq('brand_id', id)
        .limit(5),
      
      supabase
        .from('coupons')
        .select('id, code, status, discount_value, type')
        .eq('brand_id', id)
        .limit(5),
      
      supabase
        .from('merchants')
        .select('id, name, email, status')
        .eq('brand_id', id)
        .limit(5),
    ]);

    res.json({
      ...data,
      _embedded: {
        campaigns: campaigns || [],
        locations: locations || [],
        coupons: coupons || [],
        merchants: merchants || [],
      },
    });
  } catch (error) {
    next(error);
  }
});

// Update a brand
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Brand ID is required', 400);
    }

    const validation = brandSchema.partial().safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // Check if brand exists
    const { data: existingBrand } = await supabase
      .from('brands')
      .select('id, name')
      .eq('id', id)
      .single();

    if (!existingBrand) {
      throw new ApiError('Brand not found', 404);
    }

    // Check if name is being updated to an existing one
    if (validation.data.name && validation.data.name !== existingBrand.name) {
      const { data: nameExists } = await supabase
        .from('brands')
        .select('id')
        .eq('name', validation.data.name)
        .single();

      if (nameExists) {
        throw new ApiError('A brand with this name already exists', 409);
      }
    }

    // Update the brand
    const { data, error } = await supabase
      .from('brands')
      .update({
        ...validation.data,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to update brand', 500);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Delete a brand
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Brand ID is required', 400);
    }

    const supabase = createClient();

    // Check if brand exists
    const { data: existingBrand } = await supabase
      .from('brands')
      .select('id, status')
      .eq('id', id)
      .single();

    if (!existingBrand) {
      throw new ApiError('Brand not found', 404);
    }

    // Check if brand has active campaigns
    const { data: activeCampaigns } = await supabase
      .from('campaigns')
      .select('id', { count: 'exact' })
      .eq('brand_id', id)
      .eq('status', 'active')
      .limit(1);

    if (activeCampaigns && activeCampaigns.length > 0) {
      throw new ApiError(
        'Cannot delete brand with active campaigns',
        400
      );
    }

    // Check if brand has associated locations
    const { data: brandLocations } = await supabase
      .from('locations')
      .select('id', { count: 'exact' })
      .eq('brand_id', id)
      .limit(1);

    if (brandLocations && brandLocations.length > 0) {
      throw new ApiError(
        'Cannot delete brand with associated locations. Please delete or reassign locations first.',
        400
      );
    }

    // Delete the brand
    const { error } = await supabase
      .from('brands')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to delete brand', 500);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Get brand statistics
router.get('/:id/stats', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Brand ID is required', 400);
    }

    const supabase = createClient();
    
    // Check if brand exists
    const { data: brandExists } = await supabase
      .from('brands')
      .select('id')
      .eq('id', id)
      .single();

    if (!brandExists) {
      throw new ApiError('Brand not found', 404);
    }

    // Get stats in parallel
    const [
      { count: campaignsCount },
      { count: activeCampaignsCount },
      { count: locationsCount },
      { count: couponsCount },
      { count: redemptionsCount },
      { data: revenueData },
    ] = await Promise.all([
      // Total campaigns
      supabase
        .from('campaigns')
        .select('id', { count: 'exact', head: true })
        .eq('brand_id', id),
      
      // Active campaigns
      supabase
        .from('campaigns')
        .select('id', { count: 'exact', head: true })
        .eq('brand_id', id)
        .eq('status', 'active'),
      
      // Total locations
      supabase
        .from('locations')
        .select('id', { count: 'exact', head: true })
        .eq('brand_id', id),
      
      // Total coupons
      supabase
        .from('coupons')
        .select('id', { count: 'exact', head: true })
        .eq('brand_id', id),
      
      // Total redemptions
      supabase
        .from('redemptions')
        .select('id', { count: 'exact', head: true })
        .eq('brand_id', id),
      
      // Total revenue
      supabase
        .from('transactions')
        .select('sum(amount)', { count: 'exact' })
        .eq('brand_id', id)
        .eq('status', 'completed'),
    ]);

    res.json({
      campaigns: {
        total: campaignsCount || 0,
        active: activeCampaignsCount || 0,
      },
      locations: locationsCount || 0,
      coupons: couponsCount || 0,
      redemptions: redemptionsCount || 0,
      revenue: parseFloat(revenueData?.[0]?.['sum(amount)'] || 0).toFixed(2),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
