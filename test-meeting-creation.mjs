import fetch from 'node-fetch';

// Test function to create a meeting for testing
async function createTestMeeting() {
  try {
    console.log('Creating test meeting...');
    
    const response = await fetch('http://localhost:3000/api/zoom/meetings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // You would need to add proper authentication headers here
      },
      body: JSON.stringify({
        topic: 'Test UPSC Class - Live Test',  
        type: 1, // Instant meeting
        settings: {
          host_video: true,
          participant_video: true,
          join_before_host: false,
          mute_upon_entry: true,
          waiting_room: true,
        }
      }),
    });

    if (response.ok) {
      const meeting = await response.json();
      console.log('Test meeting created successfully:');
      console.log('Meeting ID:', meeting.id);
      console.log('Join URL:', meeting.join_url);
      console.log('Start URL:', meeting.start_url);
      console.log('Status:', meeting.status);
    } else {
      console.error('Failed to create test meeting:', await response.text());
    }
  } catch (error) {
    console.error('Error creating test meeting:', error);
  }
}

// Run the test if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  createTestMeeting();
}

export { createTestMeeting };
