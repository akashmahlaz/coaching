import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import clientPromise from '@/lib/db';
import { ObjectId } from 'mongodb';

export const runtime = 'nodejs';

// PATCH /api/admin/courses/[id] - Update course status or other admin fields
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { status, isActive, featured } = body;

    const client = await clientPromise;
    const db = client.db("coaching-upsc");

    const updateData: any = {
      updatedAt: new Date()
    };

    if (status) updateData.status = status;
    if (typeof isActive === 'boolean') updateData.isActive = isActive;
    if (typeof featured === 'boolean') updateData.featured = featured;

    const result = await db.collection("courses").updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Log admin activity
    const course = await db.collection("courses").findOne({ _id: new ObjectId(id) });
    
    if (course && status) {
      await db.collection("admin_activities").insertOne({
        type: 'course_status_changed',
        message: `Course "${course.title}" status changed to ${status}`,
        courseId: id,
        courseName: course.title,
        oldStatus: course.status,
        newStatus: status,
        adminId: session.user.id,
        adminName: session.user.name,
        timestamp: new Date().toISOString(),
        createdAt: new Date()
      });
    }

    return NextResponse.json({ 
      message: 'Course updated successfully',
      updated: result.modifiedCount > 0 
    });
  } catch (error) {
    console.error("Error updating course:", error);
    return NextResponse.json(
      { error: "Failed to update course" },
      { status: 500 }
    );
  }
}

// DELETE /api/admin/courses/[id] - Delete course (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const client = await clientPromise;
    const db = client.db("coaching-upsc");

    // Get course details before deletion
    const course = await db.collection("courses").findOne({ _id: new ObjectId(id) });
    
    if (!course) {
      return NextResponse.json({ error: 'Course not found' }, { status: 404 });
    }

    // Check if course has enrollments
    const enrollmentCount = await db.collection("enrollments")
      .countDocuments({ courseId: id });

    if (enrollmentCount > 0) {
      return NextResponse.json({ 
        error: 'Cannot delete course with active enrollments. Archive it instead.' 
      }, { status: 400 });
    }

    // Delete course and related data
    await Promise.all([
      db.collection("courses").deleteOne({ _id: new ObjectId(id) }),
      db.collection("reviews").deleteMany({ courseId: id }),
      db.collection("course_meetings").deleteMany({ courseId: id })
    ]);

    // Log admin activity
    await db.collection("admin_activities").insertOne({
      type: 'course_deleted',
      message: `Course "${course.title}" deleted by admin`,
      courseId: id,
      courseName: course.title,
      adminId: session.user.id,
      adminName: session.user.name,
      timestamp: new Date().toISOString(),
      createdAt: new Date()
    });

    return NextResponse.json({ 
      message: 'Course deleted successfully',
      deleted: true 
    });
  } catch (error) {
    console.error("Error deleting course:", error);
    return NextResponse.json(
      { error: "Failed to delete course" },
      { status: 500 }
    );
  }
}
