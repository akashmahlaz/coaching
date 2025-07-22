"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { useForm } from "react-hook-form"
import { CalendarIcon, Mail, User, Phone, Clock, DollarSign, Star, Send } from "lucide-react"

export default function FormSection() {
  const [formStep, setFormStep] = useState(1)
  const [priceRange, setPriceRange] = useState([50])
  const [notifications, setNotifications] = useState(true)
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [otpValue, setOtpValue] = useState("")
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([])

  const form = useForm()
  const totalSteps = 3
  const progress = (formStep / totalSteps) * 100

  const subjects = [
    { id: "math", label: "Mathematics", icon: "📊" },
    { id: "science", label: "Science", icon: "🧪" },
    { id: "english", label: "English", icon: "📚" },
    { id: "music", label: "Music", icon: "🎵" },
    { id: "art", label: "Art", icon: "🎨" },
    { id: "fitness", label: "Fitness", icon: "💪" },
  ]

  const timeSlots = ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM", "6:00 PM"]

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">Form Components Showcase</Badge>
          <h2 className="text-3xl font-bold mb-4">Complete Your Profile</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience our comprehensive form system with all input types and interactive elements
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Progress Indicator */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>Profile Completion</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Main Form */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Step {formStep}: Personal Information
                  </CardTitle>
                  <CardDescription>
                    {formStep === 1 && "Tell us about yourself"}
                    {formStep === 2 && "Choose your preferences"}
                    {formStep === 3 && "Schedule and verification"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {formStep === 1 && (
                    <>
                      {/* Basic Inputs */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input id="firstName" placeholder="Enter your first name" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input id="lastName" placeholder="Enter your last name" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input id="email" type="email" placeholder="your@email.com" className="pl-10" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" className="pl-10" />
                        </div>
                      </div>

                      {/* Select Dropdown */}
                      <div className="space-y-2">
                        <Label>Experience Level</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your experience level" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="beginner">Beginner</SelectItem>
                            <SelectItem value="intermediate">Intermediate</SelectItem>
                            <SelectItem value="advanced">Advanced</SelectItem>
                            <SelectItem value="expert">Expert</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Textarea */}
                      <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea 
                          id="bio" 
                          placeholder="Tell us about yourself and your coaching goals..." 
                          className="min-h-[100px]"
                        />
                      </div>
                    </>
                  )}

                  {formStep === 2 && (
                    <>
                      {/* Checkbox Group */}
                      <div className="space-y-4">
                        <Label>Subjects of Interest</Label>
                        <div className="grid grid-cols-2 gap-3">
                          {subjects.map((subject) => (
                            <div key={subject.id} className="flex items-center space-x-2">
                              <Checkbox 
                                id={subject.id}
                                checked={selectedSubjects.includes(subject.id)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setSelectedSubjects([...selectedSubjects, subject.id])
                                  } else {
                                    setSelectedSubjects(selectedSubjects.filter(s => s !== subject.id))
                                  }
                                }}
                              />
                              <Label htmlFor={subject.id} className="text-sm font-normal">
                                {subject.icon} {subject.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <Separator />

                      {/* Radio Group */}
                      <div className="space-y-4">
                        <Label>Preferred Session Type</Label>
                        <RadioGroup defaultValue="online" className="grid grid-cols-2 gap-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="online" id="online" />
                            <Label htmlFor="online">Online Sessions</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="in-person" id="in-person" />
                            <Label htmlFor="in-person">In-Person</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="hybrid" id="hybrid" />
                            <Label htmlFor="hybrid">Hybrid</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="flexible" id="flexible" />
                            <Label htmlFor="flexible">Flexible</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <Separator />

                      {/* Slider */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <Label>Budget Range (per hour)</Label>
                          <Badge variant="secondary">
                            <DollarSign className="h-3 w-3 mr-1" />
                            ${priceRange[0]}
                          </Badge>
                        </div>
                        <Slider
                          value={priceRange}
                          onValueChange={setPriceRange}
                          max={200}
                          min={20}
                          step={10}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>$20</span>
                          <span>$200</span>
                        </div>
                      </div>

                      {/* Switch */}
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Email Notifications</Label>
                          <p className="text-sm text-muted-foreground">
                            Receive updates about new coaches and sessions
                          </p>
                        </div>
                        <Switch
                          checked={notifications}
                          onCheckedChange={setNotifications}
                        />
                      </div>

                      {/* Toggle Group */}
                      <div className="space-y-3">
                        <Label>Preferred Session Duration</Label>
                        <ToggleGroup type="single" defaultValue="60">
                          <ToggleGroupItem value="30">30 min</ToggleGroupItem>
                          <ToggleGroupItem value="60">60 min</ToggleGroupItem>
                          <ToggleGroupItem value="90">90 min</ToggleGroupItem>
                          <ToggleGroupItem value="120">120 min</ToggleGroupItem>
                        </ToggleGroup>
                      </div>
                    </>
                  )}

                  {formStep === 3 && (
                    <>
                      {/* Calendar */}
                      <div className="space-y-4">
                        <Label>Preferred Start Date</Label>
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          className="rounded-md border"
                        />
                      </div>

                      {/* Toggle for Time Slots */}
                      <div className="space-y-3">
                        <Label>Available Time Slots</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {timeSlots.map((slot) => (
                            <Toggle key={slot} variant="outline" className="text-xs">
                              <Clock className="h-3 w-3 mr-1" />
                              {slot}
                            </Toggle>
                          ))}
                        </div>
                      </div>

                      {/* OTP Input */}
                      <div className="space-y-4">
                        <Label>Verification Code</Label>
                        <p className="text-sm text-muted-foreground">
                          Enter the 6-digit code sent to your email
                        </p>
                        <InputOTP
                          maxLength={6}
                          value={otpValue}
                          onChange={(value) => setOtpValue(value)}
                        >
                          <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                          </InputOTPGroup>
                        </InputOTP>
                      </div>
                    </>
                  )}

                  {/* Form Navigation */}
                  <div className="flex justify-between pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setFormStep(Math.max(1, formStep - 1))}
                      disabled={formStep === 1}
                    >
                      Previous
                    </Button>
                    <Button
                      onClick={() => {
                        if (formStep < totalSteps) {
                          setFormStep(formStep + 1)
                        }
                      }}
                      disabled={formStep === totalSteps}
                    >
                      {formStep === totalSteps ? "Complete" : "Next"}
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Side Panel */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Form Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Personal Info</span>
                      <Badge variant={formStep > 1 ? "default" : "secondary"}>
                        {formStep > 1 ? "Complete" : "Current"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Preferences</span>
                      <Badge variant={formStep > 2 ? "default" : formStep === 2 ? "secondary" : "outline"}>
                        {formStep > 2 ? "Complete" : formStep === 2 ? "Current" : "Pending"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Verification</span>
                      <Badge variant={formStep === 3 ? "secondary" : "outline"}>
                        {formStep === 3 ? "Current" : "Pending"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Selected Preferences */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Selections</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium mb-2">Selected Subjects:</p>
                      {selectedSubjects.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {selectedSubjects.map((subjectId) => {
                            const subject = subjects.find(s => s.id === subjectId)
                            return (
                              <Badge key={subjectId} variant="secondary" className="text-xs">
                                {subject?.icon} {subject?.label}
                              </Badge>
                            )
                          })}
                        </div>
                      ) : (
                        <p className="text-xs text-muted-foreground">None selected</p>
                      )}
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Budget:</p>
                      <Badge variant="outline">
                        <DollarSign className="h-3 w-3 mr-1" />
                        ${priceRange[0]}/hour
                      </Badge>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Notifications:</p>
                      <Badge variant={notifications ? "default" : "secondary"}>
                        {notifications ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Help Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our support team is here to help you complete your profile.
                  </p>
                  <Button variant="outline" size="sm" className="w-full">
                    Contact Support
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
