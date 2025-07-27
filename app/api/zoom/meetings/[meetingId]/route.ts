import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { zoomAPI, CreateMeetingRequest } from '@/lib/zoom'

export const runtime = 'nodejs'

interface RouteParams {
  params: Promise<{
    meetingId: string
  }>
}

// Get specific meeting
export async function GET(request: NextRequest, context: RouteParams) {
  try {
    const session = await auth()
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const params = await context.params
    const meeting = await zoomAPI.getMeeting(params.meetingId)
    return NextResponse.json(meeting)
  } catch (error: any) {
    console.error('Get meeting error:', error)
    return NextResponse.json(
      { error: 'Failed to get meeting', details: error.message },
      { status: 500 }
    )
  }
}

// Update meeting
export async function PATCH(request: NextRequest, context: RouteParams) {
  try {
    const session = await auth()
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const params = await context.params
    const body = await request.json() as Partial<CreateMeetingRequest>
    await zoomAPI.updateMeeting(params.meetingId, body)
    
    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Update meeting error:', error)
    return NextResponse.json(
      { error: 'Failed to update meeting', details: error.message },
      { status: 500 }
    )
  }
}

// Delete meeting
export async function DELETE(request: NextRequest, context: RouteParams) {
  try {
    const session = await auth()
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const params = await context.params
    await zoomAPI.deleteMeeting(params.meetingId)
    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Delete meeting error:', error)
    return NextResponse.json(
      { error: 'Failed to delete meeting', details: error.message },
      { status: 500 }
    )
  }
}
