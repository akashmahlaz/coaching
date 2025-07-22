import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { 
  ArrowRight, 
  Users, 
  Star, 
  Clock, 
  Shield,
  Zap,
  Heart,
  Award
} from "lucide-react"

const quickStats = [
  { icon: Users, value: "10K+", label: "Expert Coaches" },
  { icon: Star, value: "4.9★", label: "Average Rating" },
  { icon: Clock, value: "24/7", label: "Support Available" },
  { icon: Shield, value: "100%", label: "Secure & Safe" }
]

const guarantees = [
  {
    icon: Award,
    title: "Quality Guarantee",
    description: "All coaches are verified and background-checked"
  },
  {
    icon: Heart,
    title: "Satisfaction Promise",
    description: "Not happy? Get a full refund, no questions asked"
  },
  {
    icon: Zap,
    title: "Instant Booking",
    description: "Book sessions instantly and start learning today"
  }
]

export default function CTASection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 dark:from-primary/20 dark:via-primary/10 dark:to-secondary/20">
      <div className="container mx-auto px-4">
        {/* Main CTA Content */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20 dark:bg-primary/20 dark:text-primary dark:border-primary/30">
            🚀 Start Your Learning Journey Today
          </Badge>
          
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight text-foreground">
            Ready to Unlock Your
            <br />
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Full Potential?</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Join over 50,000 students who have transformed their lives with expert coaching. 
            Your success story starts with a single session.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {quickStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl font-bold mb-1 text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              asChild 
              size="lg" 
              className="h-14 px-8 text-base bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link href="/coaches" className="flex items-center">
                Find Your Coach Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="h-14 px-8 text-base border-primary/30 text-primary hover:bg-primary/5 dark:hover:bg-primary/10"
            >
              <Link href="/become-coach">
                Become a Coach
              </Link>
            </Button>
          </div>

          {/* Quick Search */}
          <div className="max-w-md mx-auto mb-8">
            <div className="bg-background/50 dark:bg-background/30 backdrop-blur-sm border border-border dark:border-border/50 rounded-xl p-4">
              <p className="text-sm mb-3 text-muted-foreground">Quick search for coaches:</p>
              <div className="flex gap-2">
                <Input 
                  placeholder="What do you want to learn?" 
                  className="bg-background/80 dark:bg-background/60 border-border dark:border-border/50"
                />
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {guarantees.map((guarantee) => (
            <Card key={guarantee.title} className="bg-background/50 dark:bg-background/30 border-border dark:border-border/50 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <guarantee.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{guarantee.title}</h3>
                <p className="text-sm text-muted-foreground">{guarantee.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* For Coaches CTA */}
        <div className="bg-background/50 dark:bg-background/30 backdrop-blur-sm rounded-2xl p-8 text-center border border-border dark:border-border/50">
          <h3 className="text-2xl font-bold mb-4 text-foreground">Are You an Expert? Join Our Coach Community</h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Share your knowledge, help students achieve their goals, and earn money teaching what you love.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link href="/become-coach">Apply to Become a Coach</Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              className="border-primary/30 text-primary hover:bg-primary/5 dark:hover:bg-primary/10"
            >
              <Link href="/coach-info">Learn More</Link>
            </Button>
          </div>
        </div>

        {/* Social Proof */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground mb-4">Trusted by students from:</p>
          <div className="flex flex-wrap justify-center items-center gap-8 text-muted-foreground/60">
            <div className="text-lg font-semibold">Harvard</div>
            <div className="text-lg font-semibold">MIT</div>
            <div className="text-lg font-semibold">Stanford</div>
            <div className="text-lg font-semibold">Yale</div>
            <div className="text-lg font-semibold">Oxford</div>
            <div className="text-lg font-semibold">Cambridge</div>
          </div>
        </div>
      </div>
    </section>
  )
}
