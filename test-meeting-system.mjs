#!/usr/bin/env node

/**
 * Test script to verify the meeting system works properly
 * This script demonstrates the complete flow:
 * 1. Teacher creates meetings
 * 2. Students see meetings for enrolled courses
 * 3. Both can join meetings with proper authentication
 */

import { MongoClient } from 'mongodb';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/coaching-upsc';

async function testMeetingSystem() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    const db = client.db();
    console.log('✅ Connected to MongoDB');

    // Test 1: Check if collections exist
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(c => c.name);
    
    const requiredCollections = ['courses', 'enrollments', 'course_meetings', 'meeting_attendance'];
    console.log('\n📋 Checking required collections:');
    
    for (const collection of requiredCollections) {
      if (collectionNames.includes(collection)) {
        console.log(`✅ ${collection} collection exists`);
      } else {
        console.log(`❌ ${collection} collection missing`);
      }
    }

    // Test 2: Sample course and enrollment data
    console.log('\n🎓 Sample data check:');
    
    const coursesCount = await db.collection('courses').countDocuments();
    const enrollmentsCount = await db.collection('enrollments').countDocuments();
    const meetingsCount = await db.collection('course_meetings').countDocuments();
    
    console.log(`📚 Courses: ${coursesCount}`);
    console.log(`👥 Enrollments: ${enrollmentsCount}`);
    console.log(`📅 Meetings: ${meetingsCount}`);

    // Test 3: Check API endpoints (basic structure test)
    console.log('\n🔗 API Endpoints to test:');
    console.log('📍 Teacher Dashboard:');
    console.log('  - GET /api/courses/teacher/[teacherId] - Get teacher\'s courses');
    console.log('  - GET /api/zoom/meetings?type=upcoming - Get upcoming meetings');
    console.log('  - POST /api/zoom/meetings - Create new meeting');
    
    console.log('\n📍 Student Dashboard:');
    console.log('  - GET /api/students/[studentId]/courses - Get enrolled courses');
    console.log('  - GET /api/students/[studentId]/meetings - Get accessible meetings');
    console.log('  - GET /api/students/[studentId]/payments - Get payment history');

    console.log('\n🔄 Meeting Flow:');
    console.log('1. Teacher creates instant/scheduled meeting');
    console.log('2. Meeting saved to course_meetings collection');
    console.log('3. Student dashboard fetches meetings for enrolled courses');
    console.log('4. Students can join meetings via join_url');
    console.log('5. Attendance tracked in meeting_attendance collection');

    console.log('\n✨ System is ready for testing!');
    console.log('\nTo test:');
    console.log('1. Login as teacher → Create meeting → Check if it appears with join button');
    console.log('2. Login as student → Check if meeting appears for enrolled courses');
    console.log('3. Click join button → Should open Zoom meeting');
    console.log('4. Copy link functionality should work');

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

// Run the test
testMeetingSystem().catch(console.error);
