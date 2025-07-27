import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import clientPromise from "@/lib/db";
import { ObjectId } from "mongodb";

// GET /api/courses - Fetch all published courses
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("coaching-upsc");
    
    const courses = await db.collection("courses")
      .find({ status: "published" })
      .sort({ createdAt: -1 })
      .toArray();
    
    return NextResponse.json(courses);
  } catch (error) {
    console.error("Error fetching courses:", error);
    return NextResponse.json(
      { error: "Failed to fetch courses" },
      { status: 500 }
    );
  }
}

// POST /api/courses - Create a new course (COACH only)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    // Check if user is authenticated and is a COACH
    if (!session || session.user?.role !== "COACH") {
      return NextResponse.json(
        { error: "Unauthorized. Only coaches can create courses." },
        { status: 401 }
      );
    }
    
    const body = await request.json();
    const { 
      title, 
      description, 
      category, 
      price, 
      duration, 
      level, 
      deliveryMode,
      totalClasses,
      syllabus,
      prerequisites,
      outcomes,
      materials,
      assessments,
      tags,
      status,
      image 
    } = body;
    
    // Validate required fields
    if (!title || !description || !category || !duration || !level || !deliveryMode || !totalClasses) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    
    const client = await clientPromise;
    const db = client.db("coaching-upsc");
    
    const courseData = {
      title,
      description,
      category,
      price: parseFloat(price) || 0,
      duration,
      level,
      deliveryMode,
      totalClasses: parseInt(totalClasses) || 0,
      syllabus: syllabus || "",
      prerequisites: prerequisites || "",
      outcomes: outcomes || "",
      materials: materials || "",
      assessments: assessments || "",
      tags: tags || [],
      image: image || null,
      teacherId: session.user.id,
      teacherName: session.user.name,
      teacherEmail: session.user.email,
      enrolledStudents: [],
      enrolledCount: 0,
      status: status || "draft", // Use provided status or default to draft
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const result = await db.collection("courses").insertOne(courseData);
    
    const createdCourse = {
      id: result.insertedId.toString(),
      ...courseData
    };
    
    return NextResponse.json(createdCourse, { status: 201 });
  } catch (error) {
    console.error("Error creating course:", error);
    return NextResponse.json(
      { error: "Failed to create course" },
      { status: 500 }
    );
  }
}
