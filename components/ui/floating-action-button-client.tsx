"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, MessageCircle, Calendar, User, Search, X, LayoutDashboardIcon, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Session } from "next-auth"

interface FloatingActionButtonClientProps {
  className?: string
  session?: Session | null
  latestCourseId?: string
}

export function FloatingActionButtonClient({ className, session, latestCourseId }: FloatingActionButtonClientProps) {
  const [isOpen, setIsOpen] = useState(false)
  
  const getUserDashboardUrl = () => {
    if (!session?.user?.role) return "/dashboard"
    
    switch (session.user.role) {
      case "COACH":
        return `/dashboard/teacher/${session.user.id}`
      case "STUDENT": 
        return `/dashboard/student/${session.user.id}`
      case "ADMIN":
        return "/admin"
      default:
        return "/dashboard"
    }
  }

  const actions = [
    {
      icon: Search,
      label: "Find Courses",
      href: "/courses",
      color: "bg-blue-500 hover:bg-blue-600"
    },
    ...(latestCourseId ? [{
      icon: BookOpen,
      label: "Enroll Now",
      href: `/courses/${latestCourseId}`,
      color: "bg-purple-500 hover:bg-purple-600"
    }] : []),
    {
      icon: LayoutDashboardIcon,
      label: "Dashboard",
      href: getUserDashboardUrl(),
      color: "bg-green-500 hover:bg-green-600"
    },
   
  ]

  return (
    <div className={cn("fixed bottom-6 right-6 z-50", className)}>
      {/* Action Menu */}
      <div className={cn(
        "absolute bottom-16 right-0 space-y-3 transition-all duration-300",
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      )}>
        {actions.map((action, index) => (
          <div
            key={action.label}
            className="flex items-center space-x-3"
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            <span className="bg-background border rounded-lg px-3 py-2 text-sm font-medium shadow-lg whitespace-nowrap">
              {action.label}
            </span>
            <Button
              asChild
              size="lg"
              className={cn(
                "h-12 w-12 rounded-full shadow-lg text-white transition-all duration-300 hover:scale-110",
                action.color
              )}
            >
              <Link href={action.href}>
                <action.icon className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        ))}
      </div>

      {/* Main FAB */}
      <Button
        size="lg"
        className={cn(
          "h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-110",
          isOpen && "rotate-45"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Plus className="h-6 w-6" />
        )}
      </Button>
    </div>
  )
}
