import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/db";
import { auth } from "@/auth";
import { ObjectId } from "mongodb";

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

// Get all users (for admin)
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    
    // Only admins can view all users
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    const client = await clientPromise;
    const db = client.db("coaching");
    
    const users = await db.collection("users").find({}).sort({ createdAt: -1 }).toArray();

    return NextResponse.json({
      success: true,
      users: users.map(user => ({
        id: user._id.toString(),
        email: user.email,
        name: user.name,
        role: user.role || "STUDENT",
        image: user.image,
        createdAt: user.createdAt,
        roleUpdatedAt: user.roleUpdatedAt,
        lastLogin: user.lastLogin
      }))
    });

  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
