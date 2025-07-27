import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import clientPromise from '@/lib/db';

export const runtime = 'nodejs';

// GET /api/students/[studentId]/meetings - Get meetings from enrolled courses
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ studentId: string }> }
) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { studentId } = await params;
    
    // Students can only access their own meetings
    if (session.user.role === 'STUDENT' && session.user.id !== studentId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Admins and coaches can access any student's meetings
    if (!['ADMIN', 'COACH', 'STUDENT'].includes(session.user.role || '')) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const client = await clientPromise;
    const db = client.db("coaching-upsc");

    // Get student's enrolled courses
    const enrollments = await db.collection("enrollments")
      .find({ 
        studentId: studentId,
        status: 'active' 
      })
      .toArray();

    if (enrollments.length === 0) {
      return NextResponse.json([]);
    }

    const courseIds = enrollments.map(e => e.courseId);

    // Get meetings for enrolled courses
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'all'; // 'upcoming', 'live', 'past', 'all'
    
    let query: any = {
      courseId: { $in: courseIds }
    };

    // Filter by meeting type
    const now = new Date();
    if (type === 'upcoming') {
      query.scheduledAt = { $gt: now };
      query.status = { $in: ['scheduled'] };
    } else if (type === 'live') {
      query.status = 'live';
    } else if (type === 'past') {
      query.scheduledAt = { $lt: now };
      query.status = { $in: ['completed', 'ended'] };
    }

    const meetings = await db.collection("course_meetings")
      .find(query)
      .sort({ scheduledAt: 1 })
      .toArray();

    // Enrich meetings with course information
    const courseDetails = await db.collection("courses")
      .find({ _id: { $in: courseIds.map(id => new (require('mongodb')).ObjectId(id)) } })
      .toArray();

    const enrichedMeetings = meetings.map(meeting => {
      const course = courseDetails.find(c => c._id.toString() === meeting.courseId);
      return {
        ...meeting,
        id: meeting._id.toString(),
        course: course ? {
          id: course._id.toString(),
          title: course.title,
          image: course.image
        } : null
      };
    });

    return NextResponse.json(enrichedMeetings);
  } catch (error) {
    console.error("Error fetching student meetings:", error);
    return NextResponse.json(
      { error: "Failed to fetch meetings" },
      { status: 500 }
    );
  }
}
