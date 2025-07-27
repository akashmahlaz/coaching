"use client";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Star, Play, Award, Clock, TrendingUp, CheckCircle, Video, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { useState, useEffect } from "react";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FacultyPanel />
    </div>
  );
}

function HeroSection() {
  const [isLoading, setIsLoading] = useState(true);
  const [registrationProgress] = useState(33);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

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
                  <Link href="/enroll-now">
                    <Users className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                    Enroll Now
                  </Link>
                </Button>
                
                <Button asChild variant="outline" size="lg" className="h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base border-2 hover:bg-primary/5 hover:border-primary/30 transition-colors">
                  <Link href="/Courses">
                    <Play className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                    Course Curriculum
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
                          src="https://www.youtube.com/embed/Uicv7t1gkBk?si=-zKskKba0iwBAYZY&autoplay=1"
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

              <FloatingActionButton />
            </div>
          </div>
        </div>
      </section>
    </TooltipProvider>
  );
}

function FacultyPanel() {
  const coachData = [
    {
      id: 1,
      name: "Anurag Kashyap(Ex-Marine Officer) ",
      subject: "History, Current Affairs and Ethics",
      rating: 4.9,
      students: 2345,
      hourlyRate: 65,
      experience: "11 years",
      status: "active",
      photo: "/ANURAGji.png"
    },
    {
      id: 2,
      name: "Gourav Maurya (M. Tech/ NIT) ",
      subject: "Polity and Governance",
      rating: 4.8,
      students: 1236,
      hourlyRate: 58,
      experience: "9 years",
      status: "coming soon",
      photo: "/logo.jpg"
    },
    {
      id: 3,
      name: "Abhishek Tripathi (IIT Kharagpur) ",
      subject: "CSAT Reading Comprehension",
      rating: 4.7,
      students: 1108,
      hourlyRate: 62,
      experience: "10 years",
      status: "coming soon",
      photo: "/window.svg"
    }
  ];
  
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
              {coachData.map((coach) => (
                <TableRow key={coach.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <Avatar>
                        <AvatarImage src={coach.photo} alt={coach.name} />
                        <AvatarFallback>{coach.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div>{coach.name}</div>
                        <div className="text-xs text-muted-foreground">{coach.experience}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{coach.subject}</Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{coach.rating}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline">{coach.students}</Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant={coach.status === "active" ? "default" : "secondary"}>
                      {coach.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}