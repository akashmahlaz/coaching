import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { zoomAPI, CreateMeetingRequest } from '@/lib/zoom'
import { getDatabase } from '@/lib/db'
import { ObjectId } from 'mongodb'

export const runtime = 'nodejs'

// Get meetings
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') as 'scheduled' | 'live' | 'upcoming' || 'scheduled'
    const courseId = searchParams.get('courseId')
    const studentId = searchParams.get('studentId')

    // If requesting meetings for a specific course or student
    if (courseId || studentId) {
      const db = await getDatabase()
      
      let query: any = {}
      
      if (courseId) {
        query.courseId = courseId
        // Ensure teacher owns the course or student is enrolled
        if (session.user.role === 'COACH') {
          const course = await db.collection("courses").findOne({
            _id: new ObjectId(courseId),
            teacherId: session.user.id
          })
          if (!course) {
            return NextResponse.json({ error: 'Unauthorized access to course meetings' }, { status: 403 })
          }
        } else if (session.user.role === 'STUDENT') {
          const enrollment = await db.collection("enrollments").findOne({
            courseId: courseId,
            studentId: session.user.id,
            status: 'active'
          })
          if (!enrollment) {
            return NextResponse.json({ error: 'Not enrolled in this course' }, { status: 403 })
          }
        }
      }
      
      if (studentId && session.user.role === 'STUDENT' && studentId !== session.user.id) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
      }
      
      // Get meetings from database
      const courseMeetings = await db.collection("course_meetings")
        .find(query)
        .sort({ scheduledAt: 1 })
        .toArray()
      
      return NextResponse.json(courseMeetings)
    }

    // Get all meetings from Zoom API (original functionality)
    try {
      const meetings = await zoomAPI.listMeetings('me', type)
      
      // Process and enrich the meetings data
      if (meetings && meetings.meetings) {
        const processedMeetings = meetings.meetings.map(meeting => {
          const now = new Date();
          const startTime = new Date(meeting.start_time);
          const endTime = new Date(startTime.getTime() + (meeting.duration * 60 * 1000));
          
          // Determine meeting status based on timing and current status
          let status = meeting.status;
          if (status === 'started' || status === 'live') {
            status = 'started'; // Live meeting
          } else if (status === 'waiting') {
            status = 'waiting'; // Waiting room active
          } else if (startTime <= now && endTime > now) {
            status = 'started'; // Should be live based on timing
          } else if (startTime > now) {
            status = 'waiting'; // Future meeting
          } else {
            status = 'ended'; // Past meeting
          }
          
          return {
            ...meeting,
            status,
            isLive: status === 'started',
            isUpcoming: startTime > now,
            isPast: endTime < now
          };
        });
        
        return NextResponse.json({
          ...meetings,
          meetings: processedMeetings
        });
      }
      
      return NextResponse.json(meetings || { meetings: [] })
    } catch (zoomError: any) {
      console.error('Zoom API error:', zoomError);
      // Return empty meetings array if Zoom API fails
      return NextResponse.json({ 
        meetings: [],
        error: 'Failed to fetch meetings from Zoom',
        page_count: 0,
        page_number: 1,
        page_size: 30,
        total_records: 0
      })
    }
  } catch (error: any) {
    console.error('Zoom meetings error:', error)
    return NextResponse.json(
      { error: 'Failed to get meetings', details: error.message },
      { status: 500 }
    )
  }
}

// Create meeting
export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user || session.user.role !== 'COACH') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json() as CreateMeetingRequest & { 
      courseId?: string 
      isInstant?: boolean 
    }
    
    // Validate required fields
    if (!body.topic) {
      return NextResponse.json(
        { error: 'Meeting topic is required' },
        { status: 400 }
      )
    }

    // Create meeting via Zoom API
    const meeting = await zoomAPI.createMeeting('me', body)
    
    // If courseId is provided, save to database for course-specific tracking
    if (body.courseId) {
    const db = await getDatabase()
      // Verify teacher owns the course
      const course = await db.collection("courses").findOne({
        _id: new ObjectId(body.courseId),
        teacherId: session.user.id
      })
      
      if (!course) {
        return NextResponse.json({ error: 'Course not found or unauthorized' }, { status: 404 })
      }
      
      // Save meeting to database
      const courseMeeting = {
        meetingId: meeting.id.toString(),
        courseId: body.courseId,
        courseTitle: course.title,
        teacherId: session.user.id,
        teacherName: session.user.name || 'Unknown Teacher',
        topic: body.topic,
        description: body.agenda || '',
        scheduledAt: body.start_time ? new Date(body.start_time) : new Date(),
        duration: body.duration || 60,
        isInstant: body.isInstant || false,
        zoomData: {
          join_url: meeting.join_url,
          start_url: meeting.start_url,
          password: meeting.password,
          meeting_id: meeting.id
        },
        status: body.isInstant ? 'live' : 'scheduled',
        createdAt: new Date(),
        updatedAt: new Date()
      }
      
      await db.collection("course_meetings").insertOne(courseMeeting)
    }
    
    return NextResponse.json(meeting)
  } catch (error: any) {
    console.error('Create meeting error:', error)
    return NextResponse.json(
      { error: 'Failed to create meeting', details: error.message },
      { status: 500 }
    )
  }
}
