import { Button } from "@/components/ui/button"
import { Calendar, User, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { auth } from "@/auth"
import { FloatingActionButtonClient } from "./floating-action-button-client"

// Server wrapper component that gets the session and latest course
export async function FloatingActionButton({ className }: { className?: string }) {
  const session = await auth()
  
  // Fetch the latest course
  let latestCourseId: string | undefined
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/courses?limit=1`, {
      cache: 'no-store'
    })
    if (response.ok) {
      const data = await response.json()
      if (data.courses && data.courses.length > 0) {
        latestCourseId = data.courses[0]._id
      }
    }
  } catch (error) {
    console.log('Failed to fetch latest course:', error)
  }
  
  return <FloatingActionButtonClient className={className} session={session} latestCourseId={latestCourseId} />
}

interface QuickActionsProps {
  className?: string
}

export function QuickActions({ className }: QuickActionsProps) {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <Button variant="outline" size="sm" asChild>
        <Link href="/coaches">
          <Search className="h-4 w-4 mr-2" />
          Find Coach
        </Link>
      </Button>
      
      <Button variant="outline" size="sm" asChild>
        <Link href="/book-session">
          <Calendar className="h-4 w-4 mr-2" />
          Book Now
        </Link>
      </Button>
      
      <Button size="sm" asChild>
        <Link href="/become-coach">
          <User className="h-4 w-4 mr-2" />
          Become Coach
        </Link>
      </Button>
    </div>
  )
}
