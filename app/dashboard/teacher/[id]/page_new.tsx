"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect, useParams } from "next/navigation";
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
import { 
  PlusCircle, 
  BookOpen, 
  Users, 
  BarChart3, 
  Settings, 
  Upload, 
  Eye, 
  Edit, 
  Trash2,
  Video,
  Calendar,
  Star,
  Award,
  MapPin,
  Phone,
  Mail,
  Globe,
  GraduationCap,
  Clock,
  IndianRupee,
  TrendingUp,
  MessageCircle,
  Save
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  enrolledStudents: string[];
  enrolledCount: number;
  status: "draft" | "published";
  createdAt: string;
  teacherId: string;
  teacherName?: string;
  teacherEmail?: string;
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
  qualifications: string[];
  bio: string;
  specialization: string[];
  experience: string;
  phone: string;
  location: string;
  achievements: string[];
  languages: string[];
  rating: number;
  totalStudents: number;
  totalCourses: number;
  joinedAt: string;
  isVerified: boolean;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
}

interface ZoomMeeting {
  id: number;
  topic: string;
  start_time: string;
  duration: number;
  join_url: string;
  start_url: string;
  status: string;
}

export default function TeacherDashboard() {
  const { data: session, status } = useSession();
  const params = useParams();
  const teacherId = params.id as string;
  
  const [courses, setCourses] = useState<Course[]>([]);
  const [profile, setProfile] = useState<TeacherProfile | null>(null);
  const [meetings, setMeetings] = useState<ZoomMeeting[]>([]);
  const [loading, setLoading] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isMeetingDialogOpen, setIsMeetingDialogOpen] = useState(false);
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  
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
        publishedCourses: fetchedCourses.filter((course: Course) => course.status === "published").length
      });
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await fetch(`/api/teachers/${teacherId}`);
      if (!response.ok) throw new Error('Failed to fetch profile');
      
      const profileData = await response.json();
      setProfile(profileData);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const fetchMeetings = async () => {
    try {
      const response = await fetch('/api/zoom/meetings?type=upcoming');
      if (response.ok) {
        const data = await response.json();
        setMeetings(data.meetings || []);
      }
    } catch (error) {
      console.error("Error fetching meetings:", error);
    }
  };

  const handleCreateInstantMeeting = async (topic: string) => {
    setLoading(true);
    try {
      const response = await fetch('/api/zoom/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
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

      if (!response.ok) throw new Error('Failed to create meeting');
      
      const meeting = await response.json();
      setMeetings(prev => [...prev, meeting]);
      
      // Open meeting in new tab
      window.open(meeting.start_url, '_blank');
      
      alert(`Instant meeting created! Students can join at: ${meeting.join_url}`);
    } catch (error) {
      console.error("Error creating meeting:", error);
      alert("Failed to create meeting. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleMeeting = async (topic: string, startTime: string, duration: number) => {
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
      setMeetings(prev => [...prev, meeting]);
      
      alert(`Meeting scheduled successfully! Join URL: ${meeting.join_url}`);
    } catch (error) {
      console.error("Error scheduling meeting:", error);
      alert("Failed to schedule meeting. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || !profile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Professional Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 mb-8 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative">
            <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
              <AvatarImage src={profile.image} alt={profile.name} />
              <AvatarFallback className="text-2xl bg-white text-gray-700">
                {profile.name?.charAt(0) || "T"}
              </AvatarFallback>
            </Avatar>
            {profile.isVerified && (
              <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-1">
                <Award className="h-4 w-4 text-white" />
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">{profile.name}</h1>
              <div className="flex items-center bg-yellow-500 px-2 py-1 rounded text-sm">
                <Star className="h-4 w-4 mr-1" />
                {profile.rating.toFixed(1)}
              </div>
            </div>
            
            <p className="text-blue-100 mb-3 max-w-2xl">{profile.bio || "UPSC Coach & Subject Expert"}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {profile.specialization.slice(0, 3).map((spec, index) => (
                <Badge key={index} variant="secondary" className="bg-white/20 text-white border-white/30">
                  {spec}
                </Badge>
              ))}
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {profile.totalStudents || stats.totalStudents} Students
              </div>
              <div className="flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                {stats.totalCourses} Courses
              </div>
              <div className="flex items-center gap-1">
                <GraduationCap className="h-4 w-4" />
                {profile.experience || "5+"} Years Experience
              </div>
              {profile.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <Dialog open={isProfileDialogOpen} onOpenChange={setIsProfileDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="secondary" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Update Your Profile</DialogTitle>
                  <DialogDescription>
                    Update your profile information. Changes will be reflected across the platform.
                  </DialogDescription>
                </DialogHeader>
                
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Full Name</Label>
                      <Input
                        value={profile.name}
                        onChange={(e) => setProfile(prev => prev ? {...prev, name: e.target.value} : null)}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <Label>Phone</Label>
                      <Input
                        value={profile.phone}
                        onChange={(e) => setProfile(prev => prev ? {...prev, phone: e.target.value} : null)}
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label>Bio</Label>
                    <Textarea
                      value={profile.bio}
                      onChange={(e) => setProfile(prev => prev ? {...prev, bio: e.target.value} : null)}
                      placeholder="Tell students about yourself..."
                      rows={3}
                    />
                  </div>
                  
                  <div>
                    <Label>Location</Label>
                    <Input
                      value={profile.location}
                      onChange={(e) => setProfile(prev => prev ? {...prev, location: e.target.value} : null)}
                      placeholder="Your city, state"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button type="button" onClick={() => setIsProfileDialogOpen(false)} variant="outline">
                      Cancel
                    </Button>
                    <Button type="button" onClick={() => {
                      // Handle profile update
                      setIsProfileDialogOpen(false);
                      alert("Profile update functionality will be implemented");
                    }}>
                      Save Changes
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Courses</p>
                <p className="text-2xl font-bold">{stats.totalCourses}</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Students</p>
                <p className="text-2xl font-bold">{stats.totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
              </div>
              <IndianRupee className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Published Courses</p>
                <p className="text-2xl font-bold">{stats.publishedCourses}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PlusCircle className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/dashboard/teacher/create-course">
                  <Button className="w-full justify-start" size="lg">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Create New Course
                  </Button>
                </Link>
                
                <Button 
                  className="w-full justify-start" 
                  size="lg" 
                  variant="outline"
                  onClick={() => handleCreateInstantMeeting("Quick Class Session")}
                  disabled={loading}
                >
                  <Video className="h-4 w-4 mr-2" />
                  Start Instant Meeting
                </Button>
                
                <Dialog open={isMeetingDialogOpen} onOpenChange={setIsMeetingDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full justify-start" size="lg" variant="outline">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Meeting
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Schedule a Meeting</DialogTitle>
                      <DialogDescription>
                        Create a scheduled Zoom meeting for your students.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const formData = new FormData(e.currentTarget);
                      const topic = formData.get('topic') as string;
                      const startTime = formData.get('startTime') as string;
                      const duration = parseInt(formData.get('duration') as string);
                      
                      handleScheduleMeeting(topic, startTime, duration);
                      setIsMeetingDialogOpen(false);
                    }} className="space-y-4">
                      <div>
                        <Label htmlFor="topic">Meeting Topic</Label>
                        <Input name="topic" placeholder="e.g., History Revision Class" required />
                      </div>
                      
                      <div>
                        <Label htmlFor="startTime">Start Time</Label>
                        <Input name="startTime" type="datetime-local" required />
                      </div>
                      
                      <div>
                        <Label htmlFor="duration">Duration (minutes)</Label>
                        <Select name="duration" defaultValue="60">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                            <SelectItem value="90">1.5 hours</SelectItem>
                            <SelectItem value="120">2 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsMeetingDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                          Schedule Meeting
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courses.slice(0, 3).map((course) => (
                    <div key={course.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{course.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {course.enrolledCount} students enrolled
                        </p>
                      </div>
                      <Badge variant={course.status === "published" ? "default" : "secondary"}>
                        {course.status}
                      </Badge>
                    </div>
                  ))}
                  
                  {courses.length === 0 && (
                    <p className="text-center text-muted-foreground py-4">
                      No courses created yet. Start by creating your first course!
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Courses Tab */}
        <TabsContent value="courses" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">My Courses</h2>
            <Link href="/courses/create">
              <Button>
                <PlusCircle className="h-4 w-4 mr-2" />
                Create Course
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="overflow-hidden">
                <div className="aspect-video relative bg-muted">
                  {course.image ? (
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <BookOpen className="h-12 w-12 text-muted-foreground" />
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
                    <Link href={`/courses/${course.id}`}>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </Link>
                    <Link href={`/dashboard/teacher/courses/${course.id}/edit`}>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Meetings Tab */}
        <TabsContent value="meetings" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Zoom Meetings</h2>
            <div className="flex gap-2">
              <Button onClick={() => handleCreateInstantMeeting("Quick Class")} disabled={loading}>
                <Video className="h-4 w-4 mr-2" />
                Instant Meeting
              </Button>
              <Button variant="outline" onClick={() => setIsMeetingDialogOpen(true)}>
                <Calendar className="h-4 w-4 mr-2" />
                Schedule Meeting
              </Button>
            </div>
          </div>
          
          <div className="grid gap-4">
            {meetings.map((meeting) => (
              <Card key={meeting.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold">{meeting.topic}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(meeting.start_time).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {meeting.duration} min
                        </div>
                        <Badge variant={meeting.status === "waiting" ? "secondary" : "default"}>
                          {meeting.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => window.open(meeting.start_url, '_blank')}
                      >
                        Start Meeting
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          navigator.clipboard.writeText(meeting.join_url);
                          alert("Join URL copied to clipboard!");
                        }}
                      >
                        Copy Join URL
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {meetings.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Video className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No meetings scheduled yet.</p>
                  <p className="text-sm text-muted-foreground">Create instant or scheduled meetings for your students.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Analytics & Insights</h2>
            <Badge variant="outline" className="text-sm">
              Data updated real-time
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      ₹{stats.totalRevenue.toLocaleString()}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      From {stats.totalCourses} courses
                    </p>
                  </div>
                  <IndianRupee className="h-8 w-8 text-green-600" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Student Engagement</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {((stats.totalStudents / Math.max(stats.totalCourses, 1)) || 0).toFixed(1)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Avg. students per course
                    </p>
                  </div>
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Course Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-purple-600">
                      {stats.totalCourses > 0 ? ((stats.publishedCourses / stats.totalCourses) * 100).toFixed(0) : 0}%
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Published courses
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Teacher Rating</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-yellow-600">
                      {profile?.rating.toFixed(1) || "0.0"}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Overall rating
                    </p>
                  </div>
                  <Star className="h-8 w-8 text-yellow-600 fill-current" />
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest actions on the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courses.slice(0, 3).map((course, index) => (
                    <div key={course.id} className="flex items-center gap-3 p-2 rounded-lg border">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{course.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {course.enrolledCount} students enrolled
                        </p>
                      </div>
                      <Badge variant={course.status === "published" ? "default" : "secondary"}>
                        {course.status}
                      </Badge>
                    </div>
                  ))}
                  
                  {courses.length === 0 && (
                    <div className="text-center py-8">
                      <BookOpen className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">No courses created yet</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Course Performance</CardTitle>
                <CardDescription>How your courses are performing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {courses.sort((a, b) => b.enrolledCount - a.enrolledCount).slice(0, 3).map((course) => (
                    <div key={course.id} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{course.title}</span>
                        <span className="text-muted-foreground">{course.enrolledCount} students</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ 
                            width: `${Math.min((course.enrolledCount / Math.max(...courses.map(c => c.enrolledCount), 1)) * 100, 100)}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                  
                  {courses.length === 0 && (
                    <div className="text-center py-8">
                      <BarChart3 className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">No performance data available</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Professional Information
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
                          const response = await fetch(`/api/teachers/${params.id}`, {
                            method: 'PATCH',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(profileData),
                          });
                          
                          if (response.ok) {
                            const updatedProfile = await response.json();
                            setProfile(updatedProfile);
                            setIsEditingProfile(false);
                            alert('Profile updated successfully! Changes will be reflected across the platform.');
                          } else {
                            throw new Error('Failed to update profile');
                          }
                        } catch (error) {
                          console.error('Error updating profile:', error);
                          alert('Failed to update profile. Please try again.');
                        } finally {
                          setLoading(false);
                        }
                      }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="edit-name">Full Name</Label>
                          <Input id="edit-name" name="name" defaultValue={profile.name} required />
                        </div>
                        <div>
                          <Label htmlFor="edit-phone">Phone</Label>
                          <Input id="edit-phone" name="phone" defaultValue={profile.phone || ''} />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="edit-location">Location</Label>
                        <Input id="edit-location" name="location" defaultValue={profile.location || ''} />
                      </div>
                      
                      <div>
                        <Label htmlFor="edit-bio">Bio</Label>
                        <Textarea id="edit-bio" name="bio" defaultValue={profile.bio || ''} rows={3} />
                      </div>
                      
                      <div>
                        <Label htmlFor="edit-experience">Experience</Label>
                        <Textarea id="edit-experience" name="experience" defaultValue={profile.experience || ''} rows={2} />
                      </div>
                      
                      <div className="flex gap-2">
                        <Button type="submit" disabled={loading}>
                          <Save className="h-4 w-4 mr-2" />
                          {loading ? 'Updating...' : 'Save Changes'}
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
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm font-medium">Full Name</Label>
                          <p className="text-sm text-muted-foreground">{profile.name}</p>
                        </div>
                        <div>
                          <Label className="text-sm font-medium">Email</Label>
                          <p className="text-sm text-muted-foreground">{profile.email}</p>
                        </div>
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
                        <Label className="text-sm font-medium">Bio</Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          {profile.bio || "No bio provided yet."}
                        </p>
                      </div>
                      
                      <div>
                        <Label className="text-sm font-medium">Experience</Label>
                        <p className="text-sm text-muted-foreground mt-1">
                          {profile.experience || "Experience not specified"}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Qualifications & Specializations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Qualifications</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.qualifications.length > 0 ? (
                        profile.qualifications.map((qual, index) => (
                          <Badge key={index} variant="secondary">{qual}</Badge>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">No qualifications added yet.</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Specializations</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.specialization.length > 0 ? (
                        profile.specialization.map((spec, index) => (
                          <Badge key={index} variant="outline">{spec}</Badge>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">No specializations added yet.</p>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <Label className="text-sm font-medium">Languages</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.languages.map((lang, index) => (
                        <Badge key={index} variant="outline">{lang}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Profile Stats */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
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
                    <span className="font-medium">{profile.totalStudents || stats.totalStudents}</span>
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
              
              <Card>
                <CardHeader>
                  <CardTitle>Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  {profile.achievements.length > 0 ? (
                    <div className="space-y-2">
                      {profile.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <Award className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No achievements added yet.</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
