import { Router } from 'express';
import { createClient } from '../lib/supabase/server.js';
import { ApiError } from '../middleware/errorHandler.js';
import { campaignSchema, campaignAnalyticsSchema } from '../lib/validations/campaign.js';

const router = Router();

// Get all campaigns
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status, search, merchant_id, brand_id, type } = req.query;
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
      .from('campaigns')
      .select('*, merchant:merchants(id, name, logo_url), brand:brands(id, name, logo_url)', { count: 'exact' })
      .order('created_at', { ascending: false });

    // Apply filters
    if (status) {
      query = query.eq('status', status);
    }
    if (merchant_id) {
      query = query.eq('merchant_id', merchant_id);
    }
    if (brand_id) {
      query = query.eq('brand_id', brand_id);
    }
    if (type) {
      query = query.eq('type', type);
    }
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    
    const { data, error, count } = await query.range(from, to);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to fetch campaigns', 500);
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

// Create a new campaign
router.post('/', async (req, res, next) => {
  try {
    const validation = campaignSchema.safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('campaigns')
      .insert([{
        ...validation.data,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select('*, merchant:merchants(id, name, logo_url), brand:brands(id, name, logo_url)')
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to create campaign', 500);
    }

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// Get a single campaign
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Campaign ID is required', 400);
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('campaigns')
      .select('*, merchant:merchants(*), brand:brands(*)')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new ApiError('Campaign not found', 404);
      }
      throw error;
    }

    if (!data) {
      throw new ApiError('Campaign not found', 404);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Update a campaign
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Campaign ID is required', 400);
    }

    const validation = campaignSchema.partial().safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // Check if campaign exists
    const { data: existingCampaign } = await supabase
      .from('campaigns')
      .select('id')
      .eq('id', id)
      .single();

    if (!existingCampaign) {
      throw new ApiError('Campaign not found', 404);
    }

    // Update the campaign
    const { data, error } = await supabase
      .from('campaigns')
      .update({
        ...validation.data,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select('*, merchant:merchants(id, name, logo_url), brand:brands(id, name, logo_url)')
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to update campaign', 500);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Delete a campaign
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Campaign ID is required', 400);
    }

    const supabase = createClient();

    // Check if campaign exists
    const { data: existingCampaign } = await supabase
      .from('campaigns')
      .select('id, status')
      .eq('id', id)
      .single();

    if (!existingCampaign) {
      throw new ApiError('Campaign not found', 404);
    }

    // Check if campaign has active redemptions
    const { data: activeRedemptions } = await supabase
      .from('redemptions')
      .select('id', { count: 'exact' })
      .eq('campaign_id', id)
      .limit(1);

    if (activeRedemptions && activeRedemptions.length > 0) {
      throw new ApiError(
        'Cannot delete campaign with active redemptions',
        400
      );
    }

    // Delete the campaign
    const { error } = await supabase
      .from('campaigns')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to delete campaign', 500);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Get campaign analytics
router.get('/:id/analytics', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Campaign ID is required', 400);
    }

    const validation = campaignAnalyticsSchema.safeParse(req.query);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const { start_date, end_date, group_by = 'day' } = validation.data;
    const supabase = createClient();

    // Check if campaign exists
    const { data: existingCampaign } = await supabase
      .from('campaigns')
      .select('id')
      .eq('id', id)
      .single();

    if (!existingCampaign) {
      throw new ApiError('Campaign not found', 404);
    }

    // Get date range for queries
    const dateRange = {
      from: start_date || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), // Default to last 30 days
      to: end_date || new Date().toISOString(),
    };

    // Get metrics in parallel
    const [
      { data: visitsData, error: visitsError },
      { data: redemptionsData, error: redemptionsError },
      { data: revenueData, error: revenueError },
      { data: usersData, error: usersError },
    ] = await Promise.all([
      // Get visits
      supabase
        .from('analytics_events')
        .select('count', { count: 'exact' })
        .eq('campaign_id', id)
        .eq('event_type', 'campaign_view')
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),

      // Get redemptions
      supabase
        .from('redemptions')
        .select('count', { count: 'exact' })
        .eq('campaign_id', id)
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),

      // Get revenue
      supabase
        .from('transactions')
        .select('sum(amount)', { count: 'exact' })
        .eq('campaign_id', id)
        .eq('status', 'completed')
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),

      // Get unique users
      supabase
        .from('redemptions')
        .select('user_id', { count: 'exact' })
        .eq('campaign_id', id)
        .gte('created_at', dateRange.from)
        .lte('created_at', dateRange.to),
    ]);

    if (visitsError || redemptionsError || revenueError || usersError) {
      console.error('Error fetching campaign analytics:', { visitsError, redemptionsError, revenueError, usersError });
      throw new ApiError('Failed to fetch campaign analytics', 500);
    }

    // Get time series data for the chart
    const { data: timeSeriesData, error: timeSeriesError } = await supabase.rpc('get_campaign_timeseries', {
      campaign_id: id,
      start_date: dateRange.from,
      end_date: dateRange.to,
      interval: group_by,
    });

    if (timeSeriesError) {
      console.error('Error fetching campaign time series data:', timeSeriesError);
      // Continue without time series data rather than failing the whole request
    }

    const visits = visitsData?.length || 0;
    const redemptions = redemptionsData?.length || 0;
    // Handle the revenue data from Supabase
    const revenue = revenueData && revenueData[0] ? Number(revenueData[0].sum) : 0;
    const uniqueUsers = new Set(usersData?.map((r: any) => r.user_id) || []).size;
    const conversionRate = visits > 0 ? (redemptions / visits) * 100 : 0;

    res.json({
      campaign_id: id,
      date_range: {
        start: dateRange.from,
        end: dateRange.to,
      },
      metrics: {
        visits,
        redemptions,
        revenue: parseFloat(revenue.toFixed(2)),
        unique_users: uniqueUsers,
        conversion_rate: parseFloat(conversionRate.toFixed(2)),
      },
      time_series: timeSeriesData || [],
    });
  } catch (error) {
    next(error);
  }
});

export default router;
