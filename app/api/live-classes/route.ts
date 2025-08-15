import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { sendLiveClassNotification } from '@/lib/email';

// Helper to send email notifications to enrolled students
async function sendEmailNotificationsToStudents(classDetails: {
  courseId: string;
  courseTitle: string;
  teacherName: string;
  classTitle: string;
  meetingLink: string;
  startTime: Date;
}) {
  try {
    const db = await getDatabase();
    
    // Find all enrolled students for this course
    const enrollments = await db.collection('enrollments').find({
      courseId: classDetails.courseId,
      status: 'active'
    }).toArray();

    if (enrollments.length === 0) {
      console.log('No enrolled students found for course:', classDetails.courseId);
      return;
    }

    // Get student details
    const studentIds = enrollments.map((enrollment: any) => enrollment.studentId);
    const students = await db.collection('users').find({
      _id: { $in: studentIds },
      role: 'student'
    }).toArray();

    console.log(`Sending live class notifications to ${students.length} students`);

    // Send email to each student
    const emailPromises = students.map((student: any) => 
      sendLiveClassNotification({
        studentEmail: student.email,
        studentName: student.name,
        courseTitle: classDetails.courseTitle,
        teacherName: classDetails.teacherName,
        classTitle: classDetails.classTitle,
        meetingLink: classDetails.meetingLink,
        startTime: classDetails.startTime
      })
    );

    await Promise.allSettled(emailPromises);
    console.log('Live class email notifications sent successfully');
    
  } catch (error) {
    console.error('Error sending email notifications:', error);
    throw error;
  }
}

// Database collections and interfaces
const LIVE_CLASSES_COLLECTION = 'liveClasses';

interface LiveClassDocument {
  _id?: any;
  id: string;
  teacherId: string;
  teacherName: string;
  courseId?: string;
  courseTitle?: string;
  title: string;
  meetingLink: string;
  platform: string;
  publishedAt: Date;
  isActive: boolean;
  expectedDuration?: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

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
        { error: 'Missing required fields: teacherId, teacherName, title, meetingLink' },
        { status: 400 }
      );
    }

    if (!courseId) {
      return NextResponse.json(
        { error: 'Course selection is required for live classes' },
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
    const now = new Date();
    
    const liveClassDoc: LiveClassDocument = {
      id: classId,
      teacherId,
      teacherName,
      courseId,
      courseTitle,
      title,
      meetingLink,
      platform: detectPlatform(meetingLink) || platform,
      publishedAt: now,
      isActive: true,
      expectedDuration,
      description,
      createdAt: now,
      updatedAt: now
    };

    // Save to database
    const db = await getDatabase();
    const result = await db.collection(LIVE_CLASSES_COLLECTION).insertOne(liveClassDoc);
    
    if (!result.insertedId) {
      return NextResponse.json(
        { error: 'Failed to save live class to database' },
        { status: 500 }
      );
    }

    // Send email notifications to enrolled students
    try {
      await sendEmailNotificationsToStudents({
        courseId,
        courseTitle,
        teacherName,
        classTitle: title,
        meetingLink,
        startTime: now
      });
    } catch (emailError) {
      console.error('Failed to send email notifications:', emailError);
      // Don't fail the live class creation if emails fail
    }

    // Return the created live class (format for frontend compatibility)
    const responseClass = {
      id: classId,
      teacherId,
      teacherName,
      courseId,
      courseTitle,
      title,
      meetingLink,
      platform: liveClassDoc.platform,
      publishedAt: now.toISOString(),
      isActive: true,
      expectedDuration,
      description
    };

    return NextResponse.json({
      success: true,
      liveClass: responseClass,
      message: 'Live class published successfully and email notifications sent to enrolled students'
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

    const db = await getDatabase();
    
    // Build query for active live classes
    let query: any = { isActive: true };
    
    // Filter by teacher
    if (teacherId) {
      query.teacherId = teacherId;
    }

    // Filter by course (for students)
    if (courseId) {
      query.$or = [
        { courseId: courseId },
        { courseId: { $exists: false } }, // Show general classes too
        { courseId: null }
      ];
    }

    // If studentId is provided, get their enrolled courses
    if (studentId && !courseId) {
      const enrollments = await db.collection('enrollments').find({
        studentId: studentId,
        status: 'active'
      }).toArray();
      
      const enrolledCourseIds = enrollments.map((e: any) => e.courseId);
      
      if (enrolledCourseIds.length > 0) {
        query.$or = [
          { courseId: { $in: enrolledCourseIds } },
          { courseId: { $exists: false } }, // Show general classes too
          { courseId: null }
        ];
      }
    }

    // Fetch from database and sort by most recent
    const liveClasses = await db.collection(LIVE_CLASSES_COLLECTION)
      .find(query)
      .sort({ publishedAt: -1 })
      .toArray();

    // Format for frontend compatibility
    const filteredClasses = liveClasses.map((doc: any) => ({
      id: doc.id,
      teacherId: doc.teacherId,
      teacherName: doc.teacherName,
      courseId: doc.courseId,
      courseTitle: doc.courseTitle,
      title: doc.title,
      meetingLink: doc.meetingLink,
      platform: doc.platform,
      publishedAt: doc.publishedAt.toISOString(),
      isActive: doc.isActive,
      expectedDuration: doc.expectedDuration,
      description: doc.description
    }));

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

    const db = await getDatabase();
    
    // Find the live class
    const liveClass = await db.collection(LIVE_CLASSES_COLLECTION).findOne({
      id: classId,
      isActive: true
    });
    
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
    await db.collection(LIVE_CLASSES_COLLECTION).updateOne(
      { id: classId },
      { 
        $set: { 
          isActive: false,
          updatedAt: new Date()
        }
      }
    );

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
