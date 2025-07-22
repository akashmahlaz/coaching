import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Search, 
  UserCheck, 
  Calendar, 
  VideoIcon,
  Star,
  CreditCard,
  Award,
  MessageSquare
} from "lucide-react"
import Link from "next/link"

const steps = [
  {
    step: 1,
    title: "Find Your Perfect Coach",
    description: "Search through thousands of verified coaches by subject, price, rating, and availability. Filter by your preferences and read detailed profiles.",
    icon: Search,
    color: "bg-blue-100 text-blue-600",
    features: ["Advanced filters", "Verified profiles", "Read reviews", "Compare coaches"]
  },
  {
    step: 2,
    title: "Book a Session",
    description: "Choose your preferred time slot and book instantly. Select between one-time sessions or recurring lessons that fit your schedule.",
    icon: Calendar,
    color: "bg-green-100 text-green-600",
    features: ["Instant booking", "Flexible scheduling", "Recurring options", "Calendar sync"]
  },
  {
    step: 3,
    title: "Learn & Grow",
    description: "Join your live video session, receive personalized guidance, and track your progress. Get homework, resources, and continuous support.",
    icon: VideoIcon,
    color: "bg-purple-100 text-purple-600",
    features: ["HD video calls", "Screen sharing", "Digital whiteboard", "Recording available"]
  },
  {
    step: 4,
    title: "Rate & Continue",
    description: "After each session, rate your coach and track your learning journey. Book follow-up sessions and achieve your goals faster.",
    icon: Star,
    color: "bg-orange-100 text-orange-600",
    features: ["Progress tracking", "Achievement badges", "Learning analytics", "Goal setting"]
  }
]

const benefits = [
  {
    title: "Secure Payments",
    description: "Safe and secure payment processing with money-back guarantee",
    icon: CreditCard
  },
  {
    title: "Quality Guaranteed",
    description: "All coaches are verified with background checks and qualifications",
    icon: Award
  },
  {
    title: "24/7 Support",
    description: "Get help anytime with our dedicated customer support team",
    icon: MessageSquare
  }
]

export default function HowItWorksSection() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Simple Process
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            How CoachConnect Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Getting started with expert coaching is easier than ever. Follow these simple steps 
            to begin your learning journey.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mb-16">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border dark:bg-border/50 transform -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <Card key={step.step} className="relative bg-background dark:bg-background border-2 border-border dark:border-border/50 hover:shadow-lg dark:hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                      {step.step}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4 mt-2`}>
                    <step.icon className="w-8 h-8" />
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Features */}
                    <div className="space-y-1">
                      {step.features.map((feature) => (
                        <div key={feature} className="flex items-center justify-center space-x-1">
                          <div className="w-1 h-1 bg-primary rounded-full"></div>
                          <span className="text-xs text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-primary/5 via-background to-secondary/5 dark:from-primary/10 dark:via-background dark:to-secondary/10 rounded-2xl p-8 border border-border dark:border-border/50">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Learning?</h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Join thousands of students who have achieved their goals with expert coaching
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/coaches">Find a Coach Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/become-coach">Become a Coach</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
