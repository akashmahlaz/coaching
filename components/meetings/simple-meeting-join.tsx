"use client"

import CustomWebRTCMeeting from './custom-webrtc-meeting';

export default function SimpleMeetingJoin({ meetingId }: { meetingId: string }) {
  return <CustomWebRTCMeeting roomId={meetingId} />;
}
