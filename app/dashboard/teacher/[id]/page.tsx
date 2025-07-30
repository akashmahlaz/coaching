"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect, useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { 
  PlusCircle, 
  BookOpen, 
  Users, 
  BarChart3, 
  Upload, 
  Eye, 
  Edit,
  Video,
  Calendar,
  Star,
  Award,
  Clock,
  IndianRupee,
  TrendingUp,
  Save,
  User,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ExternalLink,
  Loader2,
  Plus,
  Trash2,
  DollarSign
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import Image from "next/image";

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  price: number;
  duration: string;
  level: string;
  enrolledCount: number;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
  teacherId: string;
  teacherName?: string;
  deliveryMode: string;
  totalClasses: number;
  syllabus?: string;
}

interface TeacherProfile {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: string;
  bio?: string;
  phone?: string;
  location?: string;
  specialization: string[];
  qualifications: string[];
  experience?: string;
  rating: number;
  totalStudents: number;
  isVerified: boolean;
  joinedAt: string;
}

interface ZoomMeeting {
  id: number;
  topic: string;
  start_time: string;
  duration: number;
  join_url: string;
  start_url: string;
  status: string;
  password?: string;
  isInstant?: boolean;
  courseId?: string;
  course?: {
    id: string;
    title: string;
    image?: string;
  };
}

