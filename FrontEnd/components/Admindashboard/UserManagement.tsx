
"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Users,
  UserPlus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  UserX,
  UserCheck,
  Calendar,
  Clock,
  MapPin,
  Loader2,
} from "lucide-react"
import { registerUserThunk, resetFormData, setFormData } from "../ReduxSlices/UserSlice"
import { useAppDispatch, useAppSelector } from "@/lib/store"
import { useAuth } from "@/lib/auth/auth-provider"
import { useToast } from "../ui/use-toast"
import { getAllOrganizerAndAttendee,EditUsers,DeleteUser } from "../ApiServices/ApiServices"
import { set } from "date-fns"


interface Event {
  _id: string
  Event_title: string
  Description: string
  Date: string
  Time: string
  location: string
  Category: string | null
  Price: number
  Organizer: string | null
  image: string
  createdAt: string
  updatedAt: string
  __v: number
  attendee: any[]
}

interface Person {
  _id: string
  name: string
  email: string
  phone: string
  address: string
  role: "organizer" | "attendee"
  assignedEvents: string[] // Event IDs for organizers
  status: "Active" | "Inactive"
  createdAt: string
  updatedAt: string
}

function UserManagement() {
  const sampleEvents: Event[] = [
    {
      _id: "687257163a01f738ae0af556",
      Event_title: "Wedding Ceremony",
      Description: "Navazih wedding",
      Date: "2025-12-06T18:30:00.000Z",
      Time: "10AM",
      location: "Mumbai",
      Category: "Wedding",
      Price: 50,
      Organizer: null,
      image:
        "https://res.cloudinary.com/dwowpsw9w/image/upload/v1752323861/Event_Management_System/l2bfb0yy0wzpdzsgelwk.jpg",
      createdAt: "2025-07-12T12:37:42.453Z",
      updatedAt: "2025-07-14T15:26:47.090Z",
      __v: 0,
      attendee: [],
    },
    {
      _id: "687257163a01f738ae0af557",
      Event_title: "Tech Conference 2025",
      Description: "Annual technology conference",
      Date: "2025-08-15T09:00:00.000Z",
      Time: "9AM",
      location: "Delhi",
      Category: "Conference",
      Price: 100,
      Organizer: null,
      image: "/placeholder.svg?height=200&width=300&text=Tech+Conference",
      createdAt: "2025-07-12T12:37:42.453Z",
      updatedAt: "2025-07-14T15:26:47.090Z",
      __v: 0,
      attendee: [],
    },
    {
      _id: "687257163a01f738ae0af558",
      Event_title: "Music Festival",
      Description: "Summer music festival",
      Date: "2025-09-20T16:00:00.000Z",
      Time: "4PM",
      location: "Goa",
      Category: "Music",
      Price: 75,
      Organizer: null,
      image: "/placeholder.svg?height=200&width=300&text=Music+Festival",
      createdAt: "2025-07-12T12:37:42.453Z",
      updatedAt: "2025-07-14T15:26:47.090Z",
      __v: 0,
      attendee: [],
    },
  ]

  const sampleUsers: Person[] = [
    {
      _id: "user1",
      name: "Rahul Sharma",
      email: "rahul.sharma@example.com",
      phone: "+91 9876543210",
      address: "123 MG Road, Mumbai, Maharashtra",
      role: "organizer",
      assignedEvents: ["687257163a01f738ae0af556"],
      status: "Active",
      createdAt: "2025-07-18T06:10:55.200Z",
      updatedAt: "2025-07-19T04:21:09.519Z",
    },
    {
      _id: "user2",
      name: "Priya Singh",
      email: "priya.singh@example.com",
      phone: "+91 9876543211",
      address: "456 CP, New Delhi",
      role: "organizer",
      assignedEvents: ["687257163a01f738ae0af557"],
      status: "Active",
      createdAt: "2025-07-19T03:16:56.689Z",
      updatedAt: "2025-07-19T03:54:29.177Z",
    },
    {
      _id: "user3",
      name: "Amit Kumar",
      email: "amit.kumar@example.com",
      phone: "+91 9876543212",
      address: "789 Brigade Road, Bangalore",
      role: "attendee",
      assignedEvents: [],
      status: "Active",
      createdAt: "2025-07-20T06:10:55.200Z",
      updatedAt: "2025-07-20T04:21:09.519Z",
    },
    {
      _id: "user4",
      name: "Sneha Patel",
      email: "sneha.patel@example.com",
      phone: "+91 9876543213",
      address: "321 FC Road, Pune",
      role: "attendee",
      assignedEvents: [],
      status: "Inactive",
      createdAt: "2025-07-21T03:16:56.689Z",
      updatedAt: "2025-07-21T03:54:29.177Z",
    },
  ]

  const { toast } = useToast()
  const[isloading,setIsLoading] = useState(false)
  const [users, setUsers] = useState<Person[]>(sampleUsers)
  const [events, setEvents] = useState<Event[]>(sampleEvents)
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<"all" | "Active" | "Inactive">("all")
  const [roleFilter, setRoleFilter] = useState<"all" | "organizer" | "attendee">("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<Person | null>(null)
  const [deleteConfirmUser, setDeleteConfirmUser] = useState<Person | null>(null)
  const [deactivateConfirmUser, setDeactivateConfirmUser] = useState<Person | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(6)
  const [newUser, setNewUser] = useState({
 
  })


  const dispatch = useAppDispatch();
  const { formdata, loading } = useAppSelector((state) => state.user)

  const { auth } = useAuth()
  
  const [eventAssignmentUser, setEventAssignmentUser] = useState<Person | null>(null)
  const [tempAssignedEvents, setTempAssignedEvents] = useState<string[]>([])

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm) ||
      user.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    const matchesRole = roleFilter === "all" || user.role === roleFilter
    return matchesSearch && matchesStatus && matchesRole
  })


  // Pagination logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex)

  // Reset to first page when filters change
  const handleFilterChange = () => {
    setCurrentPage(1)
  }


  const handleEditUser = (user: Person) => {
    setEditingUser(user)
    setNewUser({
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      role: user.role,
      userId: user._id,
      organizationId: auth?._id,
      assignedEvents: user.assignedEvents,
    })
  }

   const hadleEditedUser = async () => {
    setIsLoading(true)
    const response = await EditUsers(newUser)
    if(response?.statuscode == 200){
      fetchUsers()
      toast({
        title: "Success",
        description: response?.message,
      })
      fetchUsers()
      setIsLoading(false)
    }else{
      setIsLoading(false)
      toast({
        title: "Error",
        description: response?.message,
        variant: "destructive",
      })
    }
   }
  


  const fetchUsers = async () => {
    const response = await getAllOrganizerAndAttendee(auth._id)
    if (response?.statuscode == 200) {
      setUsers(response?.data?.Users)
    }
  }

  useEffect(() => {

    fetchUsers()
  }, [auth])



   
  const handleDeleteUser = async (userId:string) => {
     setIsLoading(true)
    const response = await DeleteUser(auth?._id,userId)
    if(response?.statuscode == 200){
      fetchUsers()
      toast({
        title: "Success",
        description: response?.message || "User deleted successfully",
      })
       setIsLoading(false)
       setDeleteConfirmUser(null)
    }else{
       setIsLoading(false)
      toast({
        title: "Error",
        description: response?.message || "Failed to delete user",
        variant: "destructive",
      })
    } 
  }

  const handleToggleUserStatus = (userId: string) => {
    setUsers(
      users.map((user) =>
        user._id === userId
          ? {
            ...user,
            status: user.status === "Active" ? "Inactive" : "Active",
            updatedAt: new Date().toISOString(),
          }
          : user,
      ),
    )
    setDeactivateConfirmUser(null)
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getStatusBadgeColor = (status: string) => {
    return status === "Active"
      ? "bg-green-100 text-green-800 hover:bg-green-200"
      : "bg-red-100 text-red-800 hover:bg-red-200"
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "organizer":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "attendee":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getEventTitle = (eventId: string) => {
    const event = events.find((e) => e._id === eventId)
    return event ? event.Event_title : "Unknown Event"
  }

  const getUnassignedEvents = () => {
    return events.filter((event) => !event.Organizer)
  }

  const handleEventAssignmentForAdd = (eventId: string, checked: boolean) => {
    if (checked) {
      setNewUser({ ...newUser, assignedEvents: [...newUser.assignedEvents, eventId] })
    } else {
      setNewUser({ ...newUser, assignedEvents: newUser.assignedEvents.filter((id) => id !== eventId) })
    }
  }

  const handleEventAssignmentForEdit = (eventId: string, checked: boolean) => {
    if (checked) {
      setNewUser({ ...newUser, assignedEvents: [...newUser.assignedEvents, eventId] })
    } else {
      setNewUser({ ...newUser, assignedEvents: newUser.assignedEvents.filter((id) => id !== eventId) })
    }
  }

  const handleEventAssignmentForDialog = (eventId: string, checked: boolean) => {
    if (checked) {
      setTempAssignedEvents([...tempAssignedEvents, eventId])
    } else {
      setTempAssignedEvents(tempAssignedEvents.filter((id) => id !== eventId))
    }
  }

  const handleEventAssignmentUser = (user: Person) => {
    setEventAssignmentUser(user)
    setTempAssignedEvents(user.assignedEvents)
  }

  const handleChangeUser = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    dispatch(setFormData({ [name]: value }))
  }

  const handleSubmitUser = async () => {
    const resposne = await dispatch(registerUserThunk(formdata))
    if (resposne.type === "user/registerUserThunk/fulfilled" && resposne.payload?.statuscode === 201) {
      toast({
        title: "Account created",
        description: resposne.payload.message || "Your account has been created successfully.",
      });
      dispatch(resetFormData());
      fetchUsers()
      // setIsCreateDialogOpen(false)
    } else {
      toast({
        title: "Error",
        description:
          resposne.payload ||
          "Something went wrong while creating your account.",
        variant: "destructive",
      });
    }
  }


  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            User Management
          </h1>
          <p className="text-muted-foreground">Manage organizers and attendees</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl">
              <UserPlus className="w-4 h-4 mr-2" />
              Add User
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
              <DialogDescription>Add a new organizer or attendee to the system.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formdata?.name}
                  onChange={(e) => handleChangeUser(e)}
                  placeholder="Enter full name"
                  className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formdata?.email}
                  onChange={(e) => handleChangeUser(e)}
                  placeholder="Enter email address"
                  className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="number"
                  value={formdata?.phone}
                  onChange={(e) => handleChangeUser(e)}
                  placeholder="Enter phone number"
                  className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  name="address"
                  value={formdata?.address}
                  onChange={(e) => handleChangeUser(e)}
                  placeholder="Enter full address"
                  className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                />
              </div>


              <div className="grid gap-2">
                <Label htmlFor="address">Password</Label>
                <Input
                  id="password"
                  name="password"
                  value={formdata?.password}
                  onChange={(e) => handleChangeUser(e)}
                  placeholder="Enter your password"
                  className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">Role</Label>
                <Select
                  name="role"
                  value={formdata?.role}
                  onValueChange={(value) => handleChangeUser({ target: { name: "role", value } })}
                >
                  <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-blue-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="organizer">organizer</SelectItem>
                    <SelectItem value="attendee">attendee</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formdata?.role === "organizer" && (
                <div className="grid gap-2">
                  <Label>Assign Events</Label>
                  <div className="max-h-40 overflow-y-auto border rounded-md p-3 space-y-2">
                    {getUnassignedEvents().map((event) => (
                      <div key={event._id} className="flex items-center space-x-2">
                        <Checkbox
                          id={event._id}
                          checked={newUser.assignedEvents.includes(event._id)}
                          onCheckedChange={(checked) => handleEventAssignmentForAdd(event._id, checked as boolean)}
                        />
                        <Label htmlFor={event._id} className="text-sm cursor-pointer">
                          {event.Event_title} - {formatDate(event.Date)}
                        </Label>
                      </div>
                    ))}
                    {getUnassignedEvents().length === 0 && (
                      <p className="text-sm text-muted-foreground">No unassigned events available</p>
                    )}
                  </div>
                </div>
              )}


            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleSubmitUser}
                className="bg-blue-600 hover:bg-blue-700">
                {
                  loading ? <div className="flex items-center justify-center">
                    <Loader2 className="w-4 h-4  animate-spin" />
                    <span className="ml-2">creating...</span>
                  </div> : "Add User"
                }
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gray-100 border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Total Users</CardTitle>
            <Users className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">{users.length}</div>
            <p className="text-xs text-gray-600">{users.filter((u) => u.status === "Active").length} active</p>
          </CardContent>
        </Card>
        <Card className="bg-gray-100 border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Organizers</CardTitle>
            <Users className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">{users.filter((u) => u.role === "organizer").length}</div>
            <p className="text-xs text-gray-600">
              {users.filter((u) => u.role === "organizer" && u.status === "Active").length} active
            </p>
          </CardContent>
        </Card>
        <Card className="bg-gray-100 border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Attendees</CardTitle>
            <Users className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">{users.filter((u) => u.role === "attendee").length}</div>
            <p className="text-xs text-gray-600">
              {users.filter((u) => u.role === "attendee" && u.status === "Active").length} active
            </p>
          </CardContent>
        </Card>
        <Card className="bg-gray-100 border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Total Events</CardTitle>
            <Users className="h-4 w-4 text-gray-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-800">{events.length}</div>
            <p className="text-xs text-gray-600">{events.filter((e) => e.Organizer).length} assigned</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and View Toggle */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-lg shadow-sm border">
        <div className="flex gap-4 items-center flex-wrap">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                handleFilterChange()
              }}
              className="pl-10 w-64 transition-all duration-200 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(value: "all" | "Active" | "Inactive") => {
              setStatusFilter(value)
              handleFilterChange()
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={roleFilter}
            onValueChange={(value: "all" | "organizer" | "attendee") => {
              setRoleFilter(value)
              handleFilterChange()
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="organizer">Organizer</SelectItem>
              <SelectItem value="attendee">Attendee</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2">
          <Button
            variant={viewMode === "cards" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("cards")}
            className="transition-all duration-200"
          >
            <Users className="w-4 h-4 mr-2" />
            Cards
          </Button>
          <Button
            variant={viewMode === "table" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("table")}
            className="transition-all duration-200"
          >
            <Users className="w-4 h-4 mr-2" />
            Table
          </Button>
        </div>
      </div>

      {/* Users Display */}
      {viewMode === "cards" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedUsers.map((user) => (
            <Card
              key={user._id}
              className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="ring-2 ring-offset-2 ring-blue-100 group-hover:ring-blue-200 transition-all duration-300">
                      <AvatarImage src={`/placeholder.svg?height=40&width=40&text=${getInitials(user.name)}`} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg group-hover:text-blue-600 transition-colors duration-200">
                        {user.name}
                      </CardTitle>
                      <div className="flex gap-2 mt-1">
                        <Badge
                          className={`${getStatusBadgeColor(user.status)} transition-all duration-200 cursor-default`}
                        >
                          {user.status}
                        </Badge>
                        <Badge className={`${getRoleBadgeColor(user.role)} transition-all duration-200 cursor-default`}>
                          {user.role}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-100 rounded-full"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 animate-in slide-in-from-right-2 duration-200">
                      <DropdownMenuItem
                        onClick={() => handleEditUser(user)}
                        className="cursor-pointer hover:bg-blue-50 transition-colors duration-150"
                      >
                        <Edit className="w-4 h-4 mr-2 text-blue-600" />
                        Edit User
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleEventAssignmentUser(user)}
                        className="cursor-pointer hover:bg-purple-50 transition-colors duration-150"
                      >
                        <Calendar className="w-4 h-4 mr-2 text-purple-600" />
                        Assign Events
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setDeactivateConfirmUser(user)}
                        className="cursor-pointer hover:bg-orange-50 transition-colors duration-150"
                      >
                        {user.status === "Active" ? (
                          <>
                            <UserX className="w-4 h-4 mr-2 text-orange-600" />
                            Deactivate
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-4 h-4 mr-2 text-green-600" />
                            Activate
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => setDeleteConfirmUser(user)}
                        className="cursor-pointer hover:bg-red-50 text-red-600 transition-colors duration-150"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete User
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-muted-foreground hover:text-blue-600 transition-colors duration-200">
                    <Users className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground hover:text-blue-600 transition-colors duration-200">
                    <Users className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span className="truncate">{user.phone}</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground hover:text-blue-600 transition-colors duration-200">
                    <Users className="w-4 h-4 mr-2 flex-shrink-0" />
                    <span className="truncate">{user.address}</span>
                  </div>
                  {user.role === "organizer" && user.assignedEvents.length > 0 && (
                    <div className="text-sm">
                      <span className="font-medium text-muted-foreground">Assigned Events:</span>
                      <div className="mt-1 space-y-1">
                        {user.assignedEvents.map((eventId) => (
                          <div key={eventId} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                            {getEventTitle(eventId)}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="shadow-lg">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-gray-50">
                <TableHead className="font-semibold">User</TableHead>
                <TableHead className="font-semibold">Email</TableHead>
                <TableHead className="font-semibold">Phone</TableHead>
                <TableHead className="font-semibold">Address</TableHead>
                <TableHead className="font-semibold">Role</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
                <TableHead className="font-semibold">Assigned Events</TableHead>
                <TableHead className="text-right font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedUsers.map((user) => (
                <TableRow key={user._id} className="hover:bg-gray-50 transition-colors duration-150 group">
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8 ring-1 ring-gray-200">
                        <AvatarImage src={`/placeholder.svg?height=32&width=32&text=${getInitials(user.name)}`} />
                        <AvatarFallback className="text-xs bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium group-hover:text-blue-600 transition-colors duration-200">
                        {user.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell className="text-muted-foreground">{user.phone}</TableCell>
                  <TableCell className="text-muted-foreground max-w-xs truncate">{user.address}</TableCell>
                  <TableCell>
                    <Badge className={`${getRoleBadgeColor(user.role)} transition-all duration-200`}>{user.role}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getStatusBadgeColor(user.status)} transition-all duration-200`}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {user.role === "organizer" && user.assignedEvents.length > 0 ? (
                      <div className="space-y-1">
                        {user.assignedEvents.slice(0, 2).map((eventId) => (
                          <div key={eventId} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                            {getEventTitle(eventId)}
                          </div>
                        ))}
                        {user.assignedEvents.length > 2 && (
                          <div className="text-xs text-muted-foreground">+{user.assignedEvents.length - 2} more</div>
                        )}
                      </div>
                    ) : (
                      <span className="text-muted-foreground text-sm">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-100"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 animate-in slide-in-from-right-2 duration-200">
                        <DropdownMenuItem
                          onClick={() => handleEditUser(user)}
                          className="cursor-pointer hover:bg-blue-50 transition-colors duration-150"
                        >
                          <Edit className="w-4 h-4 mr-2 text-blue-600" />
                          Edit User
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleEventAssignmentUser(user)}
                          className="cursor-pointer hover:bg-purple-50 transition-colors duration-150"
                        >
                          <Calendar className="w-4 h-4 mr-2 text-purple-600" />
                          Assign Events
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDeactivateConfirmUser(user)}
                          className="cursor-pointer hover:bg-orange-50 transition-colors duration-150"
                        >
                          {user.status === "Active" ? (
                            <>
                              <UserX className="w-4 h-4 mr-2 text-orange-600" />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-4 h-4 mr-2 text-green-600" />
                              Activate
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => setDeleteConfirmUser(user)}
                          className="cursor-pointer hover:bg-red-50 text-red-600 transition-colors duration-150"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete User
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Pagination */}
      {filteredUsers.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-lg shadow-sm border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Show</span>
            <Select
              value={itemsPerPage.toString()}
              onValueChange={(value) => {
                setItemsPerPage(Number(value))
                setCurrentPage(1)
              }}
            >
              <SelectTrigger className="w-20 h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6">6</SelectItem>
                <SelectItem value="12">12</SelectItem>
                <SelectItem value="24">24</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
            <span>of {filteredUsers.length} users</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="transition-all duration-200 hover:bg-blue-50"
            >
              <Users className="w-4 h-4" />
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum
                if (totalPages <= 5) {
                  pageNum = i + 1
                } else if (currentPage <= 3) {
                  pageNum = i + 1
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i
                } else {
                  pageNum = currentPage - 2 + i
                }
                return (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-8 h-8 p-0 transition-all duration-200 ${currentPage === pageNum ? "bg-blue-600 hover:bg-blue-700" : "hover:bg-blue-50"
                      }`}
                  >
                    {pageNum}
                  </Button>
                )
              })}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="transition-all duration-200 hover:bg-blue-50"
            >
              Next
              <Users className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </div>
        </div>
      )}

      {/* Event Assignment Dialog */}
      <Dialog open={!!eventAssignmentUser} onOpenChange={() => setEventAssignmentUser(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Assign Events to {eventAssignmentUser?.name}</DialogTitle>
            <DialogDescription>Select which events this organizer should host.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="grid gap-4">
              <div className="text-sm font-medium text-muted-foreground mb-2">Available Events:</div>
              <div className="max-h-96 overflow-y-auto space-y-3">
                {events
                  .filter((event) => !event.Organizer || event.Organizer === eventAssignmentUser?._id)
                  .map((event) => (
                    <Card key={event._id} className="p-4 hover:shadow-md transition-all duration-200">
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id={`assign-${event._id}`}
                          checked={tempAssignedEvents.includes(event._id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setTempAssignedEvents([...tempAssignedEvents, event._id])
                            } else {
                              setTempAssignedEvents(tempAssignedEvents.filter((id) => id !== event._id))
                            }
                          }}
                          className="mt-1"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <Label htmlFor={`assign-${event._id}`} className="text-base font-medium cursor-pointer">
                              {event.Event_title}
                            </Label>
                            <Badge variant="outline" className="ml-2">
                              ₹{event.Price}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{event.Description}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDate(event.Date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {event.Time}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {event.location}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                {events.filter((event) => !event.Organizer || event.Organizer === eventAssignmentUser?._id).length ===
                  0 && (
                    <div className="text-center py-8">
                      <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4 opacity-50" />
                      <p className="text-muted-foreground">No events available for assignment</p>
                    </div>
                  )}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEventAssignmentUser(null)}>
              Cancel
            </Button>
            <Button
               
              className="bg-purple-600 hover:bg-purple-700"
            >
              Assign Events
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
        <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>Update user information and event assignments.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Name</Label>
              <Input
                id="edit-name"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                placeholder="Enter full name"
                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-email">Email</Label>
              <Input
                id="edit-email"
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                placeholder="Enter email address"
                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-phone">Phone</Label>
              <Input
                id="edit-phone"
                value={newUser.phone}
                onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })}
                placeholder="Enter phone number"
                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-address">Address</Label>
              <Input
                id="edit-address"
                value={newUser.address}
                onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
                placeholder="Enter full address"
                className="transition-all duration-200 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-role">Role</Label>
              <Select
                value={newUser.role}
                onValueChange={(value: "organizer" | "attendee") =>
                  setNewUser({
                    ...newUser,
                    role: value,
                    assignedEvents: value === "attendee" ? [] : newUser.assignedEvents,
                  })
                }
              >
                <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-blue-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="organizer">Organizer</SelectItem>
                  <SelectItem value="attendee">Attendee</SelectItem>
                </SelectContent>
              </Select>
            </div>

          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingUser(null)}>
              Cancel
            </Button>
            <Button onClick={hadleEditedUser} className="bg-blue-600 hover:bg-blue-700">
              {
                isloading 
                ? <div className="flex items-center justify-center">
                   <Loader2 className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"/>
                   <span>updating</span>
                </div> 
                : "Upadte User"
              }
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteConfirmUser} onOpenChange={() => setDeleteConfirmUser(null)}>
        <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col items-center justify-center space-y-4">
            <Users className="w-16 h-16 text-red-600" />
            <h3 className="text-xl font-semibold text-red-600">Are you sure?</h3>
            <p className="text-sm text-muted-foreground">
              This action cannot be undone. This will permanently delete the user{" "}
              <span className="font-semibold">{deleteConfirmUser?.name}</span> and remove all their data from the
              system.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setDeleteConfirmUser(null)}>
                Cancel
              </Button>
              <Button
                onClick={() => deleteConfirmUser && handleDeleteUser(deleteConfirmUser?._id)}
                className="bg-red-600 hover:bg-red-700"
              >
                 {
                   isloading 
                   ? <div className="flex items-center justify-center gap-2">
                      <Loader2 className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"/>
                      <span>deleting...</span>
                   </div> 
                   : "Delete User"
                 }
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Deactivate/Activate Confirmation Dialog */}
      <Dialog open={!!deactivateConfirmUser} onOpenChange={() => setDeactivateConfirmUser(null)}>
        <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col items-center justify-center space-y-4">
            <Users className="w-16 h-16 text-orange-600" />
            <h3 className="text-xl font-semibold text-orange-600">
              {deactivateConfirmUser?.status === "Active" ? "Deactivate" : "Activate"} User
            </h3>
            <p className="text-sm text-muted-foreground">
              Are you sure you want to {deactivateConfirmUser?.status === "Active" ? "deactivate" : "activate"}{" "}
              <span className="font-semibold">{deactivateConfirmUser?.name}</span>?
              {deactivateConfirmUser?.status === "Active" && (
                <span className="block mt-2 text-orange-600 font-medium">
                  ⚠️ This user will lose access to the system.
                </span>
              )}
            </p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setDeactivateConfirmUser(null)}>
                Cancel
              </Button>
              <Button
                onClick={() => deactivateConfirmUser && handleToggleUserStatus(deactivateConfirmUser._id)}
                className={
                  deactivateConfirmUser?.status === "Active"
                    ? "bg-orange-600 hover:bg-orange-700"
                    : "bg-green-600 hover:bg-green-700"
                }
              >
                {deactivateConfirmUser?.status === "Active" ? "Deactivate" : "Activate"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {filteredUsers.length === 0 && (
        <Card className="p-12 text-center shadow-lg">
          <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-xl font-semibold mb-2 text-gray-700">No users found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm || statusFilter !== "all" || roleFilter !== "all"
              ? "Try adjusting your search or filter criteria."
              : "Get started by adding your first user."}
          </p>
          {(searchTerm || statusFilter !== "all" || roleFilter !== "all") && (
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setStatusFilter("all")
                setRoleFilter("all")
                setCurrentPage(1)
              }}
              className="mt-2"
            >
              Clear Filters
            </Button>
          )}
        </Card>
      )}
    </div>
  )
}

export default UserManagement

