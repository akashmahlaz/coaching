import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Star, 
  Clock, 
  Users, 
  Award,
  MapPin,
  Calendar,
  DollarSign
} from "lucide-react"

const featuredCoaches = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    title: "Mathematics Professor",
    specialties: ["Calculus", "Statistics", "SAT Prep"],
    rating: 4.9,
    reviews: 324,
    students: 1250,
    experience: "8 years",
    hourlyRate: 65,
    location: "New York, NY",
    availability: "Available Today",
    image: "https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    verified: true,
    topRated: true,
    description: "PhD in Mathematics from MIT. Specializing in making complex mathematical concepts easy to understand.",
    nextSlot: "2:00 PM Today"
  },
  {
    id: "2",
    name: "Marcus Thompson",
    title: "Certified Personal Trainer",
    specialties: ["Weight Loss", "Muscle Building", "Nutrition"],
    rating: 4.8,
    reviews: 189,
    students: 890,
    experience: "6 years",
    hourlyRate: 45,
    location: "Los Angeles, CA",
    availability: "Available Tomorrow",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    verified: true,
    topRated: false,
    description: "NASM certified trainer helping clients achieve their fitness goals through personalized workout plans.",
    nextSlot: "9:00 AM Tomorrow"
  },
  {
    id: "3",
    name: "Emma Chen",
    title: "Career Development Coach",
    specialties: ["Resume Writing", "Interview Prep", "Leadership"],
    rating: 4.9,
    reviews: 267,
    students: 1050,
    experience: "10 years",
    hourlyRate: 85,
    location: "San Francisco, CA",
    availability: "Available Today",
    image: "https://images.unsplash.com/photo-1635766828498-49dec8c0cc56?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    verified: true,
    topRated: true,
    description: "Former Google HR manager now helping professionals advance their careers and land dream jobs.",
    nextSlot: "4:00 PM Today"
  },
  {
    id: "4",
    name: "Prof. James Wilson",
    title: "Piano & Music Theory",
    specialties: ["Classical Piano", "Jazz", "Music Theory"],
    rating: 4.9,
    reviews: 156,
    students: 720,
    experience: "15 years",
    hourlyRate: 75,
    location: "Chicago, IL",
    availability: "Available This Week",
    image: "https://images.unsplash.com/photo-1618544976445-4f901650d3fc?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    verified: true,
    topRated: true,
    description: "Juilliard graduate with 15+ years teaching experience. Performed with major orchestras worldwide.",
    nextSlot: "6:00 PM Friday"
  }
]

export default function FeaturedCoachesSection() {
  return (
    <section className="py-16 lg:py-24 bg-muted/50 dark:bg-muted/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            ⭐ Top Rated Coaches
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Meet Our Featured Coaches
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Handpicked experts with proven track records and exceptional student outcomes.
          </p>
        </div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredCoaches.map((coach) => (
            <Card key={coach.id} className="group hover:shadow-xl dark:hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-border dark:border-border/50">
              <CardContent className="p-0">
                {/* Coach Image and Status */}
                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 rounded-t-lg flex items-center justify-center">
                    <Avatar className="w-24 h-24 border-4 border-background dark:border-background shadow-lg">
                      <AvatarImage src={coach.image} alt={coach.name} />
                      <AvatarFallback className="text-lg font-semibold bg-primary text-primary-foreground">
                        {coach.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1">
                    {coach.verified && (
                      <Badge variant="default" className="text-xs">
                        <Award className="w-3 h-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                    {coach.topRated && (
                      <Badge variant="secondary" className="text-xs bg-yellow-100 text-yellow-800">
                        ⭐ Top Rated
                      </Badge>
                    )}
                  </div>

                  {/* Availability Status */}
                  <div className="absolute bottom-3 right-3">
                    <Badge variant="outline" className="text-xs bg-background/80 dark:bg-background/90 backdrop-blur-sm border-border dark:border-border/50">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-1 animate-pulse"></div>
                      {coach.availability}
                    </Badge>
                  </div>
                </div>

                {/* Coach Info */}
                <div className="p-6 space-y-4">
                  {/* Header */}
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                      {coach.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{coach.title}</p>
                    
                    {/* Rating and Reviews */}
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium text-sm">{coach.rating}</span>
                        <span className="text-xs text-muted-foreground">({coach.reviews})</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{coach.students} students</span>
                      </div>
                    </div>
                  </div>

                  {/* Specialties */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {coach.specialties.slice(0, 2).map((specialty) => (
                        <Badge key={specialty} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                      {coach.specialties.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{coach.specialties.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{coach.experience}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-3 h-3" />
                      <span>${coach.hourlyRate}/hr</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3" />
                      <span>{coach.location.split(',')[0]}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{coach.nextSlot}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Button asChild className="w-full" size="sm">
                      <Link href={`/coaches/${coach.id}`}>
                        View Profile
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full" size="sm">
                      <Link href={`/coaches/${coach.id}/book`}>
                        Book Session
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Coaches */}
        <div className="text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/coaches">
              View All Coaches ({featuredCoaches.length * 250}+ Available)
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
