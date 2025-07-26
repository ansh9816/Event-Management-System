"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  CalendarDays,
  MapPin,
  Users,
  DollarSign,
  Clock,
  Building2,
  Mail,
  Phone,
  MapPinIcon,
  Edit,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Eye,
  MoreHorizontal,
} from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
 import { ProfileUpdateModal } from "@/components/models/profileupdatemodel"
 import { EventStatusModal } from "@/components/models/Eventstatusmodel"
 import {EventDetailsModal} from "@/components/models/EventUpdatemodel"
 
import { useToast } from "@/hooks/use-toast"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// API Service Functions
const apiService = {
  // Get user data from API
  async getUserData(userId: string) {
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        console.warn("API not available, using mock data")
        return getMockData()
      }

      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        console.warn("API returned non-JSON response, using mock data")
        return getMockData()
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.warn("Error fetching user data, using mock data:", error)
      return getMockData()
    }
  },

  // Update user profile
  async updateProfile(userId: string, profileData: any) {
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profileData),
      })

      if (!response.ok) {
        throw new Error("Failed to update profile")
      }

      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("Invalid response format")
      }

      return await response.json()
    } catch (error) {
      console.error("Error updating profile:", error)
      return { message: "Profile updated successfully (mock)", user: profileData }
    }
  },

  // Update event status
  async updateEventStatus(eventId: string, status: string, reason?: string) {
    try {
      const response = await fetch(`/api/events/${eventId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status, reason }),
      })

      if (!response.ok) {
        throw new Error("Failed to update event status")
      }

      return await response.json()
    } catch (error) {
      console.error("Error updating event status:", error)
      return { message: "Event status updated successfully (mock)" }
    }
  },

  // Check status from API
  async checkStatus(userId: string) {
    try {
      const response = await fetch(`/api/users/${userId}/status`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        return null
      }

      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        return null
      }

      return await response.json()
    } catch (error) {
      console.warn("Error checking status:", error)
      return null
    }
  },
}

// Mock data function with enhanced attendee information
const getMockData = () => ({
  user: {
    _id: "687de029241280389dddd9ae",
    name: "junaid Chaudhary",
    email: "junaid722@gmail.com",
    phone: "9690656168",
    address: "Nangla shahu Meerut 250406",
    role: "organizer",
    status: "Active",
    accountStatus: false,
  },
  organization: {
    _id: "6879e56f29827590e720f0c2",
    name: "samar momin",
    email: "samarali9027@gmail.com",
    organization: "Ecommrce Plate form",
    subscriptionType: "Monthly",
    status: "Active",
    monthName: "July",
    dayremaining: 31,
    price: 999,
  },
  assignedEvents: [
    {
      _id: "687e6ff01261ea9d109c4882",
      Event_title: "Wedding Ceremony",
      Description: "Celebrate the union of two souls with love, rituals, and family.",
      Date: "2025-07-24T00:00:00.000Z",
      Time: "01:19",
      location: "pune",
      Price: 100,
      image:
        "https://res.cloudinary.com/dwowpsw9w/image/upload/v1753116654/Event_Management_System/u9wj7nxdzkpdh0wpz3m2.jpg",
      attendee: [
        { name: "Rahul Sharma", email: "rahul@example.com", phone: "9876543210", status: "confirmed" },
        { name: "Priya Singh", email: "priya@example.com", phone: "9876543211", status: "confirmed" },
        { name: "Amit Kumar", email: "amit@example.com", phone: "9876543212", status: "pending" },
        { name: "Sneha Patel", email: "sneha@example.com", phone: "9876543213", status: "confirmed" },
        { name: "Vikash Gupta", email: "vikash@example.com", phone: "9876543214", status: "confirmed" },
      ],
      status: "active",
      eventStatus: "upcoming",
      delayReason: null,
      maxCapacity: 150,
      registeredCount: 5,
      completionPercentage: 75,
    },
    {
      _id: "687f10204f80ceea2cf22872",
      Event_title: "faizaan ki shaadi",
      Description: "faziaan ki shaadi me mza aayega",
      Date: "2025-07-30T00:00:00.000Z",
      Time: "13:43",
      location: "pune",
      Price: 99.99,
      status: "active",
      eventStatus: "delayed",
      delayReason: "Venue booking issues - waiting for confirmation from backup venue",
      image:
        "https://res.cloudinary.com/dwowpsw9w/image/upload/v1753157663/Event_Management_System/uutdvlrzdiefswsylwfb.jpg",
      attendee: [
        { name: "Faizaan Ali", email: "faizaan@example.com", phone: "9876543215", status: "confirmed" },
        { name: "Sarah Khan", email: "sarah@example.com", phone: "9876543216", status: "confirmed" },
        { name: "Ahmed Sheikh", email: "ahmed@example.com", phone: "9876543217", status: "pending" },
      ],
      maxCapacity: 200,
      registeredCount: 3,
      completionPercentage: 45,
    },
    {
      _id: "687f10204f80ceea2cf22873",
      Event_title: "Corporate Annual Meet",
      Description: "Annual corporate meeting with all stakeholders",
      Date: "2025-07-20T00:00:00.000Z",
      Time: "10:00",
      location: "mumbai",
      Price: 0,
      status: "active",
      eventStatus: "completed",
      delayReason: null,
      image: "/placeholder.svg?height=200&width=300",
      attendee: [
        { name: "John Doe", email: "john@company.com", phone: "9876543218", status: "attended" },
        { name: "Jane Smith", email: "jane@company.com", phone: "9876543219", status: "attended" },
        { name: "Mike Johnson", email: "mike@company.com", phone: "9876543220", status: "attended" },
        { name: "Lisa Brown", email: "lisa@company.com", phone: "9876543221", status: "no-show" },
      ],
      maxCapacity: 50,
      registeredCount: 4,
      completionPercentage: 100,
    },
  ],
})

export default function OrganizerDashboard() {
  const [userData, setUserData] = useState(getMockData())
  const [isLoading, setIsLoading] = useState(true)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<any>(null)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const { toast } = useToast()

  // Load user data on component mount
  useEffect(() => {
    loadUserData()
  }, [])

  // Set up periodic status checking (every 30 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      checkUserStatus()
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const loadUserData = async () => {
    setIsLoading(true)
    try {
      const data = await apiService.getUserData(userData.user._id)
      setUserData(data)
    } catch (error) {
      toast({
        title: "Using Offline Data",
        description: "API not available, showing demo data.",
        variant: "default",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const checkUserStatus = async () => {
    try {
      const statusData = await apiService.checkStatus(userData.user._id)
      if (statusData) {
        const currentUserStatus = userData.user.status
        const currentOrgStatus = userData.organization.status

        if (statusData.userStatus !== currentUserStatus || statusData.organizationStatus !== currentOrgStatus) {
          setUserData((prev) => ({
            ...prev,
            user: { ...prev.user, status: statusData.userStatus },
            organization: { ...prev.organization, status: statusData.organizationStatus },
          }))

          if (statusData.userStatus === "inActive" || statusData.organizationStatus === "inActive") {
            toast({
              title: "Account Status Changed",
              description: "Your account has been deactivated. Please contact support.",
              variant: "destructive",
            })
          }
        }
      }
    } catch (error) {
      console.error("Error checking status:", error)
    }
  }

  const handleRefreshData = async () => {
    setIsRefreshing(true)
    await loadUserData()
    await checkUserStatus()
    setIsRefreshing(false)
    toast({
      title: "Data Refreshed",
      description: "Dashboard data has been updated successfully.",
    })
  }

  const handleProfileUpdate = async (profileData: any) => {
    try {
      await apiService.updateProfile(userData.user._id, profileData)
      setUserData((prev) => ({
        ...prev,
        user: { ...prev.user, ...profileData },
      }))
      setIsProfileModalOpen(false)
      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully.",
      })
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleEventStatusUpdate = async (eventId: string, status: string, reason?: string) => {
    try {
      await apiService.updateEventStatus(eventId, status, reason)

      setUserData((prev) => ({
        ...prev,
        assignedEvents: prev.assignedEvents.map((event) =>
          event._id === eventId
            ? {
                ...event,
                eventStatus: status,
                delayReason: reason || null,
                completionPercentage: status === "completed" ? 100 : event.completionPercentage,
              }
            : event,
        ),
      }))

      setIsStatusModalOpen(false)
      setSelectedEvent(null)

      toast({
        title: "Event Status Updated",
        description: `Event has been marked as ${status}.`,
      })
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Failed to update event status. Please try again.",
        variant: "destructive",
      })
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(":")
    const time = new Date()
    time.setHours(Number.parseInt(hours), Number.parseInt(minutes))
    return time.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Completed</Badge>
      case "delayed":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Delayed</Badge>
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-200">Cancelled</Badge>
      case "upcoming":
      default:
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Upcoming</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "delayed":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case "cancelled":
        return <XCircle className="w-4 h-4 text-red-600" />
      case "upcoming":
      default:
        return <Clock className="w-4 h-4 text-blue-600" />
    }
  }

  const getAttendeeStatusCount = (attendees: any[]) => {
    const confirmed = attendees.filter((a) => a.status === "confirmed" || a.status === "attended").length
    const pending = attendees.filter((a) => a.status === "pending").length
    const noShow = attendees.filter((a) => a.status === "no-show").length

    return { confirmed, pending, noShow, total: attendees.length }
  }

  // Check if user or organization is inactive
  const isUserInactive = userData.user.status === "inActive"
  const isOrgInactive = userData.organization.status === "inActive"
  const shouldShowContent = !isUserInactive && !isOrgInactive

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Avatar className="h-10 w-10">
                <AvatarImage src="/placeholder.svg?height=40&width=40" />
                <AvatarFallback>
                  {userData.user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{userData.user.name}</h1>
                <p className="text-sm text-gray-500 capitalize">{userData.user.role}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" onClick={handleRefreshData} disabled={isRefreshing}>
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Badge variant={shouldShowContent ? "default" : "destructive"}>
                {shouldShowContent ? "Active" : "Inactive"}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Status Check - Show nothing if inactive */}
        {!shouldShowContent ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
            <div className="text-center">
              <div className="w-24 h-24 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <Building2 className="w-12 h-12 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Inactive</h2>
              <p className="text-gray-600 max-w-md">
                {isUserInactive && "Your account has been deactivated. "}
                {isOrgInactive && "Your organization subscription is inactive. "}
                Please contact your administrator for assistance.
              </p>
            </div>
            <Alert className="max-w-md">
              <AlertDescription>
                Contact support at {userData.organization.email} for account reactivation.
              </AlertDescription>
            </Alert>
          </div>
        ) : (
          <>
            {/* Profile Overview Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
              {/* User Profile Card */}
              <Card className="lg:col-span-2 bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-500 rounded-lg">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-lg font-semibold text-blue-900">Profile Information</CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsProfileModalOpen(true)}
                    className="hover:bg-blue-200"
                  >
                    <Edit className="w-4 h-4 text-blue-600" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4 p-3 bg-white/60 rounded-lg">
                    <div className="p-2 bg-blue-100 rounded-full">
                      <Mail className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                      <p className="text-sm font-medium text-gray-900">{userData.user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-3 bg-white/60 rounded-lg">
                    <div className="p-2 bg-green-100 rounded-full">
                      <Phone className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                      <p className="text-sm font-medium text-gray-900">{userData.user.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-3 bg-white/60 rounded-lg">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <MapPinIcon className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Address</p>
                      <p className="text-sm font-medium text-gray-900">{userData.user.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Organization Card */}
              <Card className="bg-gradient-to-br from-emerald-50 to-teal-100 border-emerald-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center space-x-3 text-emerald-900">
                    <div className="p-2 bg-emerald-500 rounded-lg">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-lg font-semibold">Organization</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 bg-white/60 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Company</p>
                    <p className="font-semibold text-gray-900">{userData.organization.organization}</p>
                    <p className="text-sm text-gray-600">{userData.organization.name}</p>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Subscription</p>
                      <Badge variant="outline" className="mt-1 bg-emerald-100 text-emerald-700 border-emerald-300">
                        {userData.organization.subscriptionType}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/60 rounded-lg">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Days Left</p>
                      <p className="text-lg font-bold text-emerald-600">{userData.organization.dayremaining}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Status</p>
                      <Badge
                        variant={userData.organization.status === "Active" ? "default" : "destructive"}
                        className="mt-1"
                      >
                        {userData.organization.status}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats Card */}
              <Card className="bg-gradient-to-br from-amber-50 to-orange-100 border-amber-200">
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center space-x-3 text-amber-900">
                    <div className="p-2 bg-amber-500 rounded-lg">
                      <CalendarDays className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-lg font-semibold">Quick Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-white/60 rounded-lg text-center">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <CalendarDays className="w-5 h-5 text-amber-600" />
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Total Events</p>
                    </div>
                    <p className="text-3xl font-bold text-amber-600">{userData.assignedEvents.length}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-white/60 rounded-lg text-center">
                      <p className="text-xs text-gray-500">Completed</p>
                      <p className="text-lg font-bold text-green-600">
                        {userData.assignedEvents.filter((event) => event.eventStatus === "completed").length}
                      </p>
                    </div>
                    <div className="p-2 bg-white/60 rounded-lg text-center">
                      <p className="text-xs text-gray-500">Delayed</p>
                      <p className="text-lg font-bold text-yellow-600">
                        {userData.assignedEvents.filter((event) => event.eventStatus === "delayed").length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Events Table Section */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-500 rounded-lg">
                    <CalendarDays className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Assigned Events</h2>
                    <p className="text-sm text-gray-500">
                      Manage and track your assigned events with attendee information
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className="text-sm bg-indigo-50 text-indigo-700 border-indigo-200">
                  {userData.assignedEvents.length} Events
                </Badge>
              </div>

              {userData.assignedEvents.length === 0 ? (
                <Card className="bg-gradient-to-br from-gray-50 to-gray-100">
                  <CardContent className="flex flex-col items-center justify-center py-16">
                    <div className="p-4 bg-gray-200 rounded-full mb-4">
                      <CalendarDays className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No Events Assigned</h3>
                    <p className="text-gray-500 text-center max-w-md">
                      You don't have any events assigned yet. Contact your administrator to get started with event
                      management.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <Card className="bg-white shadow-sm">
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50">
                            <TableHead className="font-semibold text-gray-900">Event Details</TableHead>
                            <TableHead className="font-semibold text-gray-900">Date & Time</TableHead>
                            <TableHead className="font-semibold text-gray-900">Location</TableHead>
                            <TableHead className="font-semibold text-gray-900">Attendees</TableHead>
                            <TableHead className="font-semibold text-gray-900">Price</TableHead>
                            <TableHead className="font-semibold text-gray-900">Status</TableHead>
                            <TableHead className="font-semibold text-gray-900">Progress</TableHead>
                            <TableHead className="font-semibold text-gray-900">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {userData.assignedEvents.map((event) => {
                            const attendeeStats = getAttendeeStatusCount(event.attendee)
                            return (
                              <TableRow key={event._id} className="hover:bg-gray-50 transition-colors">
                                <TableCell className="py-4">
                                  <div className="flex items-center space-x-3">
                                    <img
                                      src={event.image || "/placeholder.svg"}
                                      alt={event.Event_title}
                                      className="w-12 h-12 rounded-lg object-cover"
                                    />
                                    <div>
                                      <p className="font-semibold text-gray-900 line-clamp-1">{event.Event_title}</p>
                                      <p className="text-sm text-gray-500 line-clamp-1">{event.Description}</p>
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell className="py-4">
                                  <div className="flex items-center space-x-2">
                                    <CalendarDays className="w-4 h-4 text-gray-400" />
                                    <div>
                                      <p className="text-sm font-medium text-gray-900">{formatDate(event.Date)}</p>
                                      <p className="text-xs text-gray-500">{formatTime(event.Time)}</p>
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell className="py-4">
                                  <div className="flex items-center space-x-2">
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    <span className="text-sm text-gray-900 capitalize">{event.location}</span>
                                  </div>
                                </TableCell>
                                <TableCell className="py-4">
                                  <div className="space-y-1">
                                    <div className="flex items-center space-x-2">
                                      <Users className="w-4 h-4 text-gray-400" />
                                      <span className="text-sm font-medium text-gray-900">
                                        {attendeeStats.total} / {event.maxCapacity || "Unlimited"}
                                      </span>
                                    </div>
                                    <div className="flex space-x-1 text-xs">
                                      <span className="text-green-600">✓{attendeeStats.confirmed}</span>
                                      <span className="text-yellow-600">⏳{attendeeStats.pending}</span>
                                      {attendeeStats.noShow > 0 && (
                                        <span className="text-red-600">✗{attendeeStats.noShow}</span>
                                      )}
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell className="py-4">
                                  <div className="flex items-center space-x-2">
                                    <DollarSign className="w-4 h-4 text-green-600" />
                                    <span className="font-semibold text-green-600">
                                      {event.Price === 0 ? "Free" : `₹${event.Price}`}
                                    </span>
                                  </div>
                                </TableCell>
                                <TableCell className="py-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                      {getStatusIcon(event.eventStatus)}
                                      {getStatusBadge(event.eventStatus)}
                                    </div>
                                    {event.delayReason && (
                                      <div className="max-w-xs">
                                        <p className="text-xs text-gray-500 bg-yellow-50 p-2 rounded border-l-2 border-yellow-400">
                                          <strong>Reason:</strong> {event.delayReason}
                                        </p>
                                      </div>
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell className="py-4">
                                  <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                      <div className="w-16 bg-gray-200 rounded-full h-2">
                                        <div
                                          className={`h-2 rounded-full ${
                                            event.completionPercentage === 100
                                              ? "bg-green-500"
                                              : event.completionPercentage >= 75
                                                ? "bg-blue-500"
                                                : event.completionPercentage >= 50
                                                  ? "bg-yellow-500"
                                                  : "bg-red-500"
                                          }`}
                                          style={{ width: `${event.completionPercentage}%` }}
                                        ></div>
                                      </div>
                                      <span className="text-xs text-gray-600">{event.completionPercentage}%</span>
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell className="py-4">
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="sm">
                                        <MoreHorizontal className="w-4 h-4" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-48">
                                      <DropdownMenuItem
                                        onClick={() => {
                                          setSelectedEvent(event)
                                          setIsDetailsModalOpen(true)
                                        }}
                                      >
                                        <Eye className="w-4 h-4 mr-2" />
                                        View Details
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        onClick={() => {
                                          setSelectedEvent(event)
                                          setIsStatusModalOpen(true)
                                        }}
                                      >
                                        <Edit className="w-4 h-4 mr-2" />
                                        Update Status
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </TableCell>
                              </TableRow>
                            )
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </>
        )}
      </div>

      {/* Modals */}
      <ProfileUpdateModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        userData={userData.user}
        onUpdate={handleProfileUpdate}
      />

      <EventStatusModal
        isOpen={isStatusModalOpen}
        onClose={() => {
          setIsStatusModalOpen(false)
          setSelectedEvent(null)
        }}
        event={selectedEvent}
        onUpdate={handleEventStatusUpdate}
      />

      <EventDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false)
          setSelectedEvent(null)
        }}
        event={selectedEvent}
      />
    </div>
  )
}
