"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/ui/page-header"
import { ModeToggle } from "@/components/ui/mode-toggle"
import { Skeleton } from "@/components/ui/skeleton"
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import { AlertTriangle, CheckCircle, Info, MessageSquare, Settings, Trash2, Download, Upload, Zap, Bell, Sun, Moon, Home, ChevronRight } from "lucide-react"

export default function FeedbackSection() {
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleLoadingDemo = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      setShowSuccess(true)
      toast.success("Operation completed successfully!")
    }, 2000)
  }

  const showToast = (type: string) => {
    switch (type) {
      case 'success':
        toast.success("Success! Your session has been booked.")
        break
      case 'error':
        toast.error("Error! Unable to process your request.")
        break
      case 'warning':
        toast.warning("Warning! Please complete your profile.")
        break
      case 'info':
        toast.info("Info: New features are available!")
        break
      default:
        toast("Default notification message")
    }
  }

  const breadcrumbItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Courses", href: "/courses" },
    { label: "Mathematics", href: "/courses/mathematics" },
    { label: "Advanced Calculus" }
  ]

  return (
    <section className="py-16 bg-muted/30 dark:bg-muted/10">
      <div className="container mx-auto px-4">
        {/* Page Header Component */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Component Showcase</Badge>
          <h2 className="text-3xl font-bold mb-4">Feedback & Utility Components</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Complete showcase of notification, dialog, and utility components
          </p>
        </div>

        {/* Modern Breadcrumb */}
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Modern Breadcrumb Navigation</CardTitle>
              <CardDescription>Enhanced breadcrumb with icons and modern styling</CardDescription>
            </CardHeader>
            <CardContent>
              <nav className="flex items-center space-x-2 text-sm">
                {breadcrumbItems.map((item, index) => (
                  <div key={index} className="flex items-center">
                    {item.icon && <item.icon className="h-4 w-4 mr-1" />}
                    {item.href ? (
                      <a href={item.href} className="text-primary hover:underline">
                        {item.label}
                      </a>
                    ) : (
                      <span className="text-muted-foreground">{item.label}</span>
                    )}
                    {index < breadcrumbItems.length - 1 && (
                      <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground" />
                    )}
                  </div>
                ))}
              </nav>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          {/* Alert Components */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Alert Messages
              </CardTitle>
              <CardDescription>Different types of alert messages for various scenarios</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertTitle>Information</AlertTitle>
                <AlertDescription>
                  Your session reminder: You have a math tutoring session scheduled for tomorrow at 3:00 PM.
                </AlertDescription>
              </Alert>

              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Payment Required</AlertTitle>
                <AlertDescription>
                  Your account has an outstanding balance. Please update your payment method to continue using our services.
                </AlertDescription>
              </Alert>

              {showSuccess && (
                <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
                  <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <AlertTitle className="text-green-800 dark:text-green-400">Success!</AlertTitle>
                  <AlertDescription className="text-green-700 dark:text-green-400">
                    Your profile has been updated successfully. Changes will take effect immediately.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Dialog Components */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Modal Dialogs</CardTitle>
                <CardDescription>Interactive modal dialogs for user actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Contact Coach
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Send Message to Coach</DialogTitle>
                      <DialogDescription>
                        Send a direct message to your coach about your upcoming session.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Subject</label>
                        <input 
                          className="w-full p-2 border rounded-md" 
                          placeholder="Enter message subject..."
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Message</label>
                        <textarea 
                          className="w-full p-2 border rounded-md h-24 resize-none" 
                          placeholder="Type your message here..."
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button>Send Message</Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <Settings className="h-4 w-4 mr-2" />
                      Session Settings
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Session Preferences</DialogTitle>
                      <DialogDescription>
                        Customize your learning session preferences and notifications.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Session Reminders</p>
                          <p className="text-sm text-muted-foreground">Get notified before sessions</p>
                        </div>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Auto-record Sessions</p>
                          <p className="text-sm text-muted-foreground">Automatically record for review</p>
                        </div>
                        <input type="checkbox" className="rounded" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Preferred Session Length</label>
                        <select className="w-full p-2 border rounded-md">
                          <option>30 minutes</option>
                          <option>60 minutes</option>
                          <option>90 minutes</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button>Save Preferences</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alert Dialogs</CardTitle>
                <CardDescription>Confirmation dialogs for critical actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete Account
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your account
                        and remove all your data from our servers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction className="bg-red-600 hover:bg-red-700">
                        Yes, delete account
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="outline" className="w-full">
                      <Download className="h-4 w-4 mr-2" />
                      Download Certificate
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Download Certificate</AlertDialogTitle>
                      <AlertDialogDescription>
                        You have successfully completed the Advanced Mathematics course. 
                        Would you like to download your completion certificate?
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Not now</AlertDialogCancel>
                      <AlertDialogAction>Download Certificate</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          </div>

          {/* Toast Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Toast Notifications (Sonner)
              </CardTitle>
              <CardDescription>Modern toast notifications for instant feedback</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Button onClick={() => showToast('success')} variant="outline">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Success
                </Button>
                <Button onClick={() => showToast('error')} variant="outline">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Error
                </Button>
                <Button onClick={() => showToast('warning')} variant="outline">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Warning
                </Button>
                <Button onClick={() => showToast('info')} variant="outline">
                  <Info className="h-4 w-4 mr-2" />
                  Info
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Loading States and Skeleton */}
          <Card>
            <CardHeader>
              <CardTitle>Loading States</CardTitle>
              <CardDescription>Skeleton components for better loading experience</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Button onClick={handleLoadingDemo} disabled={isLoading} className="w-full">
                    {isLoading ? "Processing..." : "Simulate Loading"}
                  </Button>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium">Coach Profile</h4>
                    {isLoading ? (
                      <div className="space-y-3">
                        <div className="flex items-center space-x-4">
                          <Skeleton className="h-12 w-12 rounded-full" />
                          <div className="space-y-2">
                            <Skeleton className="h-4 w-[200px]" />
                            <Skeleton className="h-4 w-[150px]" />
                          </div>
                        </div>
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex items-center space-x-4">
                          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            SJ
                          </div>
                          <div>
                            <p className="font-medium">Sarah Johnson</p>
                            <p className="text-sm text-muted-foreground">Mathematics Expert</p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Experienced mathematics tutor with over 8 years of teaching experience. 
                          Specializes in algebra, calculus, and advanced mathematical concepts.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium">Card Skeleton</h4>
                  {isLoading ? (
                    <div className="border rounded-lg p-4 space-y-3">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                      <div className="flex space-x-2">
                        <Skeleton className="h-8 w-16" />
                        <Skeleton className="h-8 w-16" />
                      </div>
                    </div>
                  ) : (
                    <div className="border rounded-lg p-4 space-y-3">
                      <h5 className="font-semibold">Advanced Calculus</h5>
                      <p className="text-sm text-muted-foreground">
                        Master advanced calculus concepts with personalized tutoring sessions.
                      </p>
                      <div className="flex space-x-2">
                        <Badge>Math</Badge>
                        <Badge variant="outline">Advanced</Badge>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Theme Toggle */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sun className="h-5 w-5" />
                Theme Controls
              </CardTitle>
              <CardDescription>Dark/light mode toggle and theme customization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Theme Preference</p>
                  <p className="text-sm text-muted-foreground">
                    Switch between light and dark modes for better readability
                  </p>
                </div>
                <ModeToggle />
              </div>
            </CardContent>
          </Card>

          {/* Action Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Component Summary</CardTitle>
              <CardDescription>All feedback and utility components demonstrated</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Bell className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Alerts</p>
                  <p className="text-xs text-muted-foreground">Info, Warning, Error</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <MessageSquare className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Dialogs</p>
                  <p className="text-xs text-muted-foreground">Modal & Alert Dialogs</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Zap className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Toasts</p>
                  <p className="text-xs text-muted-foreground">Sonner Notifications</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <Settings className="h-8 w-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">Utilities</p>
                  <p className="text-xs text-muted-foreground">Theme, Skeleton, Headers</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Toaster Component - Required for toast notifications */}
        <Toaster />
      </div>
    </section>
  )
}
