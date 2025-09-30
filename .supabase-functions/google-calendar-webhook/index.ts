import "jsr:@supabase/functions-js/edge-runtime.d.ts";

Deno.serve(async (req: Request) => {
  try {
    // Validate webhook token
    const webhookToken = Deno.env.get('GOOGLE_WEBHOOK_TOKEN')
    const authHeader = req.headers.get('authorization')
    
    if (!authHeader || authHeader !== `Bearer ${webhookToken}`) {
      return new Response('Unauthorized', { status: 401 })
    }

    // Handle Google Calendar webhook notification
    const channelId = req.headers.get('x-goog-channel-id')
    const resourceId = req.headers.get('x-goog-resource-id')
    const resourceState = req.headers.get('x-goog-resource-state')
    
    console.log('Google Calendar webhook received:', {
      channelId,
      resourceId,
      resourceState,
    })

    // For now, just acknowledge the webhook
    // In a full implementation, you would:
    // 1. Look up the calendar associated with this channel
    // 2. Fetch updated events from Google Calendar API
    // 3. Sync changes to your database
    
    return new Response(
      JSON.stringify({ 
        message: 'Webhook received successfully',
        channelId,
        resourceId,
        resourceState
      }),
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  } catch (error) {
    console.error('Error processing Google Calendar webhook:', error)
    
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error',
        message: error.message 
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  }
})