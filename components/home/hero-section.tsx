"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { FloatingActionButton } from "@/components/ui/floating-action-button"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useState, useEffect } from "react"
import { Search, Play, Star, Users, Award, Clock, TrendingUp, CheckCircle, Video, MessageCircle } from "lucide-react"

export default function HeroSection() {
  const [isLoading, setIsLoading] = useState(true)
  const [registrationProgress, setRegistrationProgress] = useState(33)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  const recentUsers = [
    { name: "Sarah J.", image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face" },
    { name: "Mike R.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face" },
    { name: "Emily C.", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face" },
    { name: "David L.", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" },
  ]

  return (
    <TooltipProvider>
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 dark:from-primary/10 dark:via-background dark:to-secondary/10">
      {/* Enhanced Background Pattern */}
      <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 dark:bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 dark:bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      <div className="container relative mx-auto px-4 py-16 sm:py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit mx-auto lg:mx-0 animate-bounce">
                🚀 Over 10,000+ Expert Coaches Available
              </Badge>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Find Your Perfect{" "}
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Coach</span>{" "}
                and Unlock Your{" "}
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Potential</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
                Connect with world-class coaches across academics, fitness, career development, 
                music, and more. Start your personalized learning journey today.
              </p>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-muted-foreground">Verified Coaches</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-muted-foreground">Money-back Guarantee</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm text-muted-foreground">24/7 Support</span>
                </div>
              </div>
            </div>

            {/* Enhanced Search Bar */}
            <div className="bg-background/80 dark:bg-background/90 backdrop-blur-sm border border-border dark:border-border/50 rounded-xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input 
                    placeholder="What do you want to learn? (e.g., Math, Guitar, Fitness)" 
                    className="pl-10 h-11 sm:h-12 text-base border-none bg-muted/50 dark:bg-muted/30 focus:bg-background dark:focus:bg-background"
                  />
                </div>
                <Button size="lg" className="h-11 sm:h-12 px-6 sm:px-8 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 dark:from-primary dark:to-primary/90">
                  Find Coaches
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-4 justify-center lg:justify-start">
                <span className="text-sm text-muted-foreground">Popular:</span>
                {["Mathematics", "Piano", "Yoga", "English", "Career Coaching"].map((tag) => (
                  <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-primary/10 hover:border-primary/30 transition-colors text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all">
                <Link href="/coaches">
                  <Users className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                  Browse All Coaches
                </Link>
              </Button>
              
              <Button asChild variant="outline" size="lg" className="h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base border-2 hover:bg-primary/5 hover:border-primary/30 transition-colors">
                <Link href="/how-it-works">
                  <Play className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                  How It Works
                </Link>
              </Button>
            </div>

            {/* Enhanced Stats with Animated Counters & Tooltips */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t">
              <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="text-xl sm:text-2xl font-bold text-primary flex items-center justify-center">
                      {isLoading ? (
                        <Skeleton className="h-8 w-16" />
                      ) : (
                        <>
                          <AnimatedCounter end={50000} suffix="+" />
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
                          <AnimatedCounter end={500} suffix="+" />
                          <Award className="h-3 sm:h-4 w-3 sm:w-4 ml-1 text-orange-500" />
                        </>
                      )}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Verified expert coaches across all subjects</p>
                  </TooltipContent>
                </Tooltip>
                <div className="text-xs sm:text-sm text-muted-foreground">Expert Coaches</div>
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

            {/* Recent Users with Avatars */}
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-start space-x-3">
                <div className="flex -space-x-2">
                  {recentUsers.map((user, index) => (
                    <Tooltip key={index}>
                      <TooltipTrigger asChild>
                        <Avatar className="w-8 h-8 border-2 border-background hover:scale-110 transition-transform cursor-pointer">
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
                  +200 students joined this week
                </span>
              </div>

              {/* Progress Bar for Registration */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Complete your profile</span>
                  <span className="text-primary font-medium">{registrationProgress}%</span>
                </div>
                <Progress value={registrationProgress} className="h-2" />
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced with Multiple Components */}
          <div className="relative mt-8 lg:mt-0">
            {/* Featured Coach Card */}
            <Card className="bg-background/80 dark:bg-background/90 backdrop-blur-sm border-border/50 shadow-2xl hover:shadow-3xl transition-all transform hover:scale-105">
              <CardHeader className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="relative">
                    {isLoading ? (
                      <Skeleton className="w-16 h-16 rounded-full" />
                    ) : (
                      <Avatar className="w-16 h-16 border-2 border-primary/20">
                        <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face" alt="Sarah Johnson" />
                        <AvatarFallback>SJ</AvatarFallback>
                      </Avatar>
                    )}
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background animate-pulse"></div>
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{isLoading ? <Skeleton className="h-5 w-32" /> : "Sarah Johnson"}</CardTitle>
                    <CardDescription>{isLoading ? <Skeleton className="h-4 w-20" /> : "Math Expert • 5 years exp"}</CardDescription>
                    <div className="flex items-center space-x-1 mt-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">4.9</span>
                      <span className="text-xs text-muted-foreground">(500+ reviews)</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Video Preview with AspectRatio */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Introduction Video</h4>
                  <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden">
                    {isLoading ? (
                      <Skeleton className="w-full h-full" />
                    ) : (
                      <iframe
                        width="100%"
                        height="100%"
                        src="https://www.youtube.com/embed/voiRm3WSHi8?si=Z14ozIu7theDONrN&autoplay=1"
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

                {/* Skill Progress */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Specializations</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Algebra</span>
                      <span>95%</span>
                    </div>
                    <Progress value={95} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Calculus</span>
                      <span>88%</span>
                    </div>
                    <Progress value={88} className="h-2" />
                  </div>
                </div>

                <Separator />

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button className="flex-1">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Message
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Book Session
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Enhanced Floating Elements */}
            <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg p-2 sm:p-3 shadow-lg animate-pulse">
              <div className="text-sm sm:text-lg font-bold">Live</div>
              <div className="text-xs">200+ coaching now</div>
            </div>
            
            <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 bg-background rounded-lg p-2 sm:p-3 shadow-lg border hover:shadow-xl transition-shadow">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs sm:text-sm font-medium">1,234 students online</span>
              </div>
            </div>

            {/* New floating success indicator */}
            <div className="absolute top-1/2 left-2 sm:left-4 bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800 rounded-lg p-2 sm:p-3 shadow-lg">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-3 sm:h-4 w-3 sm:w-4 text-green-500" />
                <span className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-300">98% Success Rate</span>
              </div>
            </div>

            {/* Floating Action Button */}
            <FloatingActionButton />
          </div>
        </div>
      </div>
    </section>
    </TooltipProvider>
  )
}
