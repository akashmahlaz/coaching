"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Progress } from "@/components/ui/progress"
import { ProgressSteps, CircularProgress } from "@/components/ui/custom-progress"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { LoadingSpinner, LoadingDots, PulseLoading } from "@/components/ui/loading"
import { Separator } from "@/components/ui/separator"
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Notification, LiveActivityFeed } from "@/components/ui/notifications"
import { ScrollArea } from "@/components/ui/scroll-area"
import { TrendingUp, TrendingDown, Star, Users, Clock, Award, BookOpen, DollarSign } from "lucide-react"
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

export default function DataDisplaySection() {
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  // Sample data for charts
  const monthlyData = [
    { name: "Jan", students: 400, revenue: 2400 },
    { name: "Feb", students: 300, revenue: 1398 },
    { name: "Mar", students: 500, revenue: 3800 },
    { name: "Apr", students: 700, revenue: 3908 },
    { name: "May", students: 600, revenue: 4800 },
    { name: "Jun", students: 800, revenue: 3800 },
  ]

  const coachData = [
    { id: 1, name: "Sarah Johnson", subject: "Mathematics", rating: 4.9, students: 156, hourlyRate: 65, experience: "5 years", status: "active" },
    { id: 2, name: "Mike Chen", subject: "Physics", rating: 4.8, students: 142, hourlyRate: 58, experience: "4 years", status: "active" },
    { id: 3, name: "Emily Davis", subject: "Chemistry", rating: 4.7, students: 128, hourlyRate: 62, experience: "6 years", status: "busy" },
    { id: 4, name: "David Wilson", subject: "Biology", rating: 4.9, students: 134, hourlyRate: 60, experience: "3 years", status: "active" },
    { id: 5, name: "Lisa Garcia", subject: "English", rating: 4.8, students: 98, hourlyRate: 45, experience: "7 years", status: "active" },
  ]

  const skillProgression = [
    { skill: "Mathematics", beginner: 85, intermediate: 70, advanced: 45 },
    { skill: "Science", beginner: 92, intermediate: 68, advanced: 38 },
    { skill: "Languages", beginner: 78, intermediate: 55, advanced: 32 },
    { skill: "Music", beginner: 65, intermediate: 48, advanced: 28 },
    { skill: "Arts", beginner: 58, intermediate: 42, advanced: 25 },
  ]

  const recentActivities = [
    { id: 1, user: "John Doe", action: "Completed Math session", time: "2 minutes ago", type: "session" },
    { id: 2, user: "Jane Smith", action: "Booked Physics tutorial", time: "5 minutes ago", type: "booking" },
    { id: 3, user: "Alex Johnson", action: "Left 5-star review", time: "10 minutes ago", type: "review" },
    { id: 4, user: "Maria Garcia", action: "Updated profile", time: "15 minutes ago", type: "profile" },
    { id: 5, user: "Tom Wilson", action: "Joined Chemistry course", time: "20 minutes ago", type: "enrollment" },
    { id: 6, user: "Sarah Lee", action: "Downloaded certificate", time: "25 minutes ago", type: "achievement" },
    { id: 7, user: "Chris Brown", action: "Scheduled follow-up", time: "30 minutes ago", type: "schedule" },
  ]

  return (
    <section className="py-16 bg-muted/30 dark:bg-muted/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Data Display Showcase</Badge>
          <h2 className="text-3xl font-bold mb-4">Analytics Dashboard</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive data visualization and display components for tracking progress and performance
          </p>
        </div>

        <div className="space-y-8">
          {/* Charts Section */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Bar Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Monthly Student Growth
                </CardTitle>
                <CardDescription>Number of new students per month</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{
                  students: { label: "Students", color: "hsl(var(--primary))" }
                }} className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="students" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Line Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Revenue Trends
                </CardTitle>
                <CardDescription>Monthly revenue from coaching sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={{
                  revenue: { label: "Revenue", color: "hsl(var(--secondary))" }
                }} className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line type="monotone" dataKey="revenue" stroke="hsl(var(--secondary))" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Progress Bars Section */}
          <Card>
            <CardHeader>
              <CardTitle>Skill Level Distribution</CardTitle>
              <CardDescription>Student distribution across different skill levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {skillProgression.map((skill, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{skill.skill}</span>
                      <div className="flex gap-2">
                        <Badge variant="outline" className="text-xs">
                          {skill.beginner + skill.intermediate + skill.advanced} total
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600">Beginner</span>
                        <span>{skill.beginner}%</span>
                      </div>
                      <Progress value={skill.beginner} className="h-2" />
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-yellow-600">Intermediate</span>
                        <span>{skill.intermediate}%</span>
                      </div>
                      <Progress value={skill.intermediate} className="h-2" />
                      
                      <div className="flex justify-between text-sm">
                        <span className="text-red-600">Advanced</span>
                        <span>{skill.advanced}%</span>
                      </div>
                      <Progress value={skill.advanced} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Table Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Coaches Leaderboard
              </CardTitle>
              <CardDescription>Performance metrics of our best coaches</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableCaption>Updated in real-time based on student feedback</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Coach</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead className="text-center">Rating</TableHead>
                    <TableHead className="text-center">Students</TableHead>
                    <TableHead className="text-center">Rate/Hour</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {coachData.map((coach) => (
                    <TableRow key={coach.id}>
                      <TableCell className="font-medium">
                        <div>
                          <div>{coach.name}</div>
                          <div className="text-xs text-muted-foreground">{coach.experience}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{coach.subject}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">{coach.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant="outline">{coach.students}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-medium">${coach.hourlyRate}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge variant={coach.status === "active" ? "default" : "secondary"}>
                          {coach.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* ScrollArea with Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Activities
                </CardTitle>
                <CardDescription>Live feed of platform activities</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[300px] p-4">
                  <div className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{activity.user}</p>
                          <p className="text-xs text-muted-foreground">{activity.action}</p>
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {activity.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* AspectRatio with Loading States */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Featured Content
                </CardTitle>
                <CardDescription>Promotional videos and success stories</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <AspectRatio ratio={16 / 9} className="bg-muted rounded-lg overflow-hidden">
                  {isLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <LoadingSpinner />
                    </div>
                  ) : (
                    <div className="relative bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center h-full">
                      <div className="text-center">
                        <BookOpen className="h-12 w-12 mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium">Success Story Video</p>
                        <p className="text-xs text-muted-foreground">How Sarah improved her grades</p>
                      </div>
                    </div>
                  )}
                </AspectRatio>
                
                <div className="flex gap-2">
                  <Badge variant="secondary" className="text-xs">Featured</Badge>
                  <Badge variant="outline" className="text-xs">3:45 min</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Pagination */}
          <Card>
            <CardHeader>
              <CardTitle>Data Navigation</CardTitle>
              <CardDescription>Navigate through large datasets efficiently</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {((currentPage - 1) * 10) + 1}-{currentPage * 10} of 247 coaches
                </p>
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious 
                        href="#" 
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#" isActive={currentPage === 1}>1</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#" isActive={currentPage === 2}>2</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#" isActive={currentPage === 3}>3</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext 
                        href="#" 
                        onClick={() => setCurrentPage(currentPage + 1)}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            </CardContent>
          </Card>

          {/* Notifications Component */}
          <LiveActivityFeed />
        </div>
      </div>
    </section>
  )
}
