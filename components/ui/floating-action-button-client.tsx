"use client"

import { useState, useRef, useEffect } from "react"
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
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState(() => {
    // Initialize position at bottom-right, accounting for viewport size
    if (typeof window !== 'undefined') {
      return {
        x: window.innerWidth - 80, // 56px button + 24px margin
        y: window.innerHeight - 80
      }
    }
    return { x: 24, y: 24 } // Fallback for SSR
  })
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const fabRef = useRef<HTMLDivElement>(null)

  // Initialize position on mount (for proper SSR handling)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setPosition({
        x: window.innerWidth - 80,
        y: window.innerHeight - 80
      })
    }
  }, [])

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setPosition(prev => ({
        x: Math.min(prev.x, window.innerWidth - 56),
        y: Math.min(prev.y, window.innerHeight - 56)
      }))
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Handle drag functionality
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      
      const newX = e.clientX - dragStart.x
      const newY = e.clientY - dragStart.y
      
      // Keep button within viewport bounds
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight
      const fabSize = 56 // 14 * 4 (h-14 w-14)
      
      const boundedX = Math.max(0, Math.min(newX, viewportWidth - fabSize))
      const boundedY = Math.max(0, Math.min(newY, viewportHeight - fabSize))
      
      setPosition({ x: boundedX, y: boundedY })
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return
      e.preventDefault()
      
      const touch = e.touches[0]
      const newX = touch.clientX - dragStart.x
      const newY = touch.clientY - dragStart.y
      
      // Keep button within viewport bounds
      const viewportWidth = window.innerWidth
      const viewportHeight = window.innerHeight
      const fabSize = 56
      
      const boundedX = Math.max(0, Math.min(newX, viewportWidth - fabSize))
      const boundedY = Math.max(0, Math.min(newY, viewportHeight - fabSize))
      
      setPosition({ x: boundedX, y: boundedY })
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    const handleTouchEnd = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('touchmove', handleTouchMove, { passive: false })
      document.addEventListener('touchend', handleTouchEnd)
      document.body.style.userSelect = 'none' // Prevent text selection while dragging
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
      document.body.style.userSelect = ''
    }
  }, [isDragging, dragStart])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (fabRef.current) {
      const rect = fabRef.current.getBoundingClientRect()
      setDragStart({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      })
      setIsDragging(true)
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    if (fabRef.current) {
      const rect = fabRef.current.getBoundingClientRect()
      const touch = e.touches[0]
      setDragStart({
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      })
      setIsDragging(true)
    }
  }

  const handleClick = (e: React.MouseEvent) => {
    // Only toggle if we're not dragging (to distinguish between drag and click)
    if (!isDragging) {
      setIsOpen(!isOpen)
    }
  }

  // Position styles
  const positionStyles = {
    position: 'fixed' as const,
    left: `${position.x}px`,
    top: `${position.y}px`,
    right: 'auto',
    bottom: 'auto'
  }
  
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
    <div 
      ref={fabRef}
      className={cn("z-50", className)}
      style={positionStyles}
    >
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
          "h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 transition-all duration-300",
          isOpen && "rotate-45",
          isDragging ? "cursor-grabbing scale-105" : "cursor-grab hover:scale-110"
        )}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onClick={handleClick}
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
