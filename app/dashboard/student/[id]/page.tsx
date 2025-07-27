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
  ExternalLink
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import Image from "next/image";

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

  // Helper function to copy URL with visual feedback
  const copyToClipboard = async (text: string, meetingId: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedUrls(prev => new Set([...prev, meetingId]));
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
      alert('Failed to copy URL to clipboard');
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
      // Mock data for now - replace with actual API call
      const mockCourses: Course[] = [
        {
          id: "1",
          title: "UPSC Prelims Complete Course 2025",
          description: "Comprehensive preparation for UPSC Civil Services Preliminary Examination",
          category: "prelims",
          image: "/courses/upsc-prelims.jpg",
          price: 15000,
          progress: 65,
          teacherName: "Dr. Rajesh Kumar",
          totalClasses: 120,
          completedClasses: 78,
          nextClass: {
            date: "2025-07-26",
            time: "19:00",
            topic: "Modern Indian History - Freedom Struggle"
          }
        },
        {
          id: "2",
          title: "Current Affairs & GS Paper-1",
          description: "Daily current affairs and General Studies Paper-1 preparation",
          category: "current-affairs",
          image: "/courses/current-affairs.jpg",
          price: 8000,
          progress: 40,
          teacherName: "Ms. Priya Sharma",
          totalClasses: 60,
          completedClasses: 24,
          nextClass: {
            date: "2025-07-25",
            time: "18:00",
            topic: "Weekly Current Affairs Discussion"
          }
        }
      ];
      
      setEnrolledCourses(mockCourses);
      
      // Calculate stats
      const totalCourses = mockCourses.length;
      const completedCourses = mockCourses.filter(course => course.progress >= 90).length;
      const averageProgress = mockCourses.reduce((acc, course) => acc + course.progress, 0) / totalCourses;
      const totalHours = mockCourses.reduce((acc, course) => acc + course.completedClasses * 2, 0);
      
      setStats({
        totalCourses,
        completedCourses,
        totalHours,
        averageProgress: Math.round(averageProgress),
        certificates: completedCourses,
        upcomingClasses: mockCourses.filter(course => course.nextClass).length
      });
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching enrolled courses:", error);
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Student Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-8 mb-8 text-white">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          <Avatar className="h-20 w-20 border-4 border-white shadow-lg">
            <AvatarImage src={session?.user?.image || ""} alt={session?.user?.name || ""} />
            <AvatarFallback className="text-xl bg-white text-gray-700">
              {session?.user?.name?.charAt(0) || "S"}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">Welcome back, {session?.user?.name?.split(' ')[0]}!</h1>
            <p className="text-blue-100 mb-4">Continue your UPSC preparation journey</p>
            
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-1">
                <BookOpen className="h-4 w-4" />
                {stats.totalCourses} Courses Enrolled
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {stats.totalHours} Hours Studied
              </div>
              <div className="flex items-center gap-1">
                <Trophy className="h-4 w-4" />
                {stats.certificates} Certificates
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold">{stats.averageProgress}%</div>
            <p className="text-sm text-blue-100">Average Progress</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Enrolled Courses</p>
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
                <p className="text-sm font-medium text-muted-foreground">Study Hours</p>
                <p className="text-2xl font-bold">{stats.totalHours}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Certificates</p>
                <p className="text-2xl font-bold">{stats.certificates}</p>
              </div>
              <Award className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Upcoming Classes</p>
                <p className="text-2xl font-bold">{stats.upcomingClasses}</p>
              </div>
              <Calendar className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">My Courses</TabsTrigger>
          <TabsTrigger value="meetings">Meetings</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Current Courses */}
            <Card>
              <CardHeader>
                <CardTitle>Continue Learning</CardTitle>
                <CardDescription>Pick up where you left off</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {enrolledCourses.slice(0, 2).map((course) => (
                  <div key={course.id} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="relative w-16 h-16 bg-muted rounded-lg overflow-hidden">
                      {course.image ? (
                        <Image
                          src={course.image}
                          alt={course.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <BookOpen className="h-6 w-6 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-sm line-clamp-1">{course.title}</h3>
                      <p className="text-xs text-muted-foreground">By {course.teacherName}</p>
                      <div className="mt-2">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span>{course.progress}% Complete</span>
                          <span>{course.completedClasses}/{course.totalClasses} classes</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    </div>
                    
                    <Button size="sm" className="shrink-0">
                      <Play className="h-4 w-4 mr-1" />
                      Continue
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Upcoming Classes */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Classes</CardTitle>
                <CardDescription>Don't miss your scheduled sessions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {enrolledCourses
                  .filter(course => course.nextClass)
                  .map((course) => (
                    <div key={course.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">
                          {new Date(course.nextClass!.date).getDate()}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(course.nextClass!.date).toLocaleDateString('en-US', { month: 'short' })}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="font-medium text-sm">{course.nextClass!.topic}</h3>
                        <p className="text-xs text-muted-foreground">{course.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Clock className="h-3 w-3" />
                          <span className="text-xs">{course.nextClass!.time}</span>
                        </div>
                      </div>
                      
                      <Button variant="outline" size="sm">
                        <Video className="h-4 w-4 mr-1" />
                        Join
                      </Button>
                    </div>
                  ))
                }
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* My Courses Tab */}
        <TabsContent value="courses" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">My Courses</h2>
            <Link href="/courses">
              <Button variant="outline">Browse More Courses</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map((course) => (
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
                    <Badge className="bg-primary text-primary-foreground">
                      {course.progress}% Complete
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">By {course.teacherName}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-xs">
                      <span>Progress</span>
                      <span>{course.completedClasses}/{course.totalClasses} classes</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button className="flex-1" size="sm">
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
        <TabsContent value="meetings" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Course Meetings</h2>
            <Badge variant="outline">
              {meetings.filter(m => m.status === 'scheduled').length} Upcoming
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {meetings.length > 0 ? (
              meetings.map((meeting) => (
                <Card key={meeting.id} className="border-l-4 border-l-blue-600">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex-shrink-0">
                            {meeting.course?.image ? (
                              <Image
                                src={meeting.course.image}
                                alt={meeting.course.title}
                                width={48}
                                height={48}
                                className="rounded-lg object-cover"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                                <BookOpen className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{meeting.topic}</h3>
                            <p className="text-sm text-muted-foreground">
                              {meeting.course?.title || meeting.courseTitle}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              by {meeting.teacherName}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(meeting.scheduledAt).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {new Date(meeting.scheduledAt).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })} ({meeting.duration} min)
                          </div>
                          <Badge 
                            variant={
                              meeting.status === 'live' ? 'default' : 
                              meeting.status === 'scheduled' ? 'secondary' : 
                              'outline'
                            }
                          >
                            {meeting.status === 'live' ? '🔴 Live Now' : 
                             meeting.status === 'scheduled' ? '📅 Scheduled' : 
                             '✅ Completed'}
                          </Badge>
                        </div>

                        {meeting.description && (
                          <p className="text-sm text-muted-foreground mb-4">
                            {meeting.description}
                          </p>
                        )}
                      </div>
                      
                      <div className="flex flex-col gap-2 min-w-[140px]">
                        {meeting.status === 'live' && (
                          <Button
                            size="sm"
                            className="bg-red-600 hover:bg-red-700"
                            onClick={() => window.open(meeting.zoomData.join_url, '_blank')}
                          >
                            <Video className="h-4 w-4 mr-2" />
                            Join Live
                          </Button>
                        )}
                        
                        {meeting.status === 'scheduled' && (
                          <Button
                            size="sm"
                            onClick={() => window.open(meeting.zoomData.join_url, '_blank')}
                          >
                            <Video className="h-4 w-4 mr-2" />
                            Join Meeting
                          </Button>
                        )}
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(meeting.zoomData.join_url, meeting.id)}
                        >
                          {copiedUrls.has(meeting.id) ? (
                            <>
                              <Check className="h-4 w-4 mr-2 text-green-600" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4 mr-2" />
                              Copy Link
                            </>
                          )}
                        </Button>
                        
                        {meeting.zoomData.password && (
                          <div className="text-xs text-muted-foreground mt-2">
                            <strong>Password:</strong> {meeting.zoomData.password}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Video className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No meetings scheduled</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Your teachers will schedule meetings for your enrolled courses.
                  </p>
                  <div className="text-xs text-muted-foreground bg-blue-50 p-3 rounded-lg">
                    <p>💡 <strong>Tip:</strong> Meetings will appear here automatically when teachers schedule them for your enrolled courses.</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Payment History</h2>
            <Badge variant="outline">
              {payments.length} Transaction{payments.length !== 1 ? 's' : ''}
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {payments.length > 0 ? (
              payments.map((payment) => (
                <Card key={payment.id} className="border-l-4 border-l-green-600">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex-shrink-0">
                            {payment.course?.image ? (
                              <Image
                                src={payment.course.image}
                                alt={payment.course.title}
                                width={48}
                                height={48}
                                className="rounded-lg object-cover"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                                <BookOpen className="h-6 w-6 text-muted-foreground" />
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">
                              {payment.course?.title || payment.courseTitle}
                            </h3>
                            <p className="text-sm text-muted-foreground capitalize">
                              {payment.course?.category?.replace('-', ' ') || 'Course Enrollment'}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(payment.completedAt).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {new Date(payment.completedAt).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </div>
                          <Badge variant="default" className="bg-green-600">
                            ✅ {payment.status === 'completed' ? 'Completed' : payment.status}
                          </Badge>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-3 text-sm">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <span className="text-muted-foreground">Payment ID:</span>
                              <p className="font-mono text-xs">{payment.paymentId}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Order ID:</span>
                              <p className="font-mono text-xs">{payment.orderId}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600 mb-1">
                          ₹{payment.amount.toLocaleString()}
                        </div>
                        <p className="text-sm text-muted-foreground">{payment.currency}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-2"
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
                            alert('Receipt copied to clipboard!');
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
              <Card>
                <CardContent className="p-8 text-center">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full">
                    <span className="text-2xl">💳</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No payments yet</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Your payment history will appear here after you enroll in courses.
                  </p>
                  <div className="text-xs text-muted-foreground bg-blue-50 p-3 rounded-lg">
                    <p>💡 <strong>Secure Payments:</strong> All payments are processed securely through Razorpay with 256-bit SSL encryption.</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {payments.length > 0 && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-bold">₹</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-blue-900 mb-1">Payment Summary</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-blue-700">Total Paid:</span>
                        <p className="font-bold text-blue-900">
                          ₹{payments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <span className="text-blue-700">Courses Purchased:</span>
                        <p className="font-bold text-blue-900">{payments.length}</p>
                      </div>
                      <div>
                        <span className="text-blue-700">Payment Method:</span>
                        <p className="font-bold text-blue-900">Razorpay (Secure)</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Schedule</CardTitle>
              <CardDescription>Your upcoming classes and study sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">Schedule feature coming soon!</p>
                <p className="text-sm text-muted-foreground">View and manage your class schedule</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Progress Tab */}
        <TabsContent value="progress" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Overall Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-primary mb-2">{stats.averageProgress}%</div>
                  <p className="text-muted-foreground">Average completion across all courses</p>
                </div>
                
                <div className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <div key={course.id}>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="line-clamp-1">{course.title}</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Trophy className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No achievements yet</p>
                  <p className="text-sm text-muted-foreground">Complete courses to earn certificates</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Study Materials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Access PDFs, notes, and study guides</p>
                <Button className="w-full mt-4" variant="outline">
                  View Materials
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Practice Tests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Take mock tests and quizzes</p>
                <Button className="w-full mt-4" variant="outline">
                  Start Practice
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Stay updated with announcements</p>
                <Button className="w-full mt-4" variant="outline">
                  View All
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
