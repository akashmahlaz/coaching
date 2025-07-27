import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import clientPromise from '@/lib/db';
import { ObjectId } from 'mongodb';

export const runtime = 'nodejs';

// GET /api/admin/courses - Get all courses with admin details
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db("coaching");

    // Get all courses with enriched data
    const courses = await db.collection("courses")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    // Enrich with enrollment, payment, and review data
    const enrichedCourses = await Promise.all(
      courses.map(async (course) => {
        // Get enrollment count
        const enrollmentCount = await db.collection("enrollments")
          .countDocuments({ courseId: course._id.toString() });

        // Get total revenue
        const payments = await db.collection("payments")
          .find({ courseId: course._id.toString() })
          .toArray();
        
        const totalRevenue = payments.reduce((sum, payment) => sum + (payment.amount || 0), 0);

        // Get reviews and ratings
        const reviews = await db.collection("reviews")
          .find({ courseId: course._id.toString() })
          .toArray();

        const averageRating = reviews.length > 0 
          ? reviews.reduce((sum, review) => sum + (review.rating || 0), 0) / reviews.length 
          : 0;

        // Get teacher info
        const teacher = await db.collection("users").findOne({
          _id: new ObjectId(course.teacherId)
        });

        return {
          ...course,
          _id: course._id.toString(),
          enrollmentCount,
          totalRevenue,
          averageRating: Math.round(averageRating * 10) / 10,
          reviewsCount: reviews.length,
          teacherName: teacher?.name || 'Unknown Teacher',
          teacherImage: teacher?.image || null,
          completionRate: enrollmentCount > 0 ? Math.round((reviews.length / enrollmentCount) * 100) : 0,
          isActive: course.status === 'PUBLISHED'
        };
      })
    );

    return NextResponse.json(enrichedCourses);
  } catch (error) {
    console.error("Error fetching admin courses:", error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}
