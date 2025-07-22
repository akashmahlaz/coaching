import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Alex Rodriguez",
    role: "High School Student",
    location: "Miami, FL",
    rating: 5,
    text: "My math grades went from C to A+ in just 3 months! Sarah's teaching style made calculus actually enjoyable. The interactive whiteboard sessions were amazing.",
    coach: "Dr. Sarah Johnson",
    subject: "Mathematics",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    improvement: "From C to A+ in 3 months",
    featured: true
  },
  {
    id: 2,
    name: "Jennifer Kim",
    role: "Working Professional",
    location: "Seattle, WA",
    rating: 5,
    text: "Emma helped me land my dream job at Microsoft! Her interview coaching and resume review were spot-on. The mock interviews gave me confidence I never had before.",
    coach: "Emma Chen",
    subject: "Career Development",
    image: "https://plus.unsplash.com/premium_photo-1664461662789-b72903263bad?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    improvement: "Landed dream job",
    featured: true
  },
  {
    id: 3,
    name: "David Thompson",
    role: "Fitness Enthusiast",
    location: "Austin, TX",
    rating: 5,
    text: "Lost 30 pounds and gained so much muscle with Marcus! His personalized workout plans and nutrition guidance transformed my life completely.",
    coach: "Marcus Thompson",
    subject: "Fitness Training",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    improvement: "Lost 30 pounds",
    featured: false
  },
  {
    id: 4,
    name: "Sophia Chen",
    role: "Music Student",
    location: "Boston, MA",
    rating: 5,
    text: "Professor Wilson is incredible! I went from barely playing piano to performing in recitals. His patience and expertise made all the difference.",
    coach: "Prof. James Wilson",
    subject: "Piano",
    image: "https://plus.unsplash.com/premium_photo-1681248156367-d95876bf885d?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    improvement: "Performing in recitals",
    featured: false
  },
  {
    id: 5,
    name: "Michael Brown",
    role: "College Student",
    location: "Denver, CO",
    rating: 5,
    text: "Improved my Spanish speaking from beginner to conversational in 6 months. The real-time conversation practice sessions were exactly what I needed.",
    coach: "Maria Garcia",
    subject: "Spanish",
    image: "https://plus.unsplash.com/premium_photo-1663861895269-9ed6c3a0ef15?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    improvement: "Beginner to conversational",
    featured: false
  },
  {
    id: 6,
    name: "Rachel Williams",
    role: "Entrepreneur",
    location: "San Francisco, CA",
    rating: 5,
    text: "The business coaching helped me scale my startup from idea to $1M revenue. The strategic guidance and mentorship were invaluable for my success.",
    coach: "Robert Johnson",
    subject: "Business Strategy",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    improvement: "Scaled to $1M revenue",
    featured: true
  }
]

const stats = [
  { number: "98%", label: "Success Rate" },
  { number: "4.9/5", label: "Average Rating" },
  { number: "50K+", label: "Students Taught" },
  { number: "24hrs", label: "Average Response Time" }
]

export default function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30 dark:bg-muted/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            💬 Student Success Stories
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Transforming Lives Through Expert Coaching
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real stories from real students who achieved their goals with our expert coaches.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className={`group hover:shadow-lg dark:hover:shadow-xl transition-all duration-300 border-border dark:border-border/50 ${
                testimonial.featured ? 'ring-2 ring-primary/20 dark:ring-primary/30 lg:scale-105' : ''
              }`}
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary/20" />
                </div>

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-sm leading-relaxed mb-6 text-muted-foreground">
                  "{testimonial.text}"
                </blockquote>

                {/* Student Info */}
                <div className="flex items-start space-x-3 mb-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.location}</div>
                  </div>
                </div>

                {/* Coach and Subject */}
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">Coach:</span>
                    <span className="text-xs font-medium">{testimonial.coach}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">Subject:</span>
                    <Badge variant="outline" className="text-xs">{testimonial.subject}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">Result:</span>
                    <span className="text-xs font-medium text-green-600">{testimonial.improvement}</span>
                  </div>
                </div>

                {/* Featured Badge */}
                {testimonial.featured && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="default" className="text-xs">
                      ⭐ Featured
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Video Testimonials CTA */}
        <div className="text-center bg-gradient-to-r from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-2xl p-8 border border-border dark:border-border/50">
          <h3 className="text-2xl font-bold mb-4">See More Success Stories</h3>
          <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
            Watch video testimonials and read more detailed case studies from our students
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
              Watch Video Stories
            </button>
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
              Read Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
