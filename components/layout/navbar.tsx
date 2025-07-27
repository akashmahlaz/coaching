import Link from "next/link"
import { Button } from "@/components/ui/button"
import { 
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { 
  GraduationCap, 
  User, 
  Calendar, 
  CreditCard, 
  Settings, 
  LogOut, 
  Menu,
  BookOpen,
  Clock,
  Users,
  BarChart3,
  UserCheck,
  Home,
  X
} from "lucide-react"
import { auth } from "@/auth"
import SignIn from "@/components/auth/sign-in"
import SignOut from "@/components/auth/sign-out"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { ModeToggle } from "@/components/ui/mode-toggle"
import { cn } from "@/lib/utils"

export default async function Navbar() {
  const session = await auth()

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

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {/* Logo */}
        <div className="mr-6 flex items-center space-x-2">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/logo.jpg" alt="Prudence IAS" className="h-10 w-auto rounded-md" />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {session?.user && (
              <NavigationMenuItem>
                <Link 
                  href={getUserDashboardUrl()} 
                  className={cn(
                    "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                  )}
                >
                  Dashboard
                </Link>
              </NavigationMenuItem>
            )}
            
            <NavigationMenuItem>
              <Link 
                href="/faculty" 
                className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                )}
              >
                Faculty
              </Link>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <Link 
                href="/courses" 
                className={cn(
                  "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                )}
              >
                All Courses
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="sm" className="ml-auto">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] pr-0">
            <SheetHeader>
              <SheetTitle className="flex items-center space-x-2 text-left">
                <img src="/logo.jpg" alt="Prudence IAS" className="h-8 w-auto rounded-md" />
                <div>
                  <span className="text-lg font-bold text-primary">Prudence IAS</span>
                  <p className="text-xs text-muted-foreground">UPSC Excellence</p>
                </div>
              </SheetTitle>
            </SheetHeader>
            
            <nav className="flex flex-col space-y-4 mt-6">
              <Link 
                href="/" 
                className="flex items-center space-x-2 text-sm font-medium py-2 px-3 rounded-md hover:bg-accent"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
              
              {session?.user && (
                <Link 
                  href={getUserDashboardUrl()} 
                  className="flex items-center space-x-2 text-sm font-medium py-2 px-3 rounded-md hover:bg-accent"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
              )}
              
              <Link 
                href="/faculty" 
                className="flex items-center space-x-2 text-sm font-medium py-2 px-3 rounded-md hover:bg-accent"
              >
                <Users className="h-4 w-4" />
                <span>Faculty</span>
              </Link>
              
              <Link 
                href="/courses" 
                className="flex items-center space-x-2 text-sm font-medium py-2 px-3 rounded-md hover:bg-accent"
              >
                <BookOpen className="h-4 w-4" />
                <span>All Courses</span>
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        {/* User Authentication & Actions */}
        <div className="ml-auto flex items-center space-x-2">
          {/* Mode Toggle - Hidden on mobile to save space */}
          <div className="hidden sm:block">
            <ModeToggle />
          </div>
          
          {session?.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={session.user?.image || ""} alt={session.user?.name || ""} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {session.user?.name?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{session.user?.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {session.user?.email}
                    </p>
                    {session.user?.role && (
                      <Badge variant="secondary" className="w-fit text-xs mt-1">
                        {session.user.role === "COACH" ? "Teacher" : 
                         session.user.role === "STUDENT" ? "Student" : 
                         session.user.role === "ADMIN" ? "Admin" : 
                         session.user.role}
                      </Badge>
                    )}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                <DropdownMenuItem asChild>
                  <Link href={getUserDashboardUrl()} className="flex items-center">
                    <BarChart3 className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                </DropdownMenuItem>
                
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="flex items-center">
                    <User className="mr-2 h-4 w-4" />
                    <span>My Profile</span>
                  </Link>
                </DropdownMenuItem>
                
                {session.user?.role === "STUDENT" && (
                  <>
                    <DropdownMenuItem asChild>
                      <Link href="/bookings" className="flex items-center">
                        <Calendar className="mr-2 h-4 w-4" />
                        <span>My Bookings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/payments" className="flex items-center">
                        <CreditCard className="mr-2 h-4 w-4" />
                        <span>Payments</span>
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                
                {session.user?.role === "COACH" && (
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/teacher/create-course" className="flex items-center">
                      <BookOpen className="mr-2 h-4 w-4" />
                      <span>Create Course</span>
                    </Link>
                  </DropdownMenuItem>
                )}
                
                <DropdownMenuSeparator />
                
                {/* Mode toggle for mobile */}
                <div className="sm:hidden">
                  <DropdownMenuItem asChild>
                    <div className="flex items-center px-2 py-2">
                      <Settings className="mr-2 h-4 w-4" />
                      <span className="mr-auto">Theme</span>
                      <ModeToggle />
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </div>
                
                <DropdownMenuItem asChild>
                  <div className="w-full">
                    <SignOut />
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center space-x-2">
              <SignIn />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
