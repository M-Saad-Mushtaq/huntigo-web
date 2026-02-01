import { Router } from 'express';
import { createClient } from '../lib/supabase/server.js';
import { ApiError } from '../middleware/errorHandler.js';
import { treasureSchema } from '../lib/validations/treasure.js';

const router = Router();

// Get all treasures
router.get('/', async (req, res, next) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      status, 
      rarity, 
      campaign_id, 
      merchant_id,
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
      .from('treasures')
      .select('*, campaign:campaigns(id, name), merchant:merchants(id, name)', { count: 'exact' })
      .order('created_at', { ascending: false });

    // Apply filters
    if (status) {
      query = query.eq('status', status);
    }
    if (rarity) {
      query = query.eq('rarity', rarity);
    }
    if (campaign_id) {
      query = query.eq('campaign_id', campaign_id);
    }
    if (merchant_id) {
      query = query.eq('merchant_id', merchant_id);
    }
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const from = (pageNum - 1) * limitNum;
    const to = from + limitNum - 1;
    
    const { data, error, count } = await query.range(from, to);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to fetch treasures', 500);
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

// Create a new treasure
router.post('/', async (req, res, next) => {
  try {
    const validation = treasureSchema.safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('treasures')
      .insert([{
        ...validation.data,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select('*, campaign:campaigns(id, name), merchant:merchants(id, name)')
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to create treasure', 500);
    }

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
});

// Get a single treasure
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Treasure ID is required', 400);
    }

    const supabase = createClient();
    const { data, error } = await supabase
      .from('treasures')
      .select('*, campaign:campaigns(*), merchant:merchants(*)')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        throw new ApiError('Treasure not found', 404);
      }
      throw error;
    }

    if (!data) {
      throw new ApiError('Treasure not found', 404);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Update a treasure
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Treasure ID is required', 400);
    }

    const validation = treasureSchema.partial().safeParse(req.body);
    if (!validation.success) {
      throw new ApiError(validation.error.errors[0]?.message || 'Invalid input', 400);
    }

    const supabase = createClient();
    
    // Check if treasure exists
    const { data: existingTreasure } = await supabase
      .from('treasures')
      .select('id')
      .eq('id', id)
      .single();

    if (!existingTreasure) {
      throw new ApiError('Treasure not found', 404);
    }

    // Update the treasure
    const { data, error } = await supabase
      .from('treasures')
      .update({
        ...validation.data,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select('*, campaign:campaigns(id, name), merchant:merchants(id, name)')
      .single();

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to update treasure', 500);
    }

    res.json(data);
  } catch (error) {
    next(error);
  }
});

// Delete a treasure
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) {
      throw new ApiError('Treasure ID is required', 400);
    }

    const supabase = createClient();

    // Check if treasure exists
    const { data: existingTreasure } = await supabase
      .from('treasures')
      .select('id, status')
      .eq('id', id)
      .single();

    if (!existingTreasure) {
      throw new ApiError('Treasure not found', 404);
    }

    // Check if treasure is already claimed
    if (existingTreasure.status === 'claimed') {
      throw new ApiError(
        'Cannot delete a treasure that has already been claimed',
        400
      );
    }

    // Delete the treasure
    const { error } = await supabase
      .from('treasures')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Supabase error:', error);
      throw new ApiError('Failed to delete treasure', 500);
    }

    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
