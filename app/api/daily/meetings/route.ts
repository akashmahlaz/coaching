import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { topic, agenda, duration = 60, isInstant = false } = await request.json();

    // For now, we'll create a simple room ID based on timestamp
    // In production, you'd use Daily.co API to create actual rooms
    const roomId = `room-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const roomUrl = `https://your-daily-domain.daily.co/${roomId}`;

    // Mock Daily.co room creation response
    // In production, you would make an API call to Daily.co:
    /*
    const dailyResponse = await fetch('https://api.daily.co/v1/rooms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DAILY_API_KEY}`
      },
      body: JSON.stringify({
        name: roomId,
        privacy: 'public',
        properties: {
          start_video_off: false,
          start_audio_off: false,
          enable_screenshare: true,
          enable_chat: true,
          max_participants: 50,
          enable_knocking: false,
          enable_prejoin_ui: false
        }
      })
    });
    */

    const meetingData = {
      id: roomId,
      meetingId: roomId,
      topic: topic || 'Daily.co Meeting',
      agenda: agenda || '',
      duration,
      isInstant,
      status: 'scheduled',
      createdAt: new Date().toISOString(),
      daily: {
        roomId,
        roomUrl,
        // In production, these would come from Daily.co API response
        domain: 'your-daily-domain.daily.co',
        embedUrl: roomUrl
      }
    };

    return NextResponse.json(meetingData);

  } catch (error) {
    console.error('Error creating Daily.co meeting:', error);
    return NextResponse.json(
      { error: 'Failed to create meeting' },
      { status: 500 }
    );
  }
}

// GET endpoint for retrieving meeting info
export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const meetingId = url.searchParams.get('id');

    if (!meetingId) {
      return NextResponse.json(
        { error: 'Meeting ID is required' },
        { status: 400 }
      );
    }

    // Mock meeting data - in production, fetch from database
    const meetingData = {
      id: meetingId,
      meetingId,
      topic: 'Daily.co Meeting',
      status: 'active',
      daily: {
        roomId: meetingId,
        roomUrl: `https://your-daily-domain.daily.co/${meetingId}`,
        domain: 'your-daily-domain.daily.co',
        embedUrl: `https://your-daily-domain.daily.co/${meetingId}`
      }
    };

    return NextResponse.json(meetingData);

  } catch (error) {
    console.error('Error fetching Daily.co meeting:', error);
    return NextResponse.json(
      { error: 'Failed to fetch meeting' },
      { status: 500 }
    );
  }
}
