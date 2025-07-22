import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  GraduationCap, 
  Dumbbell, 
  Briefcase, 
  Music, 
  Globe, 
  Palette,
  Code,
  Heart,
  TrendingUp,
  BookOpen,
  Camera,
  Mic
} from "lucide-react"

const categories = [
  {
    id: "academic",
    name: "Academic Tutoring",
    description: "Math, Science, Language Arts, Test Prep",
    icon: GraduationCap,
    color: "bg-blue-100 text-blue-600",
    coaches: "2,500+",
    popular: true
  },
  {
    id: "fitness",
    name: "Fitness & Health",
    description: "Personal Training, Yoga, Nutrition, Wellness",
    icon: Dumbbell,
    color: "bg-green-100 text-green-600",
    coaches: "1,800+",
    popular: true
  },
  {
    id: "career",
    name: "Career Development",
    description: "Resume Writing, Interview Prep, Leadership",
    icon: Briefcase,
    color: "bg-purple-100 text-purple-600",
    coaches: "1,200+",
    popular: false
  },
  {
    id: "music",
    name: "Music & Arts",
    description: "Piano, Guitar, Vocals, Drawing, Dance",
    icon: Music,
    color: "bg-pink-100 text-pink-600",
    coaches: "950+",
    popular: true
  },
  {
    id: "language",
    name: "Language Learning",
    description: "English, Spanish, French, Mandarin, German",
    icon: Globe,
    color: "bg-orange-100 text-orange-600",
    coaches: "1,500+",
    popular: false
  },
  {
    id: "business",
    name: "Business Coaching",
    description: "Entrepreneurship, Marketing, Sales, Strategy",
    icon: TrendingUp,
    color: "bg-indigo-100 text-indigo-600",
    coaches: "800+",
    popular: false
  },
  {
    id: "technology",
    name: "Technology & Programming",
    description: "Web Development, Mobile Apps, Data Science",
    icon: Code,
    color: "bg-teal-100 text-teal-600",
    coaches: "750+",
    popular: false
  },
  {
    id: "creative",
    name: "Creative Arts",
    description: "Photography, Video Editing, Graphic Design",
    icon: Camera,
    color: "bg-rose-100 text-rose-600",
    coaches: "600+",
    popular: false
  }
]

export default function CategoriesSection() {
  return (
    <section className="py-16 lg:py-24 bg-background dark:bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            Explore Categories
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Find Coaches in Every Field
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From academics to arts, fitness to career development - discover expert coaches 
            ready to help you achieve your goals.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <Card className="group hover:shadow-lg dark:hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border dark:border-border/50">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Icon and Badge */}
                    <div className="flex items-start justify-between">
                      <div className={`p-3 rounded-xl ${category.color} group-hover:scale-110 transition-transform duration-300`}>
                        <category.icon className="h-6 w-6" />
                      </div>
                      {category.popular && (
                        <Badge variant="default" className="text-xs">
                          Popular
                        </Badge>
                      )}
                    </div>

                    {/* Content */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">
                        {category.coaches} coaches
                      </span>
                      <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                        Browse →
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Browse All Categories */}
        <div className="text-center">
          <Link 
            href="/categories" 
            className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Browse All Categories
            <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
