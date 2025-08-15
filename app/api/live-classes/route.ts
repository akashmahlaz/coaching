import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for live meeting links
// In production, use a database
const liveClasses = new Map<string, {
  id: string;
  teacherId: string;
  teacherName: string;
  courseId?: string;
  courseTitle?: string;
  title: string;
  meetingLink: string;
  platform: string; // 'zoom', 'google-meet', 'teams', 'other'
  publishedAt: string;
  isActive: boolean;
  expectedDuration?: number; // minutes
  description?: string;
}>();

export async function POST(request: NextRequest) {
  try {
    const {
      teacherId,
      teacherName,
      courseId,
      courseTitle,
      title,
      meetingLink,
      platform = 'other',
      expectedDuration = 60,
      description
    } = await request.json();

    // Validation
    if (!teacherId || !teacherName || !title || !meetingLink) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate meeting link format
    if (!isValidMeetingLink(meetingLink)) {
      return NextResponse.json(
        { error: 'Invalid meeting link format' },
        { status: 400 }
      );
    }

    const classId = `live-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const liveClass = {
      id: classId,
      teacherId,
      teacherName,
      courseId,
      courseTitle,
      title,
      meetingLink,
      platform: detectPlatform(meetingLink) || platform,
      publishedAt: new Date().toISOString(),
      isActive: true,
      expectedDuration,
      description
    };

    liveClasses.set(classId, liveClass);

    // Auto-remove after expected duration + 30 minutes
    setTimeout(() => {
      liveClasses.delete(classId);
    }, (expectedDuration + 30) * 60 * 1000);

    return NextResponse.json({
      success: true,
      liveClass,
      message: 'Live class published successfully'
    });

  } catch (error) {
    console.error('Error publishing live class:', error);
    return NextResponse.json(
      { error: 'Failed to publish live class' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const teacherId = url.searchParams.get('teacherId');
    const studentId = url.searchParams.get('studentId');
    const courseId = url.searchParams.get('courseId');

    let filteredClasses = Array.from(liveClasses.values()).filter(cls => cls.isActive);

    // Filter by teacher
    if (teacherId) {
      filteredClasses = filteredClasses.filter(cls => cls.teacherId === teacherId);
    }

    // Filter by course (for students)
    if (courseId) {
      filteredClasses = filteredClasses.filter(cls => 
        cls.courseId === courseId || !cls.courseId // Show general classes too
      );
    }

    // Sort by most recent
    filteredClasses.sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

    return NextResponse.json({
      success: true,
      liveClasses: filteredClasses,
      count: filteredClasses.length
    });

  } catch (error) {
    console.error('Error fetching live classes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch live classes' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { classId, teacherId } = await request.json();

    if (!classId || !teacherId) {
      return NextResponse.json(
        { error: 'Class ID and Teacher ID required' },
        { status: 400 }
      );
    }

    const liveClass = liveClasses.get(classId);
    
    if (!liveClass) {
      return NextResponse.json(
        { error: 'Live class not found' },
        { status: 404 }
      );
    }

    // Check if teacher owns this class
    if (liveClass.teacherId !== teacherId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    // Mark as inactive instead of deleting immediately
    liveClass.isActive = false;
    liveClasses.set(classId, liveClass);

    return NextResponse.json({
      success: true,
      message: 'Live class ended successfully'
    });

  } catch (error) {
    console.error('Error ending live class:', error);
    return NextResponse.json(
      { error: 'Failed to end live class' },
      { status: 500 }
    );
  }
}

// Helper functions
function isValidMeetingLink(link: string): boolean {
  try {
    const url = new URL(link);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function detectPlatform(link: string): string | null {
  const url = link.toLowerCase();
  
  if (url.includes('zoom.us') || url.includes('zoom.com')) {
    return 'zoom';
  } else if (url.includes('meet.google.com')) {
    return 'google-meet';
  } else if (url.includes('teams.microsoft.com') || url.includes('teams.live.com')) {
    return 'teams';
  } else if (url.includes('jitsi') || url.includes('meet.jit.si')) {
    return 'jitsi';
  } else if (url.includes('webex.com')) {
    return 'webex';
  } else if (url.includes('gotomeeting.com')) {
    return 'gotomeeting';
  }
  
  return null;
}
