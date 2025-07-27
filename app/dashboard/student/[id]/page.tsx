"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect, useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Users, 
  Clock, 
  Award, 
  TrendingUp,
  Calendar,
  Video,
  FileText,
  Star,
  Target,
  GraduationCap,
  Trophy,
  Bell,
  Play,
  Copy,
  Check,
  ExternalLink,
  Timer,
  BarChart,
  File,
  Book,
  Bookmark,
  CheckCircle,
  User,
  ShieldCheck
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";

interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  image?: string;
  price: number;
  progress: number;
  teacherName: string;
  totalClasses: number;
  completedClasses: number;
  nextClass?: {
    date: string;
    time: string;
    topic: string;
  };
}

interface Meeting {
  id: string;
  meetingId: string;
  courseId: string;
  courseTitle: string;
  teacherId: string;
  teacherName: string;
  topic: string;
  description: string;
  scheduledAt: string;
  duration: number;
  isInstant: boolean;
  zoomData: {
    join_url: string;
    start_url: string;
    password?: string;
    meeting_id: string;
  };
  status: 'scheduled' | 'live' | 'completed' | 'ended';
  course?: {
    id: string;
    title: string;
    image?: string;
  };
}

interface Payment {
  id: string;
  paymentId: string;
  orderId: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  currency: string;
  status: string;
  completedAt: string;
  course?: {
    id: string;
    title: string;
    image?: string;
    category: string;
  };
}

interface StudentStats {
  totalCourses: number;
  completedCourses: number;
  totalHours: number;
  averageProgress: number;
  certificates: number;
  upcomingClasses: number;
}

