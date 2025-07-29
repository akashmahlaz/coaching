"use client";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Star, Play, Award, Clock, TrendingUp, CheckCircle, Video, MessageCircle, BookOpen, Calendar, IndianRupee, User, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { FloatingActionButtonClient } from "@/components/ui/floating-action-button-client";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <LatestCoursesSection />
      <FacultyPanel />
      <TestimonialsSection />
    </div>
  );
}

function HeroSection() {
  const [isLoading, setIsLoading] = useState(true);
  const [registrationProgress] = useState(33);
  const [latestCourse, setLatestCourse] = useState<any>(null);
  const { data: session } = useSession();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    fetchLatestCourse();
    return () => clearTimeout(timer);
  }, []);

  const fetchLatestCourse = async () => {
    try {
      const response = await fetch('/api/courses?limit=1&sort=createdAt&order=desc');
      if (response.ok) {
        const data = await response.json();
        console.log('Latest course data:', data); // Debug log
        if (data.length > 0) {
          // Handle both _id and id fields from MongoDB
          const course = data[0];
          course.id = course.id || course._id;
          console.log('Course with ID:', course); // Debug log
          setLatestCourse(course);
        }
      }
    } catch (error) {
      console.error('Error fetching latest course:', error);
    }
  };

  const recentUsers = [
    { name: "Sarah J.", image: "https://images.unsplash.com/photo-1667655861998-46fe4c29a4cf?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Sahil R.", image: "https://images.unsplash.com/photo-1495995424756-6a5a3f9e7543?q=80&w=2076&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Jassy C.", image: "https://images.unsplash.com/photo-1592085550638-e6bc180a731e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Rahul L.", image: "https://images.unsplash.com/photo-1648577735298-385ccb9755c0?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  ];

  return (
    <TooltipProvider>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 dark:from-primary/10 dark:via-background dark:to-secondary/10">
        <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 dark:bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 dark:bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
        
        <div className="container relative mx-auto px-4 py-16 sm:py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit mx-auto lg:mx-0 animate-bounce">
                  🚀 Taught over 15,000 aspirants
                </Badge>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                  Pre-Foundation and Mentoring {" "}
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Classes</span>{" "}
                  by Anurag Kashyap Sir{" "}
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">(Ex Marine Officer)</span>
                </h1>
                
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Connect with your teacher now, build strong foundations for UPSC CSE journey. 
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-muted-foreground">Weekly live mentorship</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-muted-foreground">Personal Guidance</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-muted-foreground">24/7 Support</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all">
                  <Link href={latestCourse ? `/courses/${latestCourse.id || latestCourse._id}` : "/courses"}>
                    <Users className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                    Enroll Now
                  </Link>
                </Button>
                
                <Button asChild variant="outline" size="lg" className="h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base border-2 hover:bg-primary/5 hover:border-primary/30 transition-colors">
                  <Link href="/courses">
                    <Play className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                    All Courses
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t">
                <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="text-xl sm:text-2xl font-bold text-primary flex items-center justify-center">
                        {isLoading ? (
                          <Skeleton className="h-8 w-16" />
                        ) : (
                          <>
                            <AnimatedCounter end={15000} suffix="+" />
                            <TrendingUp className="h-3 sm:h-4 w-3 sm:w-4 ml-1 text-green-500" />
                          </>
                        )}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Total students successfully coached this year</p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="text-xs sm:text-sm text-muted-foreground">Students Taught</div>
                </div>
                
                <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="text-xl sm:text-2xl font-bold text-primary flex items-center justify-center">
                        {isLoading ? (
                          <Skeleton className="h-8 w-12" />
                        ) : (
                          <>
                            <AnimatedCounter end={11} suffix="+" />
                            <Award className="h-3 sm:h-4 w-3 sm:w-4 ml-1 text-orange-500" />
                          </>
                        )}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>11 years of experience in coaching across all subjects</p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="text-xs sm:text-sm text-muted-foreground">Year Experience</div>
                </div>
                
                <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="text-xl sm:text-2xl font-bold text-primary flex items-center justify-center">
                        {isLoading ? (
                          <Skeleton className="h-8 w-16" />
                        ) : (
                          <>
                            4.9
                            <Star className="h-3 sm:h-4 w-3 sm:w-4 ml-1 fill-yellow-400 text-yellow-400" />
                          </>
                        )}
                      </div>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Average rating from 10,000+ reviews</p>
                    </TooltipContent>
                  </Tooltip>
                  <div className="text-xs sm:text-sm text-muted-foreground">Average Rating</div>
                </div>
              </div>

              <Separator className="my-6" />

              <div className="space-y-4">
                <div className="flex items-center justify-center lg:justify-start space-x-3">
                  <div className="flex -space-x-2">
                    {recentUsers.map((user, index) => (
                      <Tooltip key={index}>
                        <TooltipTrigger asChild>
                          <Avatar className="w-16 h-16 border-2 border-background hover:scale-110 transition-transform cursor-pointer">
                            <AvatarImage src={user.image} alt={user.name} />
                            <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{user.name} joined recently</p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    +53 students joined this week
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mt-8 lg:mt-0">
              <Card className="bg-background/80 dark:bg-background/90 backdrop-blur-sm border-white shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105">
                <CardHeader className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="relative">
                      {isLoading ? (
                        <Skeleton className="w-16 h-16 rounded-full" />
                      ) : (
                        <Avatar className="w-52 h-52  object-fill border-2 border-primary/20">
                          <AvatarImage src="/ANURAGji.png" alt="Anurag Sir" />
                          <AvatarFallback>ANURAG KASHYAP</AvatarFallback>
                        </Avatar>
                      )}
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background animate-pulse"></div>
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{isLoading ? <Skeleton className="h-5 w-32" /> : "Anurag Sir"}</CardTitle>
                      <CardDescription>{isLoading ? <Skeleton className="h-4 w-20" /> : "UPSC Expert • 11 years exp"}</CardDescription>
                      <div className="flex items-center space-x-1 mt-2">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">4.9</span>
                        <span className="text-xs text-muted-foreground">(500+ reviews)</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">“Ethics and Integrity Class Lecture”</h4>
                    <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden">
                      {isLoading ? (
                        <Skeleton className="w-full h-full" />
                      ) : (
                        <iframe
                          width="100%"
                          height="100%"
                          src="https://www.youtube.com/embed/Uicv7t1gkBk?si=-zKskKba0iwBAYZY&autoplay=0"
                          title="YouTube video player"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                          className="rounded-lg w-full h-full"
                        ></iframe>
                      )}
                    </AspectRatio>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <h4 className="text-sm font-medium">Specializations</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>UPSC</span>
                        <span>95%</span>
                      </div>
                      <Progress value={95} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span>Ethics</span>
                        <span>88%</span>
                      </div>
                      <Progress value={88} className="h-2" />
                    </div>
                  </div>

                  <Separator />

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                     Book Introductory Session’ (Rs. 1200/-) 
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-gradient-to-r from-red-500 to-primary/80 text-primary-foreground rounded-lg p-2 sm:p-3 shadow-lg animate-pulse">
                <div className="text-sm sm:text-lg font-bold">Live</div>
                <div className="text-xs"> coaching now</div>
              </div>
              
              <div className="absolute  m-22 items-center-safe border-white bottom-2 sm:bottom-4 left-2 sm:left-4 bg-background rounded-lg p-2 sm:p-3 shadow-lg border hover:shadow-xl transition-shadow">
                <div className="flex  items-center space-x-2">
                  <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs sm:text-sm  font-medium">51 students online</span>
                </div>
              </div>

              <div className="absolute top-1/2 left-2 sm:left-4 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800 rounded-lg p-2 sm:p-3 shadow-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-3 sm:h-4 w-3 sm:w-4 text-green-500" />
                  <span className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-300">98% Success Rate</span>
                </div>
              </div>

              <FloatingActionButtonClient 
                session={session} 
                latestCourseId={latestCourse?.id || latestCourse?._id} 
              />
            </div>
          </div>
        </div>
      </section>
    </TooltipProvider>
  );
}

function LatestCoursesSection() {
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLatestCourses();
  }, []);

  const fetchLatestCourses = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/courses?limit=6&sort=createdAt&order=desc&status=published');
      if (response.ok) {
        const data = await response.json();
        console.log('Courses data:', data); // Debug log
        // Handle both _id and id fields from MongoDB
        const coursesWithIds = data.map((course: any) => ({
          ...course,
          id: course.id || course._id
        }));
        console.log('Courses with IDs:', coursesWithIds); // Debug log
        setCourses(coursesWithIds);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      // Fallback to sample courses if API fails
      setCourses([
        {
          id: 1,
          title: "Complete UPSC CSE Foundation Course 2025",
          description: "Comprehensive foundation course covering all subjects with expert guidance and study materials.",
          price: 15999,
          duration: "12 months",
          level: "UPSC CSE",
          category: "Foundation",
          totalClasses: 180,
          createdAt: new Date().toISOString(),
          teacher: { name: "Anurag Kashyap", image: "/ANURAGji.png" },
          enrollmentCount: 234
        },
        {
          id: 2,
          title: "UPSC Prelims Test Series 2025",
          description: "Intensive test series with detailed solutions and performance analysis for Prelims preparation.",
          price: 5999,
          duration: "6 months",
          level: "UPSC CSE",
          category: "Prelims",
          totalClasses: 50,
          createdAt: new Date().toISOString(),
          teacher: { name: "Gourav Maurya", image: "/logo.jpg" },
          enrollmentCount: 456
        },
        {
          id: 3,
          title: "Current Affairs Mastery Program",
          description: "Daily current affairs analysis with monthly magazines and weekly tests.",
          price: 3999,
          duration: "12 months",
          level: "UPSC CSE",
          category: "Current Affairs",
          totalClasses: 365,
          createdAt: new Date().toISOString(),
          teacher: { name: "Abhishek Tripathi", image: "/window.svg" },
          enrollmentCount: 789
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  return (
    <section className="py-16 container mx-auto px-4">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <BookOpen className="h-6 w-6 text-primary" />
          <h2 className="text-3xl sm:text-4xl font-bold">Latest Courses</h2>
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover our newest and most comprehensive UPSC preparation courses designed by expert faculty
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="overflow-hidden">
              <div className="aspect-video">
                <Skeleton className="w-full h-full" />
              </div>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <Skeleton className="h-6 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-8 w-24" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <Card key={course.id || course._id || index} className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 shadow-md">
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden">
                  {course.image ? (
                    <img 
                      src={course.image} 
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6">
                      <BookOpen className="h-12 w-12 text-primary/60 mb-3" />
                      <p className="text-sm text-muted-foreground font-medium">
                        {course.category} Course
                      </p>
                    </div>
                  )}
                </div>
                
                {/* New Badge */}
                {index < 3 && (
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-green-500 hover:bg-green-600 text-white shadow-lg animate-pulse">
                      🔥 New
                    </Badge>
                  </div>
                )}

                {/* Time Badge */}
                <div className="absolute top-3 right-3">
                  <Badge variant="secondary" className="bg-white/90 dark:bg-black/90 text-xs">
                    <Clock className="h-3 w-3 mr-1" />
                    {timeAgo(course.createdAt)}
                  </Badge>
                </div>

                {/* Price Badge */}
                <div className="absolute bottom-3 right-3">
                  <Badge className="bg-primary text-primary-foreground font-bold shadow-lg">
                    <IndianRupee className="h-3 w-3 mr-1" />
                    {course.price ? formatPrice(course.price).replace('₹', '') : 'Free'}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-lg leading-tight line-clamp-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>

                {/* Course Stats */}
                <div className="grid grid-cols-2 gap-4 py-3 border-t border-b border-border/50">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Video className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{course.totalClasses} Classes</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{course.level}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{course.enrollmentCount || 0} enrolled</span>
                  </div>
                </div>

                {/* Teacher Info */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={course.teacher?.image || course.teacher?.photo} alt={course.teacher?.name} />
                      <AvatarFallback className="bg-primary/10 text-primary text-xs">
                        {course.teacher?.name?.charAt(0) || 'T'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{course.teacher?.name || 'Expert Faculty'}</p>
                      <p className="text-xs text-muted-foreground">{course.category} Specialist</p>
                    </div>
                  </div>
                  
                  <Badge variant="outline" className="text-xs">
                    {course.category}
                  </Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <Button asChild className="flex-1 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all">
                    <Link href={`/courses/${course.id || course._id}`}>
                      <Users className="h-4 w-4 mr-2" />
                      Enroll Now
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="icon" className="hover:bg-primary/5">
                    <Link href={`/courses/${course.id || course._id}`}>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* View All Courses Button */}
      <div className="text-center mt-12">
        <Button asChild size="lg" variant="outline" className="hover:bg-primary hover:text-primary-foreground transition-colors">
          <Link href="/courses">
            View All Courses
            <ChevronRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function FacultyPanel() {
  const [faculty, setFaculty] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/faculty?limit=6'); // Show top 6 faculty on homepage
      if (response.ok) {
        const data = await response.json();
        setFaculty(data);
      }
    } catch (error) {
      console.error('Error fetching faculty:', error);
      // Fallback to static data if API fails
      setFaculty([
        {
          id: 1,
          name: "Anurag Kashyap(Ex-Marine Officer) ",
          specialization: ["History", "Current Affairs", "Ethics"],
          rating: 4.9,
          totalStudents: 2345,
          experience: "11 years",
          isVerified: true,
          image: "/ANURAGji.png"
        },
        {
          id: 2,
          name: "Gourav Maurya (M. Tech/ NIT) ",
          specialization: ["Polity", "Governance"],
          rating: 4.8,
          totalStudents: 1236,
          experience: "9 years",
          isVerified: false,
          image: "/logo.jpg"
        },
        {
          id: 3,
          name: "Abhishek Tripathi (IIT Kharagpur) ",
          specialization: ["CSAT", "Reading Comprehension"],
          rating: 4.7,
          totalStudents: 1108,
          experience: "10 years",
          isVerified: false,
          image: "/window.svg"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="py-16 container mx-auto px-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Our Faculty Panel  
          </CardTitle>
          <CardDescription>Ex-Officers/IITans/NITans </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Table>
              <TableCaption>Updated in real-time based on student feedback</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Coach</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead className="text-center">Rating</TableHead>
                  <TableHead className="text-center">Students</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {faculty.map((coach, index) => (
                  <TableRow key={coach.id || index}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <Avatar>
                          <AvatarImage src={coach.image || coach.photo} alt={coach.name} />
                          <AvatarFallback>{coach.name.split(' ').map((n: string) => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div>{coach.name}</div>
                          <div className="text-xs text-muted-foreground">{coach.experience}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {(coach.specialization || [coach.subject]).slice(0, 2).map((subject: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {subject}
                          </Badge>
                        ))}
                        {(coach.specialization || []).length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{(coach.specialization.length - 2)} more
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{coach.rating?.toFixed(1) || 'New'}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{coach.totalStudents || coach.students || 0}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={coach.isVerified ? "default" : "secondary"}>
                        {coach.isVerified ? "Active" : coach.status || "Coming Soon"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          
          <div className="mt-6 text-center">
            <Link href="/faculty">
              <Button variant="outline">
                View All Faculty
                <Users className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/testimonials?status=approved&limit=6');
      if (response.ok) {
        const data = await response.json();
        setTestimonials(data);
      }
    } catch (error) {
      console.error('Error fetching testimonials:', error);
      // Fallback to sample testimonials if API fails
      setTestimonials([
        {
          id: 1,
          content: "The coaching here transformed my UPSC preparation completely. The faculty's guidance was exceptional.",
          rating: 5,
          user: { name: "Priya Sharma", designation: "IAS Officer 2023" }
        },
        {
          id: 2,
          content: "Outstanding teaching methodology and personalized attention helped me crack UPSC in my first attempt.",
          rating: 5,
          user: { name: "Rajesh Kumar", designation: "IPS Officer 2023" }
        },
        {
          id: 3,
          content: "The comprehensive study material and regular tests were instrumental in my success.",
          rating: 5,
          user: { name: "Anjali Gupta", designation: "IFS Officer 2024" }
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="py-16 container mx-auto px-4">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <MessageCircle className="h-5 w-5" />
            What Our Students Say
          </CardTitle>
          <CardDescription>
            Success stories from our UPSC achievers
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <div className="flex items-center space-x-2">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2">
                          <Skeleton className="h-4 w-24" />
                          <Skeleton className="h-3 w-32" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <Card key={testimonial.id || index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-1">
                        {renderStars(testimonial.rating)}
                      </div>
                      
                      <blockquote className="text-sm italic text-muted-foreground leading-relaxed">
                        "{testimonial.content}"
                      </blockquote>
                      
                      <div className="flex items-center space-x-3 pt-2">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={testimonial.user?.image || testimonial.image} alt={testimonial.user?.name || testimonial.name} />
                          <AvatarFallback>
                            {(testimonial.user?.name || testimonial.name)?.charAt(0) || 'U'}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-sm">
                            {testimonial.user?.name || testimonial.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {testimonial.user?.designation || testimonial.position || 'UPSC Aspirant'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          
          {testimonials.length === 0 && !loading && (
            <div className="text-center py-8">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No testimonials available yet.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}