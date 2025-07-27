import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import clientPromise from '@/lib/db';

export const runtime = 'nodejs';

// GET /api/testimonials - Get all testimonials for public display
export async function GET(request: NextRequest) {
  try {
    const client = await clientPromise;
    const db = client.db("coaching");

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'published';
    const limit = parseInt(searchParams.get('limit') || '10');

    // Build query
    let query: any = { status };

    const testimonials = await db.collection("testimonials")
      .find(query)
      .sort({ featured: -1, createdAt: -1 })
      .limit(limit)
      .toArray();

    // Enrich with user details
    const enrichedTestimonials = await Promise.all(
      testimonials.map(async (testimonial) => {
        const user = await db.collection("users").findOne({
          id: testimonial.userId
        });

        return {
          id: testimonial._id.toString(),
          content: testimonial.content,
          rating: testimonial.rating,
          featured: testimonial.featured,
          status: testimonial.status,
          createdAt: testimonial.createdAt,
          user: {
            id: user?.id,
            name: user?.name || 'Anonymous',
            image: user?.image,
            designation: testimonial.userDesignation || 'UPSC Aspirant'
          },
          achievement: testimonial.achievement,
          rank: testimonial.rank,
          year: testimonial.year
        };
      })
    );

    return NextResponse.json(enrichedTestimonials);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return NextResponse.json(
      { error: "Failed to fetch testimonials" },
      { status: 500 }
    );
  }
}

// POST /api/testimonials - Create new testimonial (Admin only) or submit for review (Users)
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const testimonialData = await request.json();
    const client = await clientPromise;
    const db = client.db("coaching");

    const testimonial = {
      userId: testimonialData.userId || session.user.id,
      content: testimonialData.content,
      rating: testimonialData.rating || 5,
      achievement: testimonialData.achievement,
      rank: testimonialData.rank,
      year: testimonialData.year,
      userDesignation: testimonialData.userDesignation,
      featured: session.user.role === 'ADMIN' ? testimonialData.featured || false : false,
      status: session.user.role === 'ADMIN' ? 'published' : 'pending',
      createdAt: new Date(),
      createdBy: session.user.id,
      updatedAt: new Date()
    };

    const result = await db.collection("testimonials").insertOne(testimonial);

    return NextResponse.json({
      message: session.user.role === 'ADMIN' 
        ? 'Testimonial created successfully' 
        : 'Testimonial submitted for review',
      testimonialId: result.insertedId.toString()
    });
  } catch (error) {
    console.error("Error creating testimonial:", error);
    return NextResponse.json(
      { error: "Failed to create testimonial" },
      { status: 500 }
    );
  }
}