export default function StudentDashboard() {
  const { data: session, status } = useSession();
  const params = useParams();
  const studentId = params.id as string;
  
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedUrls, setCopiedUrls] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState<StudentStats>({
    totalCourses: 0,
    completedCourses: 0,
    totalHours: 0,
    averageProgress: 0,
    certificates: 0,
    upcomingClasses: 0
  });

  // Check if user is authorized
  useEffect(() => {
    if (status === "loading") return;
    if (!session || session.user?.role !== "STUDENT" || session.user?.id !== studentId) {
      redirect("/auth/signin");
    }
  }, [session, status, studentId]);

  // Fetch student's enrolled courses
  useEffect(() => {
    if (session?.user?.role === "STUDENT" && session.user.id === studentId) {
      fetchEnrolledCourses();
      fetchMeetings();
      fetchPayments();
    }
  }, [session, studentId]);

  // Auto-refresh meetings every 30 seconds when on meetings tab
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && session?.user?.role === "STUDENT") {
        fetchMeetings(); // Refresh when tab becomes visible
      }
    };

    if (session?.user?.role === "STUDENT" && session.user.id === studentId) {
      // Set up polling for meetings
      interval = setInterval(() => {
        fetchMeetings();
      }, 30000); // Refresh every 30 seconds

      // Refresh when user comes back to tab
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
      if (interval) clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [session, studentId]);

  // Helper function to copy URL with visual feedback
  const copyToClipboard = async (text: string, meetingId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedUrls(prev => new Set([...prev, meetingId]));
      toast.success("Meeting link copied to clipboard!", {
        description: "Share this link with others to let them join."
      });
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

  const fetchPayments = async () => {
    try {
      const response = await fetch(`/api/students/${studentId}/payments`);
      if (response.ok) {
        const fetchedPayments = await response.json();
        setPayments(Array.isArray(fetchedPayments) ? fetchedPayments : []);
      } else {
        console.warn("Failed to fetch payments:", response.status);
        setPayments([]);
      }
    } catch (error) {
      console.error("Error fetching payments:", error);
      setPayments([]);
    }
  };

  const fetchMeetings = async () => {
    try {
      const response = await fetch(`/api/students/${studentId}/meetings?type=upcoming`);
      if (response.ok) {
        const fetchedMeetings = await response.json();
        setMeetings(Array.isArray(fetchedMeetings) ? fetchedMeetings : []);
      } else {
        console.warn("Failed to fetch meetings:", response.status);
        setMeetings([]);
      }
    } catch (error) {
      console.error("Error fetching meetings:", error);
      setMeetings([]);
    }
  };

  const fetchEnrolledCourses = async () => {
    try {
      const response = await fetch(`/api/students/${studentId}/courses`);
      if (response.ok) {
        const fetchedCourses = await response.json();
        setEnrolledCourses(Array.isArray(fetchedCourses) ? fetchedCourses : []);
        
        // Calculate stats from real data
        const totalCourses = fetchedCourses.length;
        const completedCourses = fetchedCourses.filter((course: Course) => course.progress >= 90).length;
        const averageProgress = totalCourses > 0 
          ? fetchedCourses.reduce((acc: number, course: Course) => acc + course.progress, 0) / totalCourses 
          : 0;
        const totalHours = fetchedCourses.reduce((acc: number, course: Course) => acc + course.completedClasses * 2, 0);
        
        setStats({
          totalCourses,
          completedCourses,
          totalHours,
          averageProgress: Math.round(averageProgress),
          certificates: completedCourses,
          upcomingClasses: fetchedCourses.filter((course: Course) => course.nextClass).length
        });
      } else {
        console.warn("Failed to fetch enrolled courses:", response.status);
        setEnrolledCourses([]);
        setStats({
          totalCourses: 0,
          completedCourses: 0,
          totalHours: 0,
          averageProgress: 0,
          certificates: 0,
          upcomingClasses: 0
        });
      }
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching enrolled courses:", error);
      setEnrolledCourses([]);
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary mb-4"></div>
          <p className="text-muted-foreground">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl bg-background min-h-screen">
      {/* Student Header */}
      <div className="bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 mb-8 text-primary-foreground shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <div className="relative">
            <Avatar className="h-24 w-24 border-4 border-primary/30 shadow-xl">
              <AvatarImage src={session?.user?.image || ""} alt={session?.user?.name || ""} />
              <AvatarFallback className="text-2xl bg-background text-primary">
                {session?.user?.name?.charAt(0) || "S"}
              </AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-2 -right-2 bg-green-500 rounded-full p-1 border-2 border-background">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
          </div>
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {session?.user?.name?.split(' ')[0]}!</h1>
            <p className="text-primary/80 mb-4">Continue your UPSC preparation journey with Prudence IAS</p>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 bg-primary/20 px-3 py-1 rounded-full">
                <BookOpen className="h-4 w-4" />
                {stats.totalCourses} Courses Enrolled
              </div>
              <div className="flex items-center gap-2 bg-primary/20 px-3 py-1 rounded-full">
                <Clock className="h-4 w-4" />
                {stats.totalHours} Hours Studied
              </div>
              <div className="flex items-center gap-2 bg-primary/20 px-3 py-1 rounded-full">
                <Trophy className="h-4 w-4" />
                {stats.certificates} Certificates
              </div>
            </div>
          </div>
          
          <div className="relative bg-gradient-to-br from-primary/80 to-primary rounded-xl p-5 text-center shadow-lg">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-400 to-amber-500 text-foreground text-xs font-bold px-3 py-1 rounded-full">
              Average Progress
            </div>
            <div className="text-4xl font-bold text-background">{stats.averageProgress}%</div>
            <Progress 
              value={stats.averageProgress} 
              className="h-2 mt-3 bg-primary/30 [&>div]:bg-amber-400" 
            />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Enrolled Courses</p>
                <p className="text-3xl font-bold text-primary">{stats.totalCourses}</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-xl">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Study Hours</p>
                <p className="text-3xl font-bold text-primary">{stats.totalHours}</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-xl">
                <Clock className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Certificates</p>
                <p className="text-3xl font-bold text-primary">{stats.certificates}</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-xl">
                <Award className="h-8 w-8 text-amber-500 dark:text-amber-400" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Upcoming Classes</p>
                <p className="text-3xl font-bold text-primary">{stats.upcomingClasses}</p>
              </div>
              <div className="bg-primary/10 p-3 rounded-xl">
                <Calendar className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-7 gap-1 bg-muted p-1 rounded-xl">
          <TabsTrigger value="overview" className="py-3 rounded-xl">
            <BarChart className="h-4 w-4 mr-2" /> Overview
          </TabsTrigger>
          <TabsTrigger value="courses" className="py-3 rounded-xl">
            <Book className="h-4 w-4 mr-2" /> My Courses
          </TabsTrigger>
          <TabsTrigger value="meetings" className="py-3 rounded-xl">
            <Video className="h-4 w-4 mr-2" /> Meetings
          </TabsTrigger>
          <TabsTrigger value="payments" className="py-3 rounded-xl">
            <File className="h-4 w-4 mr-2" /> Payments
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Current Courses */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Continue Learning</CardTitle>
                    <CardDescription className="text-primary/80">Pick up where you left off</CardDescription>
                  </div>
                  <BookOpen className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {enrolledCourses.slice(0, 2).map((course) => (
                  <div key={course.id} className="flex items-center gap-4 p-6 hover:bg-muted/50 transition-colors border-b">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden border shadow-sm">
                      {course.image ? (
                        <Image
                          src={course.image}
                          alt={course.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full bg-muted">
                          <BookOpen className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-sm line-clamp-1">{course.title}</h3>
                      <p className="text-xs text-muted-foreground">By {course.teacherName}</p>
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-xs mb-1 text-muted-foreground">
                          <span>{course.progress}% Complete</span>
                          <span>{course.completedClasses}/{course.totalClasses} classes</span>
                        </div>
                        <Progress 
                          value={course.progress} 
                          className="h-2 bg-muted" 
                        />
                      </div>
                    </div>
                    
                    <Button className="shrink-0">
                      <Play className="h-4 w-4 mr-1" />
                      Continue
                    </Button>
                  </div>
                ))}
                <div className="p-4 text-center">
                  <Link href="/courses" className="text-primary hover:text-primary/80 text-sm font-medium flex items-center justify-center">
                    View all courses <ExternalLink className="h-4 w-4 ml-2" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Classes */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Upcoming Classes</CardTitle>
                    <CardDescription className="text-primary/80">Don't miss your scheduled sessions</CardDescription>
                  </div>
                  <Calendar className="h-6 w-6" />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                {enrolledCourses
                  .filter(course => course.nextClass)
                  .slice(0, 3)
                  .map((course) => (
                    <div key={course.id} className="flex items-center gap-4 p-6 hover:bg-muted/50 transition-colors border-b">
                      <div className="bg-muted rounded-xl p-3 text-center shadow-inner">
                        <div className="text-xl font-bold text-primary">
                          {new Date(course.nextClass!.date).getDate()}
                        </div>
                        <div className="text-xs font-medium text-muted-foreground">
                          {new Date(course.nextClass!.date).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground text-sm">{course.nextClass!.topic}</h3>
                        <p className="text-xs text-muted-foreground">{course.title}</p>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3 text-primary" />
                          <span>{course.nextClass!.time}</span>
                        </div>
                      </div>
                      
                      <Button variant="outline" size="sm">
                        <Video className="h-4 w-4 mr-1" />
                        Join
                      </Button>
                    </div>
                  ))
                }
                {enrolledCourses.filter(course => course.nextClass).length === 0 && (
                  <div className="p-6 text-center">
                    <Calendar className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No upcoming classes scheduled</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* My Courses Tab */}
        <TabsContent value="courses" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-foreground">My Courses</h2>
            <Link href="/courses">
              <Button variant="outline">
                Browse More Courses
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden border-0 shadow-lg rounded-2xl">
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
                  
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-primary text-primary-foreground shadow-md">
                      {course.progress}% Complete
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-5">
                  <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2">{course.title}</h3>
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <User className="h-4 w-4 mr-1 text-primary" />
                    By {course.teacherName}
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Progress</span>
                      <span>{course.completedClasses}/{course.totalClasses} classes</span>
                    </div>
                    <Progress 
                      value={course.progress} 
                      className="h-2 bg-muted" 
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button className="flex-1">
                      <Play className="h-4 w-4 mr-1" />
                      Continue
                    </Button>
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Meetings Tab */}
        <TabsContent value="meetings" className="space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">Course Meetings</h2>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Badge variant="outline" className="text-primary text-xs sm:text-sm">
                {meetings.filter(m => m.status === 'scheduled').length} Upcoming
              </Badge>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={fetchMeetings}
                disabled={loading}
                className="flex-1 sm:flex-none text-xs sm:text-sm"
              >
                <Timer className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                {loading ? 'Refreshing...' : 'Refresh'}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {meetings.length > 0 ? (
              meetings.map((meeting) => (
                <Card 
                  key={meeting.id} 
                  className={`border-l-4 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg ${
                    meeting.status === 'live' ? 'border-red-500 bg-red-500/10' : 
                    meeting.status === 'scheduled' ? 'border-primary' : 'border-muted-foreground/20'
                  }`}
                >
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex flex-col gap-4 sm:gap-6">
                      <div className="flex-1">
                        <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                          <div className="flex-shrink-0">
                            {meeting.course?.image ? (
                              <Image
                                src={meeting.course.image}
                                alt={meeting.course.title}
                                width={48}
                                height={48}
                                className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl object-cover border shadow-sm"
                              />
                            ) : (
                              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-muted rounded-lg sm:rounded-xl flex items-center justify-center border shadow-sm">
                                <BookOpen className="h-4 w-4 sm:h-6 sm:w-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-base sm:text-lg lg:text-xl text-foreground line-clamp-1">{meeting.topic}</h3>
                            <p className="text-xs sm:text-sm text-muted-foreground truncate">
                              {meeting.course?.title || meeting.courseTitle}
                            </p>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                              by {meeting.teacherName}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                          <div className="flex items-center gap-1 sm:gap-2 bg-muted px-2 sm:px-3 py-1 rounded-full">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                            <span className="whitespace-nowrap">
                              {new Date(meeting.scheduledAt).toLocaleDateString('en-US', {
                                weekday: 'short',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 sm:gap-2 bg-muted px-2 sm:px-3 py-1 rounded-full">
                            <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                            <span className="whitespace-nowrap">
                              {new Date(meeting.scheduledAt).toLocaleTimeString('en-US', {
                                hour: '2-digit',
                                minute: '2-digit'
                              })} ({meeting.duration}min)
                            </span>
                          </div>
                          <Badge 
                            variant={meeting.status === 'live' ? 'destructive' : 
                                    meeting.status === 'scheduled' ? 'default' : 
                                    'outline'}
                            className={`text-xs ${meeting.status === 'live' ? 'animate-pulse' : ''}`}
                          >
                            {meeting.status === 'live' ? '🔴 Live' : 
                             meeting.status === 'scheduled' ? '📅 Scheduled' : 
                             '✅ Completed'}
                          </Badge>
                        </div>

                        {meeting.description && (
                          <div className="bg-muted p-3 sm:p-4 rounded-lg mb-3 sm:mb-4">
                            <h4 className="font-medium text-foreground mb-2 text-sm sm:text-base">Meeting Description:</h4>
                            <p className="text-xs sm:text-sm text-muted-foreground">
                              {meeting.description}
                            </p>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto sm:min-w-[180px]">
                        {meeting.status === 'live' && (
                          <Button
                            size="sm"
                            className="bg-red-600 hover:bg-red-700 text-white shadow-lg text-xs sm:text-sm"
                            onClick={() => window.open(meeting.zoomData.join_url, '_blank')}
                          >
                            <Video className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Join Live Class</span>
                            <span className="sm:hidden">Join Live</span>
                          </Button>
                        )}
                        
                        {meeting.status === 'scheduled' && (
                          <Button
                            size="sm"
                            className="text-xs sm:text-sm"
                            onClick={() => window.open(meeting.zoomData.join_url, '_blank')}
                          >
                            <Video className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Join Meeting</span>
                            <span className="sm:hidden">Join</span>
                          </Button>
                        )}
                        
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs sm:text-sm"
                          onClick={() => copyToClipboard(meeting.zoomData.join_url, meeting.id)}
                        >
                          {copiedUrls.has(meeting.id) ? (
                            <>
                              <Check className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 text-green-600" />
                              <span className="hidden sm:inline">Copied!</span>
                              <span className="sm:hidden">✓</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                              <span className="hidden sm:inline">Copy Link</span>
                              <span className="sm:hidden">Copy</span>
                            </>
                          )}
                        </Button>
                        
                        {meeting.zoomData.password && (
                          <div className="mt-2 p-2 sm:p-3 bg-muted rounded-lg w-full sm:w-auto">
                            <div className="text-xs font-medium text-foreground mb-1">Meeting Password</div>
                            <div className="flex justify-between items-center gap-2">
                              <span className="font-mono text-xs sm:text-sm truncate">{meeting.zoomData.password}</span>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0"
                                onClick={() => {
                                  navigator.clipboard.writeText(meeting.zoomData.password || '');
                                  toast.success("Password copied to clipboard!");
                                }}
                              >
                                <Copy className="h-2 w-2 sm:h-3 sm:w-3" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <CardContent className="p-8 text-center">
                  <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Video className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">No meetings scheduled</h3>
                  <p className="text-muted-foreground mb-4">
                    Your teachers will schedule meetings for your enrolled courses.
                  </p>
                  <div className="bg-muted p-4 rounded-xl text-left max-w-md mx-auto">
                    <div className="flex items-start gap-2">
                      <div className="mt-1 bg-primary/10 p-1 rounded-full">
                        <Star className="h-4 w-4 text-primary" />
                      </div>
                      <p className="text-sm text-foreground">
                        <span className="font-medium">Tip:</span> Meetings will appear here automatically when teachers schedule them for your enrolled courses.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-foreground">Payment History</h2>
            <Badge variant="outline" className="text-green-600 dark:text-green-400">
              {payments.length} Transaction{payments.length !== 1 ? 's' : ''}
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {payments.length > 0 ? (
              payments.map((payment) => (
                <Card 
                  key={payment.id} 
                  className="border-l-4 border-green-500 rounded-2xl overflow-hidden shadow-lg"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-start justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="flex-shrink-0">
                            {payment.course?.image ? (
                              <Image
                                src={payment.course.image}
                                alt={payment.course.title}
                                width={56}
                                height={56}
                                className="rounded-xl object-cover border shadow-sm"
                              />
                            ) : (
                              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center border shadow-sm">
                                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-xl text-foreground">
                              {payment.course?.title || payment.courseTitle}
                            </h3>
                            <p className="text-sm text-muted-foreground capitalize">
                              {payment.course?.category?.replace('-', ' ') || 'Course Enrollment'}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-2 bg-muted px-3 py-1 rounded-full">
                            <Calendar className="h-4 w-4 text-primary" />
                            {new Date(payment.completedAt).toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric'
                            })}
                          </div>
                          <div className="flex items-center gap-2 bg-muted px-3 py-1 rounded-full">
                            <Clock className="h-4 w-4 text-primary" />
                            {new Date(payment.completedAt).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                          <Badge className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            {payment.status === 'completed' ? 'Completed' : payment.status}
                          </Badge>
                        </div>

                        <div className="bg-muted rounded-xl p-4 text-sm">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <span className="text-muted-foreground">Payment ID:</span>
                              <p className="font-mono text-sm text-foreground">{payment.paymentId}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Order ID:</span>
                              <p className="font-mono text-sm text-foreground">{payment.orderId}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right min-w-[180px]">
                        <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">
                          ₹{payment.amount.toLocaleString()}
                        </div>
                        <p className="text-sm text-muted-foreground">{payment.currency}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-3 text-green-600 dark:text-green-400"
                          onClick={() => {
                            // Generate a simple receipt
                            const receiptData = `
                              PRUDENCE IAS - PAYMENT RECEIPT
                              ================================
                              Course: ${payment.course?.title || payment.courseTitle}
                              Amount: ₹${payment.amount.toLocaleString()}
                              Payment ID: ${payment.paymentId}
                              Order ID: ${payment.orderId}
                              Date: ${new Date(payment.completedAt).toLocaleDateString()}
                              Status: ${payment.status}
                            `;
                            navigator.clipboard.writeText(receiptData);
                            toast.success("Receipt copied to clipboard!");
                          }}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy Receipt
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <CardContent className="p-8 text-center">
                  <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl">💳</span>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">No payments yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Your payment history will appear here after you enroll in courses.
                  </p>
                  <div className="bg-muted p-4 rounded-xl text-left max-w-md mx-auto">
                    <div className="flex items-start gap-2">
                      <div className="mt-1 bg-green-100 dark:bg-green-900/30 p-1 rounded-full">
                        <ShieldCheck className="h-4 w-4 text-green-600 dark:text-green-400" />
                      </div>
                      <p className="text-sm text-foreground">
                        <span className="font-medium">Secure Payments:</span> All payments are processed securely through Razorpay with 256-bit SSL encryption.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {payments.length > 0 && (
            <Card className="bg-muted border-0 shadow-lg rounded-2xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <div className="bg-primary p-2 rounded-lg">
                      <span className="text-primary-foreground text-lg font-bold">₹</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-lg mb-2">Payment Summary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="bg-background p-3 rounded-lg shadow-sm">
                        <span className="text-muted-foreground">Total Paid:</span>
                        <p className="font-bold text-foreground">
                          ₹{payments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-background p-3 rounded-lg shadow-sm">
                        <span className="text-muted-foreground">Courses Purchased:</span>
                        <p className="font-bold text-foreground">{payments.length}</p>
                      </div>
                      <div className="bg-background p-3 rounded-lg shadow-sm">
                        <span className="text-muted-foreground">Payment Method:</span>
                        <p className="font-bold text-foreground">Razorpay (Secure)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}