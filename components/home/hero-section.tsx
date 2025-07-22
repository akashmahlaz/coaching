import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Play, Star, Users, Award, Clock, TrendingUp, CheckCircle } from "lucide-react"

export default function HeroSection() {
  return (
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

            {/* Enhanced Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t">
              <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
                <div className="text-xl sm:text-2xl font-bold text-primary flex items-center justify-center">
                  50K+
                  <TrendingUp className="h-3 sm:h-4 w-3 sm:w-4 ml-1 text-green-500" />
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">Students Taught</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
                <div className="text-xl sm:text-2xl font-bold text-primary">10K+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Expert Coaches</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform cursor-pointer">
                <div className="text-xl sm:text-2xl font-bold text-primary flex items-center justify-center">
                  4.9★
                  <Star className="h-3 sm:h-4 w-3 sm:w-4 ml-1 fill-yellow-400 text-yellow-400" />
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 dark:from-primary/20 dark:via-primary/10 dark:to-secondary/20 rounded-2xl p-6 sm:p-8 h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center border border-primary/10 dark:border-primary/20">
              {/* Main Feature Card */}
              <div className="text-center space-y-4 sm:space-y-6">
                <div className="bg-background dark:bg-background/95 rounded-xl p-4 sm:p-6 shadow-xl border border-border dark:border-border/50 hover:shadow-2xl transition-shadow max-w-sm mx-auto">
                  <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
                    <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-r from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                      <Award className="h-5 sm:h-6 w-5 sm:w-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-sm sm:text-base">Sarah Johnson</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground">Math Tutor</p>
                    </div>
                    <div className="flex items-center space-x-1 ml-auto">
                      <Star className="h-3 sm:h-4 w-3 sm:w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs sm:text-sm font-medium">4.9</span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                    "Helped 500+ students improve their math grades by an average of 2 letter grades"
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <Clock className="h-3 sm:h-4 w-3 sm:w-4 text-muted-foreground" />
                      <span className="text-xs sm:text-sm">Available Now</span>
                    </div>
                    <Button size="sm" className="bg-gradient-to-r from-primary to-primary/80 text-xs sm:text-sm px-3 sm:px-4 h-8 sm:h-9">Book Session</Button>
                  </div>
                </div>
                
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Join thousands of students achieving their goals
                </p>
              </div>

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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
