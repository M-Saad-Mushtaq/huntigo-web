import { NextResponse } from 'next/server'
import { createClient } from '../../../lib/supabase/server.js'
import { handleApiError, ApiError } from '../../../lib/api/error.js'

const validStatuses = ['active', 'pending', 'suspended'] as const
type MerchantStatus = typeof validStatuses[number]

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      throw new ApiError('Merchant ID is required', 400)
    }

    const supabase = createClient()
    const { status } = await request.json()

    // Validate status
    if (!status || !validStatuses.includes(status as MerchantStatus)) {
      throw new ApiError(
        `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        400
      )
    }

    // Check if merchant exists
    const { data: existingMerchant } = await supabase
      .from('merchants')
      .select('id, status')
      .eq('id', params.id)
      .single()

    if (!existingMerchant) {
      throw new ApiError('Merchant not found', 404)
    }

    // Don't update if status is the same
    if (existingMerchant.status === status) {
      return NextResponse.json({ 
        message: 'Status unchanged',
        status: existingMerchant.status 
      })
    }

    // Additional business logic based on status change
    if (status === 'suspended') {
      // Check if merchant has active campaigns that need to be paused
      const { data: activeCampaigns } = await supabase
        .from('campaigns')
        .select('id')
        .eq('merchant_id', params.id)
        .eq('status', 'active')

      if (activeCampaigns && activeCampaigns.length > 0) {
        // Optionally: Auto-pause active campaigns
        await supabase
          .from('campaigns')
          .update({ status: 'paused' })
          .eq('merchant_id', params.id)
          .eq('status', 'active')
      }
    }

    // Update the merchant status
    const { data, error } = await supabase
      .from('merchants')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Supabase error:', error)
      throw new ApiError('Failed to update merchant status', 500)
    }

    // Log the status change (you might want to store this in an audit log)
    await supabase
      .from('merchant_status_history')
      .insert([{
        merchant_id: params.id,
        previous_status: existingMerchant.status,
        new_status: status,
        changed_at: new Date().toISOString()
      }])

    return NextResponse.json({
      ...data,
      previous_status: existingMerchant.status,
      message: `Merchant status updated to ${status}`
    })

  } catch (error) {
    return handleApiError(error)
  }
}
