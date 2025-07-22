"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarSeparator, MenubarTrigger } from "@/components/ui/menubar"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Home, BookOpen, Users, Calendar, Settings, Search, Filter, ChevronRight, Menu, Star, Award } from "lucide-react"

export default function NavigationSection() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "All Subjects", count: 500, icon: BookOpen },
    { id: "math", name: "Mathematics", count: 150, icon: BookOpen },
    { id: "science", name: "Science", count: 120, icon: BookOpen },
    { id: "language", name: "Languages", count: 80, icon: BookOpen },
    { id: "music", name: "Music", count: 90, icon: BookOpen },
    { id: "fitness", name: "Fitness", count: 60, icon: BookOpen },
  ]

  const subjects = [
    "Algebra", "Calculus", "Physics", "Chemistry", "English", "Spanish", 
    "Piano", "Guitar", "Yoga", "Personal Training", "Biology", "History"
  ]

  return (
    <section className="py-16 bg-muted/30 dark:bg-muted/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Navigation Showcase</Badge>
          <h2 className="text-3xl font-bold mb-4">Explore Our Platform</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive navigation system designed for seamless user experience
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Navigation Menu Demo */}
          <div className="lg:col-span-1">
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Menu className="h-5 w-5" />
                  Navigation Menu
                </CardTitle>
                <CardDescription>Contained navigation demo</CardDescription>
              </CardHeader>
              <CardContent className="p-4">
                <nav className="space-y-2">
                  {[
                    { icon: Home, label: "Dashboard", active: true },
                    { icon: BookOpen, label: "Courses" },
                    { icon: Users, label: "Coaches" },
                    { icon: Calendar, label: "Sessions" },
                    { icon: Settings, label: "Settings" },
                  ].map((item, index) => (
                    <Button
                      key={index}
                      variant={item.active ? "default" : "ghost"}
                      className="w-full justify-start"
                      size="sm"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {item.label}
                    </Button>
                  ))}
                </nav>
              </CardContent>
              </Card>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-8">
              {/* Breadcrumb Navigation */}
              <Card>
                <CardHeader>
                  <CardTitle>Breadcrumb Navigation</CardTitle>
                  <CardDescription>Track your current location</CardDescription>
                </CardHeader>
                <CardContent>
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/">Home</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/coaches">Coaches</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/coaches/mathematics">Mathematics</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Sarah Johnson</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                </CardContent>
              </Card>

              {/* Navigation Menu */}
              <Card>
                <CardHeader>
                  <CardTitle>Advanced Navigation Menu</CardTitle>
                  <CardDescription>Dropdown navigation with rich content</CardDescription>
                </CardHeader>
                <CardContent>
                  <NavigationMenu>
                    <NavigationMenuList>
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>Subjects</NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="grid gap-3 p-6 md:w-[400px] lg:w-[500px]">
                            <div className="grid grid-cols-2 gap-3">
                              {categories.slice(1, 5).map((category) => (
                                <NavigationMenuLink key={category.id} asChild>
                                  <div className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground cursor-pointer">
                                    <div className="text-sm font-medium leading-none">{category.name}</div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                      {category.count}+ expert coaches available
                                    </p>
                                  </div>
                                </NavigationMenuLink>
                              ))}
                            </div>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                      
                      <NavigationMenuItem>
                        <NavigationMenuTrigger>Coaches</NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <div className="grid gap-3 p-6 md:w-[300px]">
                            <div className="space-y-3">
                              <div className="flex items-center space-x-2">
                                <Star className="h-4 w-4 text-yellow-500" />
                                <span className="text-sm font-medium">Top Rated</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Award className="h-4 w-4 text-orange-500" />
                                <span className="text-sm font-medium">Certified Experts</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Users className="h-4 w-4 text-blue-500" />
                                <span className="text-sm font-medium">New Coaches</span>
                              </div>
                            </div>
                          </div>
                        </NavigationMenuContent>
                      </NavigationMenuItem>
                    </NavigationMenuList>
                  </NavigationMenu>
                </CardContent>
              </Card>

              {/* Tabs Navigation */}
              <Card>
                <CardHeader>
                  <CardTitle>Category Tabs</CardTitle>
                  <CardDescription>Switch between different subject categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="all">All Subjects</TabsTrigger>
                      <TabsTrigger value="popular">Popular</TabsTrigger>
                      <TabsTrigger value="new">New Courses</TabsTrigger>
                    </TabsList>
                    <TabsContent value="all" className="mt-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {subjects.map((subject, index) => (
                          <Badge key={index} variant="secondary" className="justify-center py-2">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="popular" className="mt-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {subjects.slice(0, 6).map((subject, index) => (
                          <Badge key={index} variant="default" className="justify-center py-2">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </TabsContent>
                    <TabsContent value="new" className="mt-6">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {subjects.slice(6).map((subject, index) => (
                          <Badge key={index} variant="outline" className="justify-center py-2">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Menubar and Command */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Action Menubar</CardTitle>
                    <CardDescription>Rich menu with actions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Menubar>
                      <MenubarMenu>
                        <MenubarTrigger>File</MenubarTrigger>
                        <MenubarContent>
                          <MenubarItem>New Session</MenubarItem>
                          <MenubarItem>Import Schedule</MenubarItem>
                          <MenubarSeparator />
                          <MenubarItem>Export Data</MenubarItem>
                        </MenubarContent>
                      </MenubarMenu>
                      <MenubarMenu>
                        <MenubarTrigger>View</MenubarTrigger>
                        <MenubarContent>
                          <MenubarItem>Calendar View</MenubarItem>
                          <MenubarItem>List View</MenubarItem>
                          <MenubarSeparator />
                          <MenubarItem>Filter Options</MenubarItem>
                        </MenubarContent>
                      </MenubarMenu>
                    </Menubar>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Command Palette</CardTitle>
                    <CardDescription>Quick search and commands</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Command className="border">
                      <CommandInput placeholder="Search subjects, coaches..." />
                      <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Subjects">
                          <CommandItem>
                            <Search className="mr-2 h-4 w-4" />
                            <span>Mathematics</span>
                          </CommandItem>
                          <CommandItem>
                            <Search className="mr-2 h-4 w-4" />
                            <span>Physics</span>
                          </CommandItem>
                          <CommandItem>
                            <Search className="mr-2 h-4 w-4" />
                            <span>Chemistry</span>
                          </CommandItem>
                        </CommandGroup>
                        <CommandGroup heading="Actions">
                          <CommandItem>
                            <Filter className="mr-2 h-4 w-4" />
                            <span>Filter Coaches</span>
                          </CommandItem>
                          <CommandItem>
                            <Calendar className="mr-2 h-4 w-4" />
                            <span>Schedule Session</span>
                          </CommandItem>
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </CardContent>
                </Card>
              </div>

              {/* Context Menu Demo */}
              <Card>
                <CardHeader>
                  <CardTitle>Context Menu</CardTitle>
                  <CardDescription>Right-click the area below for context menu</CardDescription>
                </CardHeader>
                <CardContent>
                  <ContextMenu>
                    <ContextMenuTrigger>
                      <div className="flex h-24 w-full items-center justify-center rounded-md border border-dashed border-gray-300 dark:border-gray-600">
                        Right-click me for context menu
                      </div>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                      <ContextMenuItem>View Details</ContextMenuItem>
                      <ContextMenuItem>Edit Information</ContextMenuItem>
                      <ContextMenuItem>Share Profile</ContextMenuItem>
                      <ContextMenuItem>Add to Favorites</ContextMenuItem>
                    </ContextMenuContent>
                  </ContextMenu>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    )
}
