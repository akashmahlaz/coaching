"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BookOpen, 
  Users, 
  DollarSign,
  TrendingUp,
  Calendar,
  Clock,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star,
  Play,
  Pause,
  User
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import Link from "next/link";

interface Course {
  _id: string;
  title: string;
  description: string;
  price: number;
  duration: string;
  level: string;
  category: string;
  teacherId: string;
  teacherName: string;
  teacherImage?: string;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  createdAt: string;
  updatedAt: string;
  enrollmentCount: number;
  totalRevenue: number;
  averageRating: number;
  reviewsCount: number;
  completionRate: number;
  isActive: boolean;
}

interface CourseStats {
  totalCourses: number;
  publishedCourses: number;
  draftCourses: number;
  archivedCourses: number;
  totalEnrollments: number;
  totalRevenue: number;
  averageRating: number;
  activeTeachers: number;
}

export default function AdminCoursesPage() {
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<Course[]>([]);
  const [stats, setStats] = useState<CourseStats | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [actionLoading, setActionLoading] = useState(false);

  // Check if user is admin
  useEffect(() => {
    if (status === "loading") return;
    if (!session || session.user?.role !== "ADMIN") {
      redirect("/auth/signin");
    }
  }, [session, status]);

  useEffect(() => {
    if (session?.user?.role === "ADMIN") {
      fetchCourses();
      fetchStats();
    }
  }, [session]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/courses');
      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      toast.error('Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/admin/courses/stats');
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Error fetching course stats:', error);
    }
  };

  const handleStatusChange = async (courseId: string, newStatus: string) => {
    try {
      setActionLoading(true);
      const response = await fetch(`/api/admin/courses/${courseId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        toast.success(`Course ${newStatus.toLowerCase()} successfully`);
        fetchCourses();
        fetchStats();
      } else {
        toast.error('Failed to update course status');
      }
    } catch (error) {
      console.error('Error updating course status:', error);
      toast.error('Failed to update course status');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (!confirm('Are you sure you want to delete this course? This action cannot be undone.')) {
      return;
    }

    try {
      setActionLoading(true);
      const response = await fetch(`/api/admin/courses/${courseId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        toast.success('Course deleted successfully');
        fetchCourses();
        fetchStats();
      } else {
        toast.error('Failed to delete course');
      }
    } catch (error) {
      console.error('Error deleting course:', error);
      toast.error('Failed to delete course');
    } finally {
      setActionLoading(false);
    }
  };

  const getStatusBadge = (status: Course['status']) => {
    switch (status) {
      case 'PUBLISHED':
        return <Badge className="bg-green-100 text-green-800 border-green-200"><CheckCircle className="h-3 w-3 mr-1" />Published</Badge>;
      case 'DRAFT':
        return <Badge variant="outline" className="text-orange-600 border-orange-600"><Clock className="h-3 w-3 mr-1" />Draft</Badge>;
      case 'ARCHIVED':
        return <Badge variant="outline" className="text-gray-600 border-gray-600"><XCircle className="h-3 w-3 mr-1" />Archived</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || course.status === statusFilter.toUpperCase();
    const matchesCategory = categoryFilter === "all" || course.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  }).sort((a, b) => {
    const aValue = a[sortBy as keyof Course];
    const bValue = b[sortBy as keyof Course];
    
    if (aValue === undefined && bValue === undefined) return 0;
    if (aValue === undefined) return 1;
    if (bValue === undefined) return -1;
    
    if (sortOrder === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const categories = [...new Set(courses.map(course => course.category))];

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Course Management</h1>
        <p className="text-muted-foreground">Manage all courses and monitor performance</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Courses</p>
                <p className="text-2xl font-bold">{stats?.totalCourses || 0}</p>
                <p className="text-xs text-blue-600">All courses</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Published</p>
                <p className="text-2xl font-bold">{stats?.publishedCourses || 0}</p>
                <p className="text-xs text-green-600">Live courses</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Enrollments</p>
                <p className="text-2xl font-bold">{stats?.totalEnrollments?.toLocaleString() || 0}</p>
                <p className="text-xs text-purple-600">Students enrolled</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">₹{stats?.totalRevenue?.toLocaleString() || 0}</p>
                <p className="text-xs text-yellow-600">From courses</p>
              </div>
              <DollarSign className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search courses, teachers, or categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={`${sortBy}-${sortOrder}`} onValueChange={(value) => {
                const [field, order] = value.split('-');
                setSortBy(field);
                setSortOrder(order);
              }}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="createdAt-desc">Latest First</SelectItem>
                  <SelectItem value="createdAt-asc">Oldest First</SelectItem>
                  <SelectItem value="title-asc">Title A-Z</SelectItem>
                  <SelectItem value="title-desc">Title Z-A</SelectItem>
                  <SelectItem value="enrollmentCount-desc">Most Enrolled</SelectItem>
                  <SelectItem value="totalRevenue-desc">Highest Revenue</SelectItem>
                  <SelectItem value="averageRating-desc">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses List */}
      <Card>
        <CardHeader>
          <CardTitle>Courses ({filteredCourses.length})</CardTitle>
          <CardDescription>Manage all courses on the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredCourses.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No courses found</p>
              </div>
            ) : (
              filteredCourses.map((course) => (
                <Card key={course._id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                            {course.title.charAt(0)}
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold">{course.title}</h3>
                              {getStatusBadge(course.status)}
                            </div>
                            
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {course.description}
                            </p>
                            
                            <div className="flex items-center gap-4 mb-3">
                              <div className="flex items-center gap-2">
                                <Avatar className="h-6 w-6">
                                  <AvatarImage src={course.teacherImage || ""} alt={course.teacherName} />
                                  <AvatarFallback className="text-xs">
                                    {course.teacherName.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-sm text-muted-foreground">{course.teacherName}</span>
                              </div>
                              
                              <Badge variant="outline" className="text-xs">
                                {course.category}
                              </Badge>
                              
                              <Badge variant="outline" className="text-xs">
                                {course.level}
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <DollarSign className="h-4 w-4 text-green-600" />
                                <span>₹{course.price.toLocaleString()}</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <Users className="h-4 w-4 text-blue-600" />
                                <span>{course.enrollmentCount || 0} enrolled</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 text-yellow-600" />
                                <span>{course.averageRating?.toFixed(1) || 0} ({course.reviewsCount || 0})</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <TrendingUp className="h-4 w-4 text-purple-600" />
                                <span>₹{course.totalRevenue?.toLocaleString() || 0}</span>
                              </div>
                              
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4 text-gray-600" />
                                <span>{new Date(course.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 ml-4">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => setSelectedCourse(course)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Course Details</DialogTitle>
                              <DialogDescription>
                                Complete course information and statistics
                              </DialogDescription>
                            </DialogHeader>
                            
                            {selectedCourse && (
                              <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                                    {selectedCourse.title.charAt(0)}
                                  </div>
                                  <div className="flex-1">
                                    <h3 className="text-xl font-semibold mb-2">{selectedCourse.title}</h3>
                                    <div className="flex items-center gap-2 mb-2">
                                      {getStatusBadge(selectedCourse.status)}
                                      <Badge variant="outline">{selectedCourse.category}</Badge>
                                      <Badge variant="outline">{selectedCourse.level}</Badge>
                                    </div>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="font-semibold mb-2">Description</h4>
                                  <p className="text-sm text-muted-foreground">{selectedCourse.description}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Teacher</h4>
                                    <div className="flex items-center gap-2">
                                      <Avatar className="h-8 w-8">
                                        <AvatarImage src={selectedCourse.teacherImage || ""} alt={selectedCourse.teacherName} />
                                        <AvatarFallback>{selectedCourse.teacherName.charAt(0)}</AvatarFallback>
                                      </Avatar>
                                      <span className="text-sm">{selectedCourse.teacherName}</span>
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h4 className="font-semibold mb-2">Duration</h4>
                                    <p className="text-sm text-muted-foreground">{selectedCourse.duration}</p>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Statistics</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span>Enrollments:</span>
                                        <span>{selectedCourse.enrollmentCount || 0}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Revenue:</span>
                                        <span>₹{selectedCourse.totalRevenue?.toLocaleString() || 0}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Rating:</span>
                                        <span>{selectedCourse.averageRating?.toFixed(1) || 0}/5</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Reviews:</span>
                                        <span>{selectedCourse.reviewsCount || 0}</span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <h4 className="font-semibold mb-2">Dates</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span>Created:</span>
                                        <span>{new Date(selectedCourse.createdAt).toLocaleDateString()}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Updated:</span>
                                        <span>{new Date(selectedCourse.updatedAt).toLocaleDateString()}</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            
                            <Link href={`/courses/${course._id}`}>
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View Course Page
                              </DropdownMenuItem>
                            </Link>
                            
                            {course.status === 'DRAFT' && (
                              <DropdownMenuItem 
                                onClick={() => handleStatusChange(course._id, 'PUBLISHED')}
                                disabled={actionLoading}
                              >
                                <Play className="h-4 w-4 mr-2" />
                                Publish Course
                              </DropdownMenuItem>
                            )}
                            
                            {course.status === 'PUBLISHED' && (
                              <DropdownMenuItem 
                                onClick={() => handleStatusChange(course._id, 'ARCHIVED')}
                                disabled={actionLoading}
                              >
                                <Pause className="h-4 w-4 mr-2" />
                                Archive Course
                              </DropdownMenuItem>
                            )}
                            
                            {course.status === 'ARCHIVED' && (
                              <DropdownMenuItem 
                                onClick={() => handleStatusChange(course._id, 'PUBLISHED')}
                                disabled={actionLoading}
                              >
                                <Play className="h-4 w-4 mr-2" />
                                Restore Course
                              </DropdownMenuItem>
                            )}
                            
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={() => handleDeleteCourse(course._id)}
                              disabled={actionLoading}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Course
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
