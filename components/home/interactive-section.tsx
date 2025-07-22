"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { ChevronDown, ChevronRight, Star, Calendar, MessageCircle, Share, Info, Settings, Menu, Users, BookOpen, Award, Play, Eye } from "lucide-react"

export default function InteractiveSection() {
  const [isCollapsibleOpen, setIsCollapsibleOpen] = useState(false)
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: "Emily Johnson",
      role: "High School Student",
      content: "The math tutoring helped me improve from a C to an A+ in just 3 months!",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face",
      rating: 5,
      subject: "Mathematics"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "College Student",
      content: "Physics concepts finally make sense. My coach explained everything so clearly.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
      rating: 5,
      subject: "Physics"
    },
    {
      id: 3,
      name: "Sarah Davis",
      role: "Parent",
      content: "My daughter's confidence in science has skyrocketed. Highly recommend!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
      rating: 5,
      subject: "Chemistry"
    },
    {
      id: 4,
      name: "James Wilson",
      role: "Adult Learner",
      content: "Learning guitar at 35 seemed impossible, but my coach made it fun and achievable.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face",
      rating: 5,
      subject: "Music"
    }
  ]

  const coaches = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      subject: "Mathematics",
      experience: "8 years",
      rating: 4.9,
      students: 200,
      specialties: ["Algebra", "Calculus", "Statistics"],
      bio: "PhD in Mathematics from MIT. Specialized in making complex concepts simple and engaging.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=60&h=60&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Prof. Michael Chen",
      subject: "Physics",
      experience: "6 years",
      rating: 4.8,
      students: 180,
      specialties: ["Quantum Physics", "Mechanics", "Thermodynamics"],
      bio: "Former university professor with a passion for making physics accessible to everyone.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face"
    }
  ]

  const faqs = [
    {
      question: "How do I book a session with a coach?",
      answer: "Simply browse our coach profiles, select your preferred coach, choose an available time slot, and complete the booking process. You'll receive a confirmation email with session details."
    },
    {
      question: "What if I need to cancel or reschedule?",
      answer: "You can cancel or reschedule sessions up to 24 hours before the scheduled time without any penalty. For last-minute changes, please contact our support team."
    },
    {
      question: "Are the sessions recorded?",
      answer: "Sessions can be recorded upon request for review purposes. Both coach and student must agree to recording. Recordings are stored securely and automatically deleted after 30 days."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers. Payment is processed securely through our encrypted payment system."
    },
    {
      question: "How do you ensure coach quality?",
      answer: "All coaches undergo a rigorous verification process including background checks, credential verification, and skill assessments. We also maintain continuous quality monitoring through student feedback."
    }
  ]

  const features = [
    {
      title: "Personalized Learning",
      description: "Tailored coaching sessions based on your individual learning style and goals.",
      icon: Users
    },
    {
      title: "Expert Coaches",
      description: "Learn from verified professionals with years of teaching experience.",
      icon: Award
    },
    {
      title: "Flexible Scheduling",
      description: "Book sessions at times that work best for your schedule.",
      icon: Calendar
    },
    {
      title: "Interactive Sessions",
      description: "Engage in dynamic, hands-on learning experiences.",
      icon: Play
    }
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Interactive Components</Badge>
          <h2 className="text-3xl font-bold mb-4">Explore Our Features</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our interactive components designed for an engaging user experience
          </p>
        </div>

        <div className="space-y-12">
          {/* Carousel Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Student Success Stories
              </CardTitle>
              <CardDescription>Real testimonials from our satisfied students</CardDescription>
            </CardHeader>
            <CardContent>
              <Carousel className="w-full max-w-4xl mx-auto">
                <CarouselContent>
                  {testimonials.map((testimonial) => (
                    <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                      <Card className="h-full">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4 mb-4">
                            <Avatar>
                              <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                              <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <h4 className="font-semibold">{testimonial.name}</h4>
                              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                              <div className="flex items-center gap-1 mt-1">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                  <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                ))}
                              </div>
                            </div>
                          </div>
                          <p className="text-sm mb-3">"{testimonial.content}"</p>
                          <Badge variant="secondary" className="text-xs">{testimonial.subject}</Badge>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </CardContent>
          </Card>

          {/* Accordion FAQ Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Frequently Asked Questions
              </CardTitle>
              <CardDescription>Get answers to common questions about our platform</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Resizable Panels */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Customizable Layout
              </CardTitle>
              <CardDescription>Drag the handles to resize panels and customize your view</CardDescription>
            </CardHeader>
            <CardContent>
              <ResizablePanelGroup direction="horizontal" className="min-h-[300px] rounded-lg border">
                <ResizablePanel defaultSize={30} minSize={20}>
                  <div className="p-4 h-full">
                    <h4 className="font-semibold mb-3">Coach List</h4>
                    <ScrollArea className="h-[200px]">
                      <div className="space-y-2">
                        {coaches.map((coach) => (
                          <div key={coach.id} className="p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                            <div className="flex items-center gap-2">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={coach.avatar} alt={coach.name} />
                                <AvatarFallback>{coach.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="text-sm font-medium">{coach.name}</p>
                                <p className="text-xs text-muted-foreground">{coach.subject}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </div>
                </ResizablePanel>
                <ResizableHandle withHandle />
                <ResizablePanel defaultSize={70}>
                  <div className="p-4 h-full">
                    <h4 className="font-semibold mb-3">Coach Details</h4>
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <Avatar className="w-16 h-16">
                          <AvatarImage src={coaches[0].avatar} alt={coaches[0].name} />
                          <AvatarFallback>{coaches[0].name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h5 className="font-semibold text-lg">{coaches[0].name}</h5>
                          <p className="text-muted-foreground">{coaches[0].subject} • {coaches[0].experience}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{coaches[0].rating}</span>
                            </div>
                            <Separator orientation="vertical" className="h-4" />
                            <span className="text-sm text-muted-foreground">{coaches[0].students} students</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{coaches[0].bio}</p>
                      <div className="flex flex-wrap gap-1">
                        {coaches[0].specialties.map((specialty, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </ResizablePanel>
              </ResizablePanelGroup>
            </CardContent>
          </Card>

          {/* Interactive Elements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Collapsible */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Collapsible Content</CardTitle>
                <CardDescription>Click to expand course details</CardDescription>
              </CardHeader>
              <CardContent>
                <Collapsible open={isCollapsibleOpen} onOpenChange={setIsCollapsibleOpen}>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" className="flex items-center justify-between w-full p-0">
                      <span className="font-medium">Advanced Mathematics Course</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${isCollapsibleOpen ? 'rotate-180' : ''}`} />
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-2 mt-4">
                    <div className="rounded-md border px-4 py-2 text-sm">
                      <strong>Duration:</strong> 12 weeks
                    </div>
                    <div className="rounded-md border px-4 py-2 text-sm">
                      <strong>Level:</strong> Intermediate to Advanced
                    </div>
                    <div className="rounded-md border px-4 py-2 text-sm">
                      <strong>Topics:</strong> Calculus, Linear Algebra, Statistics
                    </div>
                    <div className="rounded-md border px-4 py-2 text-sm">
                      <strong>Price:</strong> $599 (Payment plans available)
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </CardContent>
            </Card>

            {/* HoverCard */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Hover for Details</CardTitle>
                <CardDescription>Hover over coach names for quick info</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {coaches.slice(0, 2).map((coach) => (
                  <HoverCard key={coach.id}>
                    <HoverCardTrigger asChild>
                      <Button variant="link" className="p-0 h-auto font-normal">
                        {coach.name}
                      </Button>
                    </HoverCardTrigger>
                    <HoverCardContent className="w-80">
                      <div className="flex justify-between space-x-4">
                        <Avatar>
                          <AvatarImage src={coach.avatar} alt={coach.name} />
                          <AvatarFallback>{coach.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                          <h4 className="text-sm font-semibold">{coach.name}</h4>
                          <p className="text-sm text-muted-foreground">{coach.subject}</p>
                          <div className="flex items-center pt-2">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                            <span className="text-xs text-muted-foreground">
                              {coach.rating} • {coach.students} students
                            </span>
                          </div>
                        </div>
                      </div>
                    </HoverCardContent>
                  </HoverCard>
                ))}
              </CardContent>
            </Card>

            {/* Popover */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
                <CardDescription>Click for instant actions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Share className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-56">
                      <div className="space-y-2">
                        <Button variant="ghost" size="sm" className="w-full justify-start">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Copy Link
                        </Button>
                        <Button variant="ghost" size="sm" className="w-full justify-start">
                          <Users className="h-4 w-4 mr-2" />
                          Share on Social
                        </Button>
                        <Button variant="ghost" size="sm" className="w-full justify-start">
                          <BookOpen className="h-4 w-4 mr-2" />
                          Email to Friend
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80">
                      <div className="space-y-3">
                        <h4 className="font-semibold">Course Preview</h4>
                        <p className="text-sm text-muted-foreground">
                          Get a sneak peek of what you'll learn in this comprehensive course.
                        </p>
                        <Button size="sm" className="w-full">
                          Watch Preview Video
                        </Button>
                      </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sheet and Drawer */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Side Panel (Sheet)</CardTitle>
                <CardDescription>Opens a side panel with detailed information</CardDescription>
              </CardHeader>
              <CardContent>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button className="w-full">
                      <Menu className="h-4 w-4 mr-2" />
                      Open Course Details
                    </Button>
                  </SheetTrigger>
                  <SheetContent>
                    <SheetHeader>
                      <SheetTitle>Advanced Mathematics Course</SheetTitle>
                      <SheetDescription>
                        Comprehensive course details and enrollment information
                      </SheetDescription>
                    </SheetHeader>
                    <div className="mt-6 space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Course Overview</h4>
                        <p className="text-sm text-muted-foreground">
                          Master advanced mathematical concepts with our expert instructors.
                        </p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold mb-2">What You'll Learn</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Advanced Calculus</li>
                          <li>• Linear Algebra</li>
                          <li>• Statistical Analysis</li>
                          <li>• Mathematical Modeling</li>
                        </ul>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="font-semibold mb-2">Course Features</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {features.map((feature, index) => (
                            <div key={index} className="p-2 bg-muted/50 rounded text-center">
                              <feature.icon className="h-6 w-6 mx-auto mb-1 text-primary" />
                              <p className="text-xs font-medium">{feature.title}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Mobile Drawer</CardTitle>
                <CardDescription>Mobile-optimized bottom drawer</CardDescription>
              </CardHeader>
              <CardContent>
                <Drawer>
                  <DrawerTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <Calendar className="h-4 w-4 mr-2" />
                      Schedule Session
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent>
                    <DrawerHeader>
                      <DrawerTitle>Schedule Your Session</DrawerTitle>
                      <DrawerDescription>
                        Choose your preferred time and coach
                      </DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Available Coaches</h4>
                        <div className="space-y-2">
                          {coaches.map((coach) => (
                            <div key={coach.id} className="flex items-center gap-3 p-2 bg-muted/50 rounded">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={coach.avatar} alt={coach.name} />
                                <AvatarFallback>{coach.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <p className="text-sm font-medium">{coach.name}</p>
                                <p className="text-xs text-muted-foreground">{coach.subject}</p>
                              </div>
                              <Button size="sm">Select</Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </DrawerContent>
                </Drawer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
