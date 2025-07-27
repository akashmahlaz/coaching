import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { auth } from "@/auth";
import { ObjectId } from "mongodb";

export const runtime = 'nodejs';

// GET /api/admin/users - Get all users with filters and pagination
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db("coaching");

    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role'); // STUDENT, COACH, ADMIN
    const status = searchParams.get('status'); // active, suspended
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const search = searchParams.get('search');

    // Build query
    let query: any = {};
    
    if (role && role !== 'all') {
      query.role = role;
    }
    
    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      db.collection("users")
        .find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .toArray(),
      db.collection("users").countDocuments(query)
    ]);

    // Enrich users with additional data
    const enrichedUsers = await Promise.all(
      users.map(async (user) => {
        let additionalData: any = {};

        if (user.role === 'STUDENT') {
          // Get enrollment count and payment history
          const [enrollments, payments] = await Promise.all([
            db.collection("enrollments").countDocuments({ studentId: user.id }),
            db.collection("payments").find({ studentId: user.id }).toArray()
          ]);

          additionalData = {
            totalEnrollments: enrollments,
            totalPayments: payments.length,
            totalAmountPaid: payments.reduce((sum: number, payment: any) => sum + payment.amount, 0)
          };
        } else if (user.role === 'COACH') {
          // Get courses and student count
          const [courses, enrollments] = await Promise.all([
            db.collection("courses").countDocuments({ teacherId: user.id }),
            db.collection("enrollments").find({ teacherId: user.id }).toArray()
          ]);

          const totalStudents = new Set(enrollments.map((e: any) => e.studentId)).size;

          additionalData = {
            totalCourses: courses,
            totalStudents,
            totalEarnings: enrollments.reduce((sum: number, enrollment: any) => sum + (enrollment.amount || 0), 0)
          };
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
          status: user.status || 'active',
          specialization: user.specialization || [],
          createdAt: user.createdAt,
          lastLoginAt: user.lastLoginAt,
          ...additionalData
        };
      })
    );

    return NextResponse.json({
      users: enrichedUsers,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

// POST /api/admin/users - Create new user (Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userData = await request.json();
    const client = await clientPromise;
    const db = client.db("coaching");

    // Check if user already exists
    const existingUser = await db.collection("users").findOne({
      email: userData.email
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 400 }
      );
    }

    const newUser = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: userData.name,
      email: userData.email,
      role: userData.role || 'STUDENT',
      specialization: userData.specialization || [],
      status: 'active',
      createdAt: new Date(),
      createdBy: session.user.id,
      updatedAt: new Date()
    };

    const result = await db.collection("users").insertOne(newUser);

    return NextResponse.json({
      message: 'User created successfully',
      userId: newUser.id
    });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await auth();
    
    // Only admins can update user roles
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { userId, role } = body;

    if (!userId || !role) {
      return NextResponse.json(
        { error: "userId and role are required" },
        { status: 400 }
      );
    }

    if (!["STUDENT", "COACH", "ADMIN"].includes(role)) {
      return NextResponse.json(
        { error: "Invalid role. Must be STUDENT, COACH, or ADMIN" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("coaching");
    
    // Update user role
    const result = await db.collection("users").updateOne(
      { _id: new ObjectId(userId) },
      { 
        $set: { 
          role: role,
          roleUpdatedAt: new Date(),
          roleUpdatedBy: session.user.id
        }
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    // Get updated user data
    const updatedUser = await db.collection("users").findOne(
      { _id: new ObjectId(userId) }
    );

    return NextResponse.json({
      success: true,
      message: `User role updated to ${role}`,
      user: {
        id: updatedUser?._id.toString(),
        email: updatedUser?.email,
        name: updatedUser?.name,
        role: updatedUser?.role,
        roleUpdatedAt: updatedUser?.roleUpdatedAt
      }
    });

  } catch (error) {
    console.error("Error updating user role:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