export default function TeacherDashboard() {
  const { data: session, status } = useSession();
  const params = useParams();
  const router = useRouter();
  const teacherId = params.id as string;
  
  const [courses, setCourses] = useState<Course[]>([]);
  const [profile, setProfile] = useState<TeacherProfile | null>(null);
  const [meetings, setMeetings] = useState<ZoomMeeting[]>([]);
  const [meetingHistory, setMeetingHistory] = useState<any[]>([]);
  const [meetingAnalytics, setMeetingAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  const [isMeetingDialogOpen, setIsMeetingDialogOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [copiedUrls, setCopiedUrls] = useState<Set<string>>(new Set());
  const [newMeetingLink, setNewMeetingLink] = useState<string | null>(null);
  
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalRevenue: 0,
    publishedCourses: 0
  });

  // Check if user is authorized
  useEffect(() => {
    if (status === "loading") return;
    if (!session || session.user?.role !== "COACH" || session.user?.id !== teacherId) {
      redirect("/auth/signin");
    }
  }, [session, status, teacherId]);

  // Fetch teacher's data
  useEffect(() => {
    if (session?.user?.role === "COACH" && session.user.id === teacherId) {
      fetchCourses();
      fetchProfile();
      fetchMeetings();
      fetchMeetingHistory();
      fetchMeetingAnalytics();
    }
  }, [session, teacherId]);

  // Real-time polling for meetings updates (more frequent for better live detection)
  useEffect(() => {
    if (session?.user?.role === "COACH" && session.user.id === teacherId) {
      const pollInterval = setInterval(() => {
        fetchMeetings();
      }, 15000); // Poll every 15 seconds for more real-time updates

      return () => clearInterval(pollInterval);
    }
  }, [session, teacherId]);

  const fetchCourses = async () => {
    try {
      const response = await fetch(`/api/courses/teacher/${teacherId}`);
      if (!response.ok) throw new Error('Failed to fetch courses');
      
      const fetchedCourses = await response.json();
      setCourses(fetchedCourses);
      
      // Update stats
      setStats({
        totalCourses: fetchedCourses.length,
        totalStudents: fetchedCourses.reduce((acc: number, course: Course) => acc + course.enrolledCount, 0),
        totalRevenue: fetchedCourses.reduce((acc: number, course: Course) => acc + (course.price * course.enrolledCount), 0),
        publishedCourses: fetchedCourses.filter((course: Course) => course.status === "published").length,
      });
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const fetchProfile = async () => {
    try {
      setProfileLoading(true);
      const response = await fetch(`/api/teachers/${teacherId}`);
      
      if (response.ok) {
        const fetchedProfile = await response.json();
        setProfile(fetchedProfile);
      } else {
        // If profile doesn't exist, create a basic one from session data
        console.log("Profile not found, creating basic profile from session");
        const basicProfile: TeacherProfile = {
          id: teacherId,
          name: session?.user?.name || "Teacher",
          email: session?.user?.email || "",
          image: session?.user?.image || "",
          role: "COACH",
          bio: "",
          phone: "",
          location: "",
          specialization: ["UPSC CSE"],
          qualifications: [],
          experience: "",
          rating: 0,
          totalStudents: 0,
          isVerified: false,
          joinedAt: new Date().toISOString(),
        };
        setProfile(basicProfile);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      // Fallback to session data
      const basicProfile: TeacherProfile = {
        id: teacherId,
        name: session?.user?.name || "Teacher",
        email: session?.user?.email || "",
        image: session?.user?.image || "",
        role: "COACH",
        bio: "",
        phone: "",
        location: "",
        specialization: ["UPSC CSE"],
        qualifications: [],
        experience: "",
        rating: 0,
        totalStudents: 0,
        isVerified: false,
        joinedAt: new Date().toISOString(),
      };
      setProfile(basicProfile);
    } finally {
      setProfileLoading(false);
    }
  };

  // Helper function to join meeting with enhanced error handling and debugging
  const handleJoinMeeting = (url: string, meetingTitle: string, asHost: boolean = false) => {
    try {
      console.log(`handleJoinMeeting called with:`, { url, meetingTitle, asHost });
      
      if (!url) {
        console.error('Meeting URL is empty or undefined');
        toast.error('Meeting URL not available. Please try refreshing.');
        return;
      }

      // Validate URL format
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        console.error('Invalid URL format:', url);
        toast.error('Invalid meeting URL format');
        return;
      }
      
      console.log(`Attempting to open meeting URL: ${url}`);
      
      // Try to open the meeting in a new tab
      const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
      
      if (!newWindow) {
        console.error('Failed to open new window - likely blocked by popup blocker');
        toast.error('Popup blocked! Please allow popups for this site and try again.', {
          action: {
            label: "Copy Link",
            onClick: () => copyToClipboard(url, `manual-${Date.now()}`)
          }
        });
        return;
      }
      
      const role = asHost ? 'host' : 'participant';
      toast.success(`Opening "${meetingTitle}" as ${role}`, {
        description: "Meeting will open in a new tab"
      });
      
      console.log(`Successfully opened meeting window as ${role}`);
    } catch (error) {
      console.error('Error opening meeting:', error);
      toast.error('Failed to open meeting. Please try again or copy the link manually.', {
        action: {
          label: "Copy Link", 
          onClick: () => copyToClipboard(url, `error-${Date.now()}`)
        }
      });
    }
  };

  // Helper function to copy URL with visual feedback
  const copyToClipboard = async (text: string, meetingId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedUrls(prev => new Set([...prev, meetingId]));
      toast.success("Meeting link copied to clipboard!");
      // Remove the copied state after 2 seconds
      setTimeout(() => {
        setCopiedUrls(prev => {
          const newSet = new Set(prev);
          newSet.delete(meetingId);
          return newSet;
        });
      }, 2000);
    } catch (error) {
      console.error('Failed to copy URL:', error);
      toast.error('Failed to copy URL to clipboard');
    }
  };

  // Handle course deletion
  const handleDeleteCourse = async (courseId: string, courseTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${courseTitle}"? This action cannot be undone.`)) {
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`/api/courses/${courseId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete course');
      }

      toast.success('Course deleted successfully');
      
      // Refresh courses list
      await fetchCourses();
    } catch (error) {
      console.error('Error deleting course:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to delete course');
    } finally {
      setLoading(false);
    }
  };

  const fetchMeetings = async () => {
    try {
      console.log("Fetching meetings...");
      // Fetch all types of meetings from Zoom API
      const [scheduledResponse, liveResponse] = await Promise.allSettled([
        fetch(`/api/zoom/meetings?type=scheduled`),
        fetch(`/api/zoom/meetings?type=live`)
      ]);

      let allMeetings: ZoomMeeting[] = [];

      // Process scheduled meetings
      if (scheduledResponse.status === 'fulfilled' && scheduledResponse.value.ok) {
        const scheduledData = await scheduledResponse.value.json();
        console.log("Scheduled meetings data:", scheduledData);
        
        // Check for network errors
        if (scheduledData.isNetworkError) {
          toast.error('Network issue connecting to Zoom. Some features may be limited.', {
            description: scheduledData.error
          });
        }
        
        if (scheduledData.meetings && Array.isArray(scheduledData.meetings)) {
          allMeetings = [...allMeetings, ...scheduledData.meetings];
        }
      } else {
        console.warn("Failed to fetch scheduled meetings:", scheduledResponse);
        if (scheduledResponse.status === 'fulfilled') {
          const errorData = await scheduledResponse.value.json().catch(() => ({}));
          if (errorData.isNetworkError) {
            toast.error('Connection to Zoom failed', {
              description: 'Please check your internet connection and try again.'
            });
          }
        }
      }

      // Process live meetings
      if (liveResponse.status === 'fulfilled' && liveResponse.value.ok) {
        const liveData = await liveResponse.value.json();
        console.log("Live meetings data:", liveData);
        
        // Check for network errors
        if (liveData.isNetworkError) {
          toast.error('Network issue connecting to Zoom. Some features may be limited.', {
            description: liveData.error
          });
        }
        
        if (liveData.meetings && Array.isArray(liveData.meetings)) {
          allMeetings = [...allMeetings, ...liveData.meetings];
        }
      } else {
        console.warn("Failed to fetch live meetings:", liveResponse);
        if (liveResponse.status === 'fulfilled') {
          const errorData = await liveResponse.value.json().catch(() => ({}));
          if (errorData.isNetworkError) {
            toast.error('Connection to Zoom failed', {
              description: 'Please check your internet connection and try again.'
            });
          }
        }
      }

      // Remove duplicates (same meeting ID)
      const uniqueMeetings = allMeetings.filter((meeting, index, self) => 
        index === self.findIndex(m => m.id === meeting.id)
      );

      // Filter and sort meetings
      const now = new Date();
      const upcomingMeetings = uniqueMeetings
        .filter(meeting => {
          // Always include meetings that are explicitly live, regardless of start_time
          if (meeting.status === 'started' || meeting.status === 'live') {
            return true;
          }
          
          // If there's no start time for a non-live meeting, it's invalid for this list.
          if (!meeting.start_time) {
            return false;
          }

          const meetingTime = new Date(meeting.start_time);
          
          // Check for invalid date from start_time
          if (isNaN(meetingTime.getTime())) {
            console.warn(`Invalid start_time for meeting, skipping:`, meeting);
            return false;
          }

          const endTime = new Date(meetingTime.getTime() + (meeting.duration * 60 * 1000));
          // Include meetings in waiting, future meetings, or meetings currently in progress
          const isRelevant = meeting.status === 'waiting' || meetingTime >= now || (meetingTime <= now && endTime > now);
          
          console.log(`Meeting ${meeting.topic}: status=${meeting.status}, relevant=${isRelevant}, start=${meetingTime.toISOString()}`);
          return isRelevant;
        })
        .sort((a, b) => {
          // Sort live meetings first, then by start time
          if (a.status === 'started' || a.status === 'live') return -1;
          if (b.status === 'started' || b.status === 'live') return 1;
          return new Date(a.start_time).getTime() - new Date(b.start_time).getTime();
        });

      console.log("Final upcoming meetings:", upcomingMeetings);
      setMeetings(upcomingMeetings);
    } catch (error) {
      console.error("Error fetching meetings:", error);
      setMeetings([]);
    }
  };

  const fetchMeetingHistory = async () => {
    try {
      console.log("Fetching meeting history...");
      // Fetch all meetings and filter for past ones
      const response = await fetch(`/api/zoom/meetings?type=scheduled`);
      if (response.ok) {
        const data = await response.json();
        console.log("Meeting history raw data:", data);
        if (data.meetings && Array.isArray(data.meetings)) {
          const now = new Date();
          const pastMeetings = data.meetings
            .filter((meeting: any) => {
              const meetingTime = new Date(meeting.start_time);
              const endTime = new Date(meetingTime.getTime() + (meeting.duration * 60 * 1000));
              // Only include meetings that have ended
              const isPast = endTime < now && meeting.status !== 'waiting' && meeting.status !== 'started';
              console.log(`History Meeting ${meeting.topic}: status=${meeting.status}, isPast=${isPast}, end=${endTime.toISOString()}`);
              return isPast;
            })
            .sort((a: any, b: any) => new Date(b.start_time).getTime() - new Date(a.start_time).getTime());
          
          console.log("Final meeting history:", pastMeetings);
          setMeetingHistory(pastMeetings);
        } else {
          console.log("No meetings found in history data");
          setMeetingHistory([]);
        }
      } else {
        console.warn("Failed to fetch meeting history:", response.status);
        setMeetingHistory([]);
      }
    } catch (error) {
      console.error("Error fetching meeting history:", error);
      setMeetingHistory([]);
    }
  };

  const fetchMeetingAnalytics = async () => {
    try {
      const response = await fetch(`/api/meetings/analytics?teacherId=${teacherId}&timeRange=30`);
      if (response.ok) {
        const analytics = await response.json();
        setMeetingAnalytics(analytics);
      } else {
        console.warn("Failed to fetch meeting analytics:", response.status);
        setMeetingAnalytics(null);
      }
    } catch (error) {
      console.error("Error fetching meeting analytics:", error);
      setMeetingAnalytics(null);
    }
  };

  const handleCreateInstantMeeting = async (topic: string, courseId?: string) => {
    setLoading(true);
    try {
      console.log('Creating instant meeting with:', { topic, courseId });
      
      const response = await fetch('/api/zoom/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          type: 1, // Instant meeting
          courseId,
          isInstant: true,
          settings: {
            host_video: true,
            participant_video: true,
            join_before_host: false,
            mute_upon_entry: true,
            waiting_room: true,
          }
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Failed to create instant meeting:', errorData);
        throw new Error(`Failed to create meeting: ${errorData.error || response.statusText}`);
      }
      
      const meeting = await response.json();
      console.log('Instant meeting API response:', meeting);
      
      if (meeting && meeting.join_url) {
        console.log('Instant meeting URLs received:', {
          id: meeting.id,
          join_url: meeting.join_url,
          start_url: meeting.start_url,
          hasStartUrl: !!meeting.start_url,
          hasJoinUrl: !!meeting.join_url
        });
        
        // Ensure instant meetings have proper status and URLs for display
        const enhancedMeeting = {
          ...meeting,
          id: meeting.id || Date.now(), // Ensure we have an ID
          isInstant: true,
          status: 'waiting', // Set proper status for instant meetings
          start_time: meeting.start_time || new Date().toISOString(),
          duration: meeting.duration || 60
        };
        
        // Add to meetings list immediately
        setMeetings(prev => [enhancedMeeting, ...prev]);
        
        // Set new meeting link for display banner
        setNewMeetingLink(meeting.join_url);
        
        // Refresh meetings to get latest status
        setTimeout(() => fetchMeetings(), 1000);
        
        const courseInfo = courseId ? courses.find(c => c.id === courseId) : null;
        const message = courseInfo 
          ? `Instant meeting created for ${courseInfo.title}!`
          : `Instant meeting created!`;
          
        toast.success(message, {
          description: `Meeting is ready. Click "Join as Host" to start.`,
          action: {
            label: "Copy Link",
            onClick: () => copyToClipboard(meeting.join_url, meeting.id.toString())
          }
        });
        
      } else {
        throw new Error('Invalid meeting response - missing URLs');
      }
    } catch (error) {
      console.error("Error creating meeting:", error);
      toast.error("Failed to create meeting. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleMeeting = async (topic: string, startTime: string, duration: number, courseId?: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/zoom/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          type: 2, // Scheduled meeting
          start_time: new Date(startTime).toISOString(),
          duration,
          courseId,
          settings: {
            host_video: true,
            participant_video: true,
            join_before_host: false,
            mute_upon_entry: true,
            waiting_room: true,
          }
        }),
      });

      if (!response.ok) throw new Error('Failed to schedule meeting');
      
      const meeting = await response.json();
      console.log('Scheduled meeting API response:', meeting);
      
      if (meeting && meeting.join_url) {
        console.log('Scheduled meeting URLs received:', {
          id: meeting.id,
          join_url: meeting.join_url,
          start_url: meeting.start_url,
          hasStartUrl: !!meeting.start_url,
          hasJoinUrl: !!meeting.join_url
        });
        // Optimistically add to meetings
        setMeetings(prev => [meeting, ...prev]);
        
        const courseInfo = courseId ? courses.find(c => c.id === courseId) : null;
        const message = courseInfo 
          ? `Meeting scheduled for ${courseInfo.title}!`
          : `Meeting scheduled successfully!`;
          
        toast.success(message, {
          description: `Join URL: ${meeting.join_url}`,
          action: {
            label: "Copy Link",
            onClick: () => copyToClipboard(meeting.join_url, meeting.id.toString())
          }
        });
        
        // Set new meeting link for display
        setNewMeetingLink(meeting.join_url);
        
        // Close the dialog
        setIsMeetingDialogOpen(false);
      } else {
        throw new Error('Invalid meeting response');
      }
    } catch (error) {
      console.error("Error scheduling meeting:", error);
      toast.error("Failed to schedule meeting. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || profileLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Loader2 className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-600 mb-4">Error loading profile</p>
          <Button onClick={() => window.location.reload()}>Refresh Page</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 max-w-7xl">
      {/* Professional Header Section - Mobile Optimized */}
      <div className="bg-gradient-to-r from-primary via-primary/90 to-primary/80 dark:from-primary/90 dark:via-primary/80 dark:to-primary/70 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 text-primary-foreground shadow-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <div className="relative flex-shrink-0">
            <Avatar className="h-16 w-16 sm:h-20 sm:w-20 border-3 border-primary-foreground/20 shadow-lg">
              <AvatarImage src={profile.image} alt={profile.name} />
              <AvatarFallback className="text-lg sm:text-xl bg-primary-foreground/10 text-primary-foreground">
                {profile.name?.charAt(0) || "T"}
              </AvatarFallback>
            </Avatar>
            {profile.isVerified && (
              <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1 shadow-sm">
                <Award className="h-3 w-3 text-white" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold truncate">{profile.name}</h1>
                <div className="flex items-center bg-yellow-500 px-2 py-1 rounded-full text-xs font-medium">
                  <Star className="h-3 w-3 mr-1" />
                  {profile.rating.toFixed(1)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
              </div>
            </div>
            
            <p className="text-primary-foreground/80 mb-2 text-sm line-clamp-2">
              {profile.bio || "UPSC Coach & Subject Expert"}
            </p>
            
            <div className="flex flex-wrap gap-1 mb-3">
              {profile.specialization.slice(0, 3).map((spec, index) => (
                <Badge key={index} variant="secondary" className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/20 text-xs">
                  {spec}
                </Badge>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-2 sm:gap-3 text-xs">
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span>{stats.totalStudents} Students</span>
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="h-3 w-3" />
                <span>{stats.totalCourses} Courses</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>Since {new Date(profile.joinedAt).getFullYear()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Meeting Link Banner - Mobile Optimized */}
      {newMeetingLink && (
        <div className="bg-green-50 dark:bg-green-950 border-l-4 border-green-500 text-green-700 dark:text-green-300 p-3 sm:p-4 mb-4 sm:mb-6 rounded-lg shadow-sm">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <p className="font-medium text-sm">New Meeting Created!</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded p-2 border">
              <p className="text-xs font-mono break-all text-gray-700 dark:text-gray-300">{newMeetingLink}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => copyToClipboard(newMeetingLink, "new-meeting")}
                className="text-green-700 dark:text-green-300 border-green-500 hover:bg-green-100 dark:hover:bg-green-900"
              >
                <Copy className="h-3 w-3 mr-1" />
                Copy Link
              </Button>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => setNewMeetingLink(null)}
                className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
              >
                Dismiss
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Stats Cards - Mobile Optimized */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <Card className="shadow-sm hover:shadow-md transition-shadow border-border/50">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Courses</p>
                <p className="text-lg sm:text-2xl font-bold text-foreground">{stats.totalCourses}</p>
              </div>
              <div className="flex-shrink-0">
                <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm hover:shadow-md transition-shadow border-border/50">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Students</p>
                <p className="text-lg sm:text-2xl font-bold text-foreground">{stats.totalStudents}</p>
              </div>
              <div className="flex-shrink-0">
                <Users className="h-5 w-5 sm:h-6 sm:w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm hover:shadow-md transition-shadow border-border/50">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Revenue</p>
                <p className="text-lg sm:text-2xl font-bold text-foreground">₹{stats.totalRevenue.toLocaleString()}</p>
              </div>
              <div className="flex-shrink-0">
                <IndianRupee className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm hover:shadow-md transition-shadow border-border/50">
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">Published</p>
                <p className="text-lg sm:text-2xl font-bold text-foreground">{stats.publishedCourses}</p>
              </div>
              <div className="flex-shrink-0">
                <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs - Mobile Optimized */}
      <Tabs defaultValue="overview" className="space-y-3 sm:space-y-4" id="main-tabs">
        <TabsList className="grid w-full grid-cols-5 bg-muted/50 backdrop-blur-sm border border-border/50 rounded-lg p-1">
          <TabsTrigger value="overview" className="text-xs sm:text-sm py-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">Overview</TabsTrigger>
          <TabsTrigger value="courses" className="text-xs sm:text-sm py-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">Courses</TabsTrigger>
          <TabsTrigger value="meetings" className="text-xs sm:text-sm py-2 data-[state=active]:bg-background data-[state=active]:shadow-sm" id="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="analytics" className="text-xs sm:text-sm py-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">Analytics</TabsTrigger>
          <TabsTrigger value="profile" className="text-xs sm:text-sm py-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">Profile</TabsTrigger>
        </TabsList>

        {/* Overview Tab - Mobile Optimized */}
        <TabsContent value="overview" className="space-y-3 sm:space-y-4">
          {/* Live Meetings Alert - Mobile Friendly */}
          {meetings.filter(m => m.status === 'started' || m.status === 'live' || (m.isInstant && m.status === 'waiting')).length > 0 && (
            <Card className="border-l-4 border-l-red-500 shadow-sm bg-red-50 dark:bg-red-950/50 border-border/50">
              <CardContent className="p-3 sm:p-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    <h3 className="font-semibold text-red-700 dark:text-red-400 text-sm sm:text-base">Live Meeting Active!</h3>
                  </div>
                  <p className="text-xs sm:text-sm text-red-600 dark:text-red-300">
                    {meetings.filter(m => m.status === 'started' || m.status === 'live' || (m.isInstant && m.status === 'waiting')).length} 
                    {meetings.filter(m => m.status === 'started' || m.status === 'live' || (m.isInstant && m.status === 'waiting')).length === 1 ? ' meeting is' : ' meetings are'} currently active
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button 
                      size="sm" 
                      onClick={() => {
                        const liveMeeting = meetings.find(m => m.status === 'started' || m.status === 'live' || (m.isInstant && m.status === 'waiting'));
                        if (liveMeeting) {
                          handleJoinMeeting(liveMeeting.start_url, liveMeeting.topic, true);
                        }
                      }}
                      className="bg-red-600 hover:bg-red-700 text-xs sm:text-sm"
                    >
                      <Video className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                      Join Now
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="border-red-300 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900 text-xs sm:text-sm"
                      onClick={() => {
                        const meetingsTab = document.querySelector('[value="meetings"]') as HTMLElement;
                        meetingsTab?.click();
                      }}
                    >
                      View All
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
            {/* Quick Actions - Mobile Optimized */}
            <Card className="shadow-sm border-border/50 hover:shadow-md transition-shadow">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                  <PlusCircle className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 sm:space-y-3">
                <Link href="/dashboard/teacher/create-course">
                  <Button className="w-full justify-start h-12 sm:h-14 text-sm sm:text-base" variant="default">
                    <BookOpen className="h-4 w-4 mr-2 flex-shrink-0" />
                    Create New Course
                  </Button>
                </Link>
                
                <Button 
                  className="w-full justify-start h-12 sm:h-14 text-sm sm:text-base" 
                  variant="outline"
                  onClick={() => handleCreateInstantMeeting("Quick Class Session")}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin flex-shrink-0" />
                  ) : (
                    <Video className="h-4 w-4 mr-2 flex-shrink-0" />
                  )}
                  Start Instant Meeting
                </Button>
                
                <Dialog open={isMeetingDialogOpen} onOpenChange={setIsMeetingDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full justify-start h-12 sm:h-14 text-sm sm:text-base" variant="outline">
                      <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
                      Schedule Meeting
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[95vw] sm:max-w-md mx-2 rounded-lg">
                    <DialogHeader>
                      <DialogTitle className="text-lg">Schedule a Meeting</DialogTitle>
                      <DialogDescription className="text-sm">
                        Create a scheduled Zoom meeting for your students.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <form 
                      onSubmit={async (e) => {
                        e.preventDefault();
                        const formData = new FormData(e.target as HTMLFormElement);
                        const topic = formData.get('topic') as string;
                        const startTime = formData.get('startTime') as string;
                        const duration = parseInt(formData.get('duration') as string);
                        const rawCourseId = formData.get('courseId') as string;
                        const courseId = rawCourseId && rawCourseId !== 'none' ? rawCourseId : undefined;
                        
                        // Schedule meeting and refresh list
                        await handleScheduleMeeting(topic, startTime, duration, courseId);
                        setIsMeetingDialogOpen(false);
                        fetchMeetings();
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <Label htmlFor="topic">Meeting Topic</Label>
                        <Input id="topic" name="topic" placeholder="UPSC Class Session" required />
                      </div>
                      
                      <div>
                        <Label htmlFor="courseId">Course (Optional)</Label>
                        <Select name="courseId">
                          <SelectTrigger>
                            <SelectValue placeholder="Select course or leave blank" />
                          </SelectTrigger>
                          <SelectContent>
                            {/* Use non-empty value to support placeholder clearing */}
                            <SelectItem value="none">General Meeting</SelectItem>
                            {courses.filter(c => c.status === 'published').map((course) => (
                              <SelectItem key={course.id} value={course.id}>
                                {course.title}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="startTime">Start Time</Label>
                        <Input 
                          id="startTime" 
                          name="startTime" 
                          type="datetime-local" 
                          required 
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="duration">Duration (minutes)</Label>
                        <Select name="duration" required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select duration" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                            <SelectItem value="90">1.5 hours</SelectItem>
                            <SelectItem value="120">2 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        {loading ? 'Scheduling...' : 'Schedule Meeting'}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {courses.slice(0, 3).map((course) => (
                    <div key={course.id} className="flex items-center gap-3 p-2 rounded-lg border">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{course.title}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {course.enrolledCount} students enrolled
                        </p>
                      </div>
                      <Badge variant={course.status === "published" ? "default" : "secondary"}>
                        {course.status}
                      </Badge>
                    </div>
                  ))}
                  
                  {courses.length === 0 && (
                    <div className="text-center py-6">
                      <BookOpen className="h-10 w-10 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">No courses created yet</p>
                      <Link href="/dashboard/teacher/create-course">
                        <Button className="mt-2" size="sm">Create Your First Course</Button>
                      </Link>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Courses Tab */}
        <TabsContent value="courses" className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="text-xl font-bold">My Courses</h2>
            <Link href="/dashboard/teacher/create-course">
              <Button className="w-full sm:w-auto">
                <PlusCircle className="h-4 w-4 mr-2" />
                Create New Course
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => (
              <Card key={course.id} className="overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="aspect-video relative bg-gray-100">
                  {course.image ? (
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <BookOpen className="h-10 w-10 text-muted-foreground" />
                    </div>
                  )}
                  
                  <div className="absolute top-2 right-2">
                    <Badge variant={course.status === "published" ? "default" : "secondary"}>
                      {course.status}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {course.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm mb-3">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {course.enrolledCount} enrolled
                    </div>
                    <div className="font-semibold text-green-600">
                      ₹{course.price}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <Link href={`/courses/${course.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </Link>
                    <Link href={`/dashboard/teacher/courses/${course.id}/edit`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {courses.length === 0 && (
            <Card>
              <CardContent className="p-6 text-center">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No courses yet</h3>
                <p className="text-muted-foreground mb-4">Create your first course to start teaching students.</p>
                <Link href="/dashboard/teacher/create-course">
                  <Button>
                    <PlusCircle className="h-4 w-4 mr-2" />
                    Create Your First Course
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Meetings Tab */}
        <TabsContent value="meetings" className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <h2 className="text-xl font-bold">Zoom Meetings</h2>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  setLoading(true);
                  Promise.all([fetchMeetings(), fetchMeetingHistory()]).finally(() => {
                    setLoading(false);
                  });
                }}
                disabled={loading}
                className="w-full sm:w-auto"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Clock className="h-4 w-4 mr-2" />
                )}
                {loading ? 'Refreshing...' : 'Refresh'}
              </Button>
              <Button 
                onClick={() => handleCreateInstantMeeting("Quick Class")} 
                disabled={loading}
                className="w-full sm:w-auto"
              >
                <Video className="h-4 w-4 mr-2" />
                Instant Meeting
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setIsMeetingDialogOpen(true)}
                className="w-full sm:w-auto"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
            </div>
            <div>
              Instant meetings are available for quick sessions without scheduling.
              <br />
              Use the "Instant Meeting" button to start a session immediately.
              {/* New Meeting Link Component */}
              {newMeetingLink && (
                <Card className="bg-green-50 border-green-200 shadow-sm">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <h4 className="font-medium text-green-800 text-sm">New Instant Meeting Created!</h4>
                        </div>
                        <div className="bg-white border border-green-200 rounded p-2 mb-3">
                          <p className="text-xs font-mono break-all text-gray-700">{newMeetingLink}</p>
                        </div>
                        <p className="text-xs text-green-600">Share this link with your students to join the meeting.</p>
                      </div>
                      
                      <div className="flex flex-col gap-2 flex-shrink-0">
                        <Button
                          size="sm"
                          onClick={() => {
                            const meeting = meetings.find(m => m.join_url === newMeetingLink);
                            if (meeting) {
                              handleJoinMeeting(meeting.start_url, meeting.topic, true);
                            }
                          }}
                          className="bg-green-600 hover:bg-green-700 text-white"
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Join as Host
                        </Button>
                        
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(newMeetingLink, "new-meeting")}
                          className="border-green-300 text-green-600 hover:bg-green-100"
                        >
                          {copiedUrls.has("new-meeting") ? (
                            <>
                              <Check className="h-4 w-4 mr-1 text-green-600" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4 mr-1" />
                              Copy Link
                            </>
                          )}
                        </Button>
                        
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setNewMeetingLink(null)}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          Dismiss
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
          
          {/* Live & Upcoming Meetings */}
          <div className="space-y-6">
            {/* Live & Active Meetings Section */}
            {meetings.filter(m => m.status === 'started' || m.status === 'live' || (m.isInstant && m.status === 'waiting')).length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <h3 className="text-lg font-semibold text-red-600">Live & Active Meetings</h3>
                </div>
                <div className="grid gap-4">
                  {meetings.filter(m => m.status === 'started' || m.status === 'live' || (m.isInstant && m.status === 'waiting')).map((meeting) => (
                    <Card key={`live-${meeting.id}`} className="border-l-4 border-l-red-500 shadow-md bg-red-50">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                  <Video className="h-5 w-5 text-red-600" />
                                </div>
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-semibold text-base sm:text-lg truncate">{meeting.topic}</h3>
                                <p className="text-xs sm:text-sm text-muted-foreground truncate">
                                  {meeting.course?.title || 'General Meeting'}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-1">
                                  <Badge 
                                    variant="default" 
                                    className={`text-xs ${
                                      meeting.status === 'started' || meeting.status === 'live' 
                                        ? 'bg-red-600 text-white animate-pulse' 
                                        : meeting.isInstant && meeting.status === 'waiting'
                                        ? 'bg-orange-600 text-white animate-pulse'
                                        : 'bg-red-600 text-white'
                                    }`}
                                  >
                                    {meeting.status === 'started' || meeting.status === 'live' 
                                      ? '🔴 LIVE NOW' 
                                      : meeting.isInstant && meeting.status === 'waiting'
                                      ? '🟠 READY TO START'
                                      : '🔴 ACTIVE'}
                                  </Badge>
                                  {meeting.isInstant && (
                                    <Badge variant="secondary" className="text-xs">
                                      📹 Instant
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-muted-foreground mb-3">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                                <span>
                                  {new Date(meeting.start_time).toLocaleDateString('en-US', {
                                    weekday: 'short',
                                    month: 'short',
                                    day: 'numeric',
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                                <span>
                                  Started: {new Date(meeting.start_time).toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })} ({meeting.duration} min)
                                </span>
                              </div>
                            </div>

                            {/* Meeting Links Section */}
                            <div className="bg-red-100 rounded-lg p-3 mb-3">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-xs sm:text-sm text-red-800">Meeting Links:</h4>
                                <Button 
                                  variant="link" 
                                  size="sm"
                                  onClick={() => copyToClipboard(meeting.join_url, meeting.id.toString())}
                                  className="text-xs text-red-600"
                                >
                                  {copiedUrls.has(meeting.id.toString()) ? (
                                    <>
                                      <Check className="h-3 w-3 sm:h-4 sm:w-4 mr-1 text-green-600" />
                                      Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                      Copy Link
                                    </>
                                  )}
                                </Button>
                              </div>
                              
                              <div className="space-y-2 text-xs">
                                <div>
                                  <div className="bg-white p-2 rounded border font-mono break-all text-xs">
                                    {meeting.join_url}
                                  </div>
                                </div>
                                {meeting.password && (
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium">Password:</span>
                                    <code className="bg-gray-200 px-2 py-1 rounded">
                                      {meeting.password}
                                    </code>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2 w-full sm:w-auto">
                            <Button
                              size="sm"
                              onClick={() => {
                                // Use start_url if available, otherwise fall back to join_url
                                const hostUrl = meeting.start_url || meeting.join_url;
                                console.log(`Join as Host clicked:`, { 
                                  meeting_id: meeting.id,
                                  start_url: meeting.start_url,
                                  join_url: meeting.join_url,
                                  using_url: hostUrl,
                                  topic: meeting.topic
                                });
                                
                                if (!hostUrl) {
                                  toast.error('No meeting URL available. Please refresh and try again.');
                                  return;
                                }
                                
                                handleJoinMeeting(hostUrl, meeting.topic, true);
                              }}
                              className="bg-red-600 hover:bg-red-700 w-full sm:w-auto animate-pulse"
                            >
                              <Video className="h-4 w-4 mr-2" />
                              {meeting.status === 'started' || meeting.status === 'live' 
                                ? 'Join as Host' 
                                : 'Start Meeting'}
                            </Button>
                            
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                console.log(`Join as Participant clicked:`, { 
                                  meeting_id: meeting.id,
                                  join_url: meeting.join_url,
                                  topic: meeting.topic
                                });
                                
                                if (!meeting.join_url) {
                                  toast.error('No meeting join URL available. Please refresh and try again.');
                                  return;
                                }
                                
                                handleJoinMeeting(meeting.join_url, meeting.topic, false);
                              }}
                              className="w-full sm:w-auto border-red-300 text-red-600 hover:bg-red-50"
                            >
                              <Video className="h-4 w-4 mr-2" />
                              Join as Participant
                            </Button>
                            
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(meeting.join_url, meeting.id.toString())}
                              className="w-full sm:w-auto border-red-300"
                            >
                              {copiedUrls.has(meeting.id.toString()) ? (
                                <>
                                  <Check className="h-4 w-4 mr-2 text-green-600" />
                                  Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4 mr-2" />
                                  Copy Join Link
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Scheduled/Upcoming Meetings Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Scheduled Meetings</h3>
              <div className="grid gap-4">
                {meetings.filter(m => 
                  m.status !== 'started' && 
                  m.status !== 'live' && 
                  !(m.isInstant && m.status === 'waiting')
                ).length > 0 ? 
                  meetings.filter(m => 
                    m.status !== 'started' && 
                    m.status !== 'live' && 
                    !(m.isInstant && m.status === 'waiting')
                  ).map((meeting) => (
                    <Card key={meeting.id} className="border-l-4 border-l-blue-600 shadow-sm">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-start gap-3 mb-3">
                              <div className="flex-shrink-0">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                  <Video className="h-5 w-5 text-blue-600" />
                                </div>
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-semibold text-base sm:text-lg truncate">{meeting.topic}</h3>
                                <p className="text-xs sm:text-sm dark:text-stone-700 text-muted-foreground truncate">
                                  {meeting.course?.title || 'General Meeting'}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-1">
                                  {meeting.isInstant ? (
                                    <Badge variant="default" className="text-xs bg-green-600">
                                      📹 Instant
                                    </Badge>
                                  ) : (
                                    <Badge variant="secondary" className="text-xs">
                                      📅 Scheduled
                                    </Badge>
                                  )}
                                  <Badge 
                                    variant={
                                      meeting.status === 'started' ? 'default' : 
                                      meeting.status === 'waiting' ? 'secondary' : 
                                      meeting.status === 'live' ? 'default' :
                                      'outline'
                                    }
                                    className={`text-xs ${
                                      meeting.status === 'started' || meeting.status === 'live' ? 'bg-red-600 text-white' :
                                      meeting.status === 'waiting' ? 'bg-yellow-500 text-white' :
                                      ''
                                    }`}
                                  >
                                    {meeting.status === 'started' || meeting.status === 'live' ? '🔴 Live Now' : 
                                     meeting.status === 'waiting' ? '⏰ Waiting Room' : 
                                     new Date(meeting.start_time) > new Date() ? '📅 Scheduled' :
                                     '✅ Completed'}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-muted-foreground mb-3">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                                <span>
                                  {new Date(meeting.start_time).toLocaleDateString('en-US', {
                                    weekday: 'short',
                                    month: 'short',
                                    day: 'numeric',
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                                <span>
                                  {new Date(meeting.start_time).toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })} ({meeting.duration} min)
                                </span>
                              </div>
                            </div>

                            {/* Meeting Links Section */}
                            <div className="bg-gray-700 rounded-lg p-3 mb-3">
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="font-medium text-gray-700 dark:text-gray-300 text-xs sm:text-sm">Meeting Links:</h4>
                                <Button 
                                  variant="link" 
                                  size="sm"
                                  onClick={() => copyToClipboard(meeting.join_url, meeting.id.toString())}
                                  className="text-xs text-gray-500 hover:text-gray-100 dark:text-gray-400 dark:hover:text-gray-200"
                                >
                                  {copiedUrls.has(meeting.id.toString()) ? (
                                    <>
                                      <Check className="h-3 w-3 sm:h-4 sm:w-4 mr-1 text-green-600" />
                                      Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                      Copy All
                                    </>
                                  )}
                                </Button>
                              </div>
                              
                              <div className="space-y-2 text-xs">
                                <div>
                                  <div className="bg-white dark:bg-gray-700 p-2 rounded-3xl border-gray-500 border font-mono break-all text-xs">
                                    {meeting.join_url}
                                  </div>
                                </div>
                                {meeting.password && (
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium">Password:</span>
                                    <code className="bg-gray-200 px-2 py-1 rounded">
                                      {meeting.password}
                                    </code>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex flex-col gap-2 w-full sm:w-auto">
                            <Button
                              size="sm"
                              onClick={() => {
                                // Use start_url if available, otherwise fall back to join_url
                                const hostUrl = meeting.start_url || meeting.join_url;
                                console.log(`Start as Host clicked:`, { 
                                  meeting_id: meeting.id,
                                  start_url: meeting.start_url,
                                  join_url: meeting.join_url,
                                  using_url: hostUrl,
                                  topic: meeting.topic
                                });
                                
                                if (!hostUrl) {
                                  toast.error('No meeting URL available. Please refresh and try again.');
                                  return;
                                }
                                
                                handleJoinMeeting(hostUrl, meeting.topic, true);
                              }}
                              className="bg-blue-600 hover:bg-blue-700 w-full sm:w-auto"
                            >
                              <Video className="h-4 w-4 mr-2" />
                              Start as Host
                            </Button>
                            
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                console.log(`Join as Participant clicked (scheduled):`, { 
                                  meeting_id: meeting.id,
                                  join_url: meeting.join_url,
                                  topic: meeting.topic
                                });
                                
                                if (!meeting.join_url) {
                                  toast.error('No meeting join URL available. Please refresh and try again.');
                                  return;
                                }
                                
                                handleJoinMeeting(meeting.join_url, meeting.topic, false);
                              }}
                              className="w-full sm:w-auto border-blue-300 text-blue-600 hover:bg-blue-50"
                            >
                              <Video className="h-4 w-4 mr-2" />
                              Join as Participant
                            </Button>
                            
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => copyToClipboard(meeting.join_url, meeting.id.toString())}
                              className="w-full sm:w-auto"
                            >
                              {copiedUrls.has(meeting.id.toString()) ? (
                                <>
                                  <Check className="h-4 w-4 mr-2 text-green-600" />
                                  Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4 mr-2" />
                                  Copy Join Link
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )) : (
                    <Card>
                      <CardContent className="p-6 text-center">
                        <Video className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-semibold mb-2">No scheduled meetings</h3>
                        <p className="text-sm text-muted-foreground">Create instant or scheduled meetings for your students.</p>
                      </CardContent>
                    </Card>
                  )}
              </div>
            </div>
          </div>

          {/* Meeting History */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Meeting History</h3>
            <div className="grid gap-4">
              {meetingHistory.length > 0 ? meetingHistory.map((meeting) => (
                <Card key={meeting.id} className="border-l-4 border-l-gray-400 shadow-sm">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Video className="h-5 w-5 text-gray-600" />
                            </div>
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-base sm:text-lg truncate">{meeting.topic}</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground truncate">
                              {meeting.course?.title || 'General Meeting'}
                            </p>
                            <div className="flex flex-wrap gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                📋 Completed
                              </Badge>
                              {meeting.participants && (
                                <Badge variant="secondary" className="text-xs">
                                  👥 {meeting.participants} joined
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span>
                              {new Date(meeting.start_time).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span>
                              {new Date(meeting.start_time).toLocaleTimeString('en-US', {
                                hour: '2-digit',
                                minute: '2-digit'
                              })} ({meeting.duration} min)
                            </span>
                          </div>
                          {meeting.actual_duration && (
                            <div className="flex items-center gap-1">
                              <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                              <span>Actual: {meeting.actual_duration} min</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )) : (
                <Card>
                  <CardContent className="p-6 text-center">
                    <Video className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">No meeting history</h3>
                    <p className="text-sm text-muted-foreground">Your completed meetings will appear here.</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Courses Tab */}
        <TabsContent value="courses" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl font-bold">My Courses</h2>
              <p className="text-muted-foreground">Manage your courses, track enrollment, and update content.</p>
            </div>
            <Link href="/dashboard/teacher/create-course">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create New Course
              </Button>
            </Link>
          </div>

          {/* Courses Grid */}
          <div className="grid gap-6">
            {courses.length > 0 ? (
              courses.map((course) => (
                <Card key={course.id} className="shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Course Image */}
                      <div className="flex-shrink-0">
                        <div className="w-full lg:w-48 h-32 bg-gray-100 rounded-lg overflow-hidden">
                          {course.image ? (
                            <Image
                              src={course.image}
                              alt={course.title}
                              width={192}
                              height={128}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
                              <BookOpen className="h-12 w-12 text-gray-400" />
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Course Details */}
                      <div className="flex-1 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-xl font-semibold">{course.title}</h3>
                              <Badge 
                                variant={course.status === 'published' ? 'default' : course.status === 'draft' ? 'secondary' : 'outline'}
                                className="text-xs"
                              >
                                {course.status}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground line-clamp-2">{course.description}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Users className="h-4 w-4" />
                                {course.enrolledCount || 0} students
                              </span>
                              <span className="flex items-center gap-1">
                                <DollarSign className="h-4 w-4" />
                                ₹{course.price.toLocaleString()}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {course.duration}
                              </span>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
                            <Link href={`/courses/${course.id}`}>
                              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                                <Eye className="h-4 w-4 mr-2" />
                                View
                              </Button>
                            </Link>
                            <Link href={`/dashboard/teacher/courses/${course.id}/edit`}>
                              <Button variant="outline" size="sm" className="w-full sm:w-auto">
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </Button>
                            </Link>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="w-full sm:w-auto text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => handleDeleteCourse(course.id, course.title)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </Button>
                          </div>
                        </div>

                        {/* Course Stats Row */}
                        <div className="flex flex-wrap gap-4 pt-4 border-t">
                          <div className="text-center">
                            <div className="text-lg font-semibold text-green-600">
                              ₹{((course.price || 0) * (course.enrolledCount || 0)).toLocaleString()}
                            </div>
                            <div className="text-xs text-muted-foreground">Revenue</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold">
                              {new Date(course.createdAt).toLocaleDateString()}
                            </div>
                            <div className="text-xs text-muted-foreground">Created</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-semibold">
                              {new Date(course.updatedAt).toLocaleDateString()}
                            </div>
                            <div className="text-xs text-muted-foreground">Last Updated</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-xl font-semibold mb-2">No courses yet</h3>
                  <p className="text-muted-foreground mb-6">Create your first course to start teaching and earning.</p>
                  <Link href="/dashboard/teacher/create-course">
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Your First Course
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Profile Information */}
            <Card className="shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex flex-wrap items-center justify-between gap-3">
                  <span>Profile Information</span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setIsEditingProfile(!isEditingProfile)}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    {isEditingProfile ? 'Cancel' : 'Edit Profile'}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditingProfile ? (
                  <form 
                    onSubmit={async (e) => {
                      e.preventDefault();
                      const formData = new FormData(e.target as HTMLFormElement);
                      const profileData = {
                        name: formData.get('name') as string,
                        bio: formData.get('bio') as string,
                        phone: formData.get('phone') as string,
                        location: formData.get('location') as string,
                        experience: formData.get('experience') as string,
                      };
                      
                      try {
                        setLoading(true);
                        const response = await fetch(`/api/teachers/${teacherId}`, {
                          method: 'PATCH',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(profileData),
                        });
                        
                        if (response.ok) {
                          const updatedProfile = await response.json();
                          setProfile(prev => ({ ...prev!, ...profileData }));
                          setIsEditingProfile(false);
                          toast.success('Profile updated successfully!');
                        } else {
                          throw new Error('Failed to update profile');
                        }
                      } catch (error) {
                        console.error('Error updating profile:', error);
                        toast.error('Failed to update profile. Please try again.');
                      } finally {
                        setLoading(false);
                      }
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <Label htmlFor="edit-name">Full Name</Label>
                      <Input id="edit-name" name="name" defaultValue={profile.name} required />
                    </div>
                    
                    <div>
                      <Label htmlFor="edit-bio">Bio</Label>
                      <Textarea id="edit-bio" name="bio" defaultValue={profile.bio || ''} rows={3} />
                    </div>
                    
                    <div>
                      <Label htmlFor="edit-phone">Phone</Label>
                      <Input id="edit-phone" name="phone" defaultValue={profile.phone || ''} />
                    </div>
                    
                    <div>
                      <Label htmlFor="edit-location">Location</Label>
                      <Input id="edit-location" name="location" defaultValue={profile.location || ''} />
                    </div>
                    
                    <div>
                      <Label htmlFor="edit-experience">Experience</Label>
                      <Textarea id="edit-experience" name="experience" defaultValue={profile.experience || ''} rows={2} />
                    </div>
                    
                    <div className="flex gap-2">
                      <Button type="submit" disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        <Save className="h-4 w-4 mr-2" />
                        {loading ? 'Saving...' : 'Save Changes'}
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsEditingProfile(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 mb-4">
                      <Avatar className="h-14 w-14">
                        <AvatarImage src={profile.image} alt={profile.name} />
                        <AvatarFallback>{profile.name?.charAt(0) || "T"}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold">{profile.name}</h3>
                        <p className="text-sm text-muted-foreground">{profile.email}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Label className="text-sm font-medium">Bio</Label>
                        <p className="text-sm text-muted-foreground">{profile.bio || "No bio provided"}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium">Phone</Label>
                          <p className="text-sm text-muted-foreground">{profile.phone || "Not provided"}</p>
                        </div>
                        
                        <div>
                          <Label className="text-sm font-medium">Location</Label>
                          <p className="text-sm text-muted-foreground">{profile.location || "Not provided"}</p>
                        </div>
                      </div>
                      
                      <div>
                        <Label className="text-sm font-medium">Experience</Label>
                        <p className="text-sm text-muted-foreground">{profile.experience || "Not specified"}</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Profile Stats */}
            <Card className="shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle>Profile Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Rating</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-medium">{profile.rating.toFixed(1)}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Total Students</span>
                  <span className="font-medium">{stats.totalStudents}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Total Courses</span>
                  <span className="font-medium">{stats.totalCourses}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Member Since</span>
                  <span className="font-medium">
                    {new Date(profile.joinedAt).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Verification Status</span>
                  <Badge variant={profile.isVerified ? "default" : "secondary"}>
                    {profile.isVerified ? "Verified" : "Pending"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}