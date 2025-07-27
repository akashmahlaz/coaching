import { NextRequest, NextResponse } from 'next/server'
import { zoomAPI } from '@/lib/zoom'

export const runtime = 'nodejs'

// Handle Zoom webhooks
export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const timestamp = request.headers.get('x-zm-request-timestamp')
    const signature = request.headers.get('x-zm-signature')

    if (!timestamp || !signature) {
      return NextResponse.json(
        { error: 'Missing required headers' },
        { status: 400 }
      )
    }

    // Verify webhook signature
    const isValid = zoomAPI.verifyWebhook(body, timestamp, signature)
    
    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      )
    }

    const event = JSON.parse(body)
    
    console.log('Zoom webhook received:', event.event, event.payload)

    // Handle different event types
    switch (event.event) {
      case 'meeting.started':
        console.log('Meeting started:', event.payload.object.id)
        // Add your logic here (e.g., update database, send notifications)
        break
        
      case 'meeting.ended':
        console.log('Meeting ended:', event.payload.object.id)
        // Add your logic here (e.g., update meeting status, generate reports)
        break
        
      case 'meeting.participant_joined':
        console.log('Participant joined:', event.payload.object.participant.user_name)
        // Add your logic here (e.g., log attendance)
        break
        
      case 'meeting.participant_left':
        console.log('Participant left:', event.payload.object.participant.user_name)
        // Add your logic here (e.g., update attendance records)
        break
        
      case 'recording.completed':
        console.log('Recording completed:', event.payload.object.id)
        // Add your logic here (e.g., process recording, send download links)
        break
        
      default:
        console.log('Unhandled event type:', event.event)
    }

    // Zoom expects a 200 status code to acknowledge receipt
    return NextResponse.json({ success: true })
    
  } catch (error: any) {
    console.error('Webhook processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process webhook', details: error.message },
      { status: 500 }
    )
  }
}

// Handle verification challenge for webhook endpoint setup
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const challenge = searchParams.get('challenge')
  
  if (challenge) {
    return NextResponse.json({ challenge })
  }
  
  return NextResponse.json({ message: 'Zoom webhook endpoint' })
}
