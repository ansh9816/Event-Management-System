"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { toast } from "@/hooks/use-toast"
import {
  AlertTriangle,
  Calendar,
  CreditCard,
  LogOut,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Shield,
  TrendingUp,
  Users,
  UserX,
  User,
} from "lucide-react"

interface AdminInfo {
  name: string
  email: string
}

interface SuperAdminDashboardProps {
  adminInfo: AdminInfo
  onLogout: () => void
}

// Mock data for demonstration
const mockAdmins = [
  {
    id: 1,
    name: "Rajesh Kumar",
    email: "rajesh@company.com",
    company: "Tech Solutions Pvt Ltd",
    subscriptionType: "Monthly",
    subscriptionStatus: "Active",
    daysRemaining: 15,
    totalEvents: 45,
    lastLogin: "2024-01-15",
    autoRenewal: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@events.com",
    company: "Event Masters",
    subscriptionType: "Yearly",
    subscriptionStatus: "Active",
    daysRemaining: 120,
    totalEvents: 78,
    lastLogin: "2024-01-14",
    autoRenewal: false,
  },
  {
    id: 3,
    name: "Amit Singh",
    email: "amit@weddings.in",
    company: "Wedding Planners",
    subscriptionType: "Monthly",
    subscriptionStatus: "Expiring Soon",
    daysRemaining: 3,
    totalEvents: 23,
    lastLogin: "2024-01-13",
    autoRenewal: true,
  },
  {
    id: 4,
    name: "Sneha Patel",
    email: "sneha@corporate.com",
    company: "Corporate Events Co",
    subscriptionType: "Monthly",
    subscriptionStatus: "Expired",
    daysRemaining: -2,
    totalEvents: 67,
    lastLogin: "2024-01-10",
    autoRenewal: false,
  },
]

export default function SuperAdminDashboard({ adminInfo, onLogout }: SuperAdminDashboardProps) {
  const [admins, setAdmins] = useState(mockAdmins)
  const [searchTerm, setSearchTerm] = useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    company: "",
    subscriptionType: "Monthly",
  })

  const filteredAdmins = admins.filter(
    (admin) =>
      admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      admin.company.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const totalAdmins = admins.length
  const activeSubscriptions = admins.filter((admin) => admin.subscriptionStatus === "Active").length
  const expiringSoon = admins.filter((admin) => admin.subscriptionStatus === "Expiring Soon").length
  const totalRevenue = admins.reduce((sum, admin) => {
    const price = admin.subscriptionType === "Monthly" ? 999 : 9999
    return admin.subscriptionStatus === "Active" ? sum + price : sum
  }, 0)

  const handleCloseSubscription = (adminId: number) => {
    setAdmins(
      admins.map((admin) =>
        admin.id === adminId
          ? { ...admin, subscriptionStatus: "Expired", daysRemaining: 0, autoRenewal: false }
          : admin,
      ),
    )
    toast({
      title: "Subscription Closed",
      description: "Admin subscription has been successfully closed.",
    })
  }

  const handleToggleAutoRenewal = (adminId: number) => {
    setAdmins(admins.map((admin) => (admin.id === adminId ? { ...admin, autoRenewal: !admin.autoRenewal } : admin)))
    toast({
      title: "Auto Renewal Updated",
      description: "Auto renewal setting has been updated.",
    })
  }

  const handleCreateAdmin = () => {
    if (!newAdmin.name || !newAdmin.email || !newAdmin.company) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    const newAdminData = {
      id: admins.length + 1,
      ...newAdmin,
      subscriptionStatus: "Active" as const,
      daysRemaining: newAdmin.subscriptionType === "Monthly" ? 30 : 365,
      totalEvents: 0,
      lastLogin: new Date().toISOString().split("T")[0],
      autoRenewal: true,
    }

    setAdmins([...admins, newAdminData])
    setNewAdmin({ name: "", email: "", company: "", subscriptionType: "Monthly" })
    setIsCreateDialogOpen(false)
    toast({
      title: "Admin Created",
      description: "New admin account has been created successfully.",
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100 font-poppins">Active</Badge>
      case "Expiring Soon":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 font-poppins">Expiring Soon</Badge>
      case "Expired":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100 font-poppins">Expired</Badge>
      default:
        return (
          <Badge variant="secondary" className="font-poppins">
            {status}
          </Badge>
        )
    }
  }

  const handleLogout = () => {
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    })
    setTimeout(() => {
      onLogout()
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50/50 font-poppins">
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg">
          <div className="p-6">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-lg font-bold text-gray-900 font-poppins">EventMaster Pro</h1>
                <p className="text-xs text-gray-500 font-inter">Super Admin</p>
              </div>
            </div>
          </div>

          <nav className="px-4 space-y-2">
            <a
              href="#"
              className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-blue-600 bg-blue-50 font-poppins"
            >
              <Users className="h-4 w-4" />
              Admin Management
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-poppins"
            >
              <CreditCard className="h-4 w-4" />
              Billing & Payments
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-poppins"
            >
              <TrendingUp className="h-4 w-4" />
              Analytics
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 font-poppins"
            >
              <Settings className="h-4 w-4" />
              Settings
            </a>
          </nav>

          {/* Admin Info & Logout */}
          <div className="absolute bottom-4 left-4 right-4 space-y-3">
            <div className="p-3 bg-gray-50">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-gray-600" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate font-poppins">{adminInfo.name}</p>
                  <p className="text-xs text-gray-500 truncate font-inter">{adminInfo.email}</p>
                </div>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="justify-start bg-transparent hover:bg-red-50 hover:text-red-600 font-poppins px-3 py-2"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 font-poppins">Admin Management Dashboard</h1>
              <p className="text-gray-600 mt-2 font-inter">Manage all admin users and their subscriptions</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium font-poppins">Total Admins</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-poppins">{totalAdmins}</div>
                  <p className="text-xs text-muted-foreground font-inter">Active users on platform</p>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium font-poppins">Active Subscriptions</CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600 font-poppins">{activeSubscriptions}</div>
                  <p className="text-xs text-muted-foreground font-inter">Currently paying users</p>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium font-poppins">Expiring Soon</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600 font-poppins">{expiringSoon}</div>
                  <p className="text-xs text-muted-foreground font-inter">Need attention</p>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium font-poppins">Monthly Revenue</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold font-poppins">₹{totalRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground font-inter">From active subscriptions</p>
                </CardContent>
              </Card>
            </div>

            {/* Admin Management Section */}
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-poppins">Admin Users</CardTitle>
                    <CardDescription className="font-inter">
                      Manage all admin accounts and their subscriptions
                    </CardDescription>
                  </div>
                  <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="font-poppins">
                        <Plus className="h-4 w-4 mr-2" />
                        Create Admin
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle className="font-poppins">Create New Admin</DialogTitle>
                        <DialogDescription className="font-inter">
                          Add a new admin user to the event management system.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="name" className="font-poppins">
                            Full Name
                          </Label>
                          <Input
                            id="name"
                            value={newAdmin.name}
                            onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                            placeholder="Enter full name"
                            className="font-inter"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="email" className="font-poppins">
                            Email
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            value={newAdmin.email}
                            onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                            placeholder="Enter email address"
                            className="font-inter"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="company" className="font-poppins">
                            Company
                          </Label>
                          <Input
                            id="company"
                            value={newAdmin.company}
                            onChange={(e) => setNewAdmin({ ...newAdmin, company: e.target.value })}
                            placeholder="Enter company name"
                            className="font-inter"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="subscription" className="font-poppins">
                            Subscription Type
                          </Label>
                          <Select
                            value={newAdmin.subscriptionType}
                            onValueChange={(value) => setNewAdmin({ ...newAdmin, subscriptionType: value })}
                          >
                            <SelectTrigger className="font-inter">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Monthly" className="font-inter">
                                Monthly (₹999/month)
                              </SelectItem>
                              <SelectItem value="Yearly" className="font-inter">
                                Yearly (₹9,999/year)
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button type="submit" onClick={handleCreateAdmin} className="font-poppins">
                          Create Admin
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-2 mb-4">
                  <Search className="h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search admins by name, email, or company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm font-inter"
                  />
                </div>

                <div className="shadow-sm">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-poppins">Admin Details</TableHead>
                        <TableHead className="font-poppins">Company</TableHead>
                        <TableHead className="font-poppins">Subscription</TableHead>
                        <TableHead className="font-poppins">Status</TableHead>
                        <TableHead className="font-poppins">Days Remaining</TableHead>
                        <TableHead className="font-poppins">Auto Renewal</TableHead>
                        <TableHead className="font-poppins">Events</TableHead>
                        <TableHead className="font-poppins">Last Login</TableHead>
                        <TableHead className="text-right font-poppins">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAdmins.map((admin) => (
                        <TableRow key={admin.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium font-poppins">{admin.name}</div>
                              <div className="text-sm text-gray-500 font-inter">{admin.email}</div>
                            </div>
                          </TableCell>
                          <TableCell className="font-inter">{admin.company}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="font-poppins">
                              {admin.subscriptionType}
                            </Badge>
                          </TableCell>
                          <TableCell>{getStatusBadge(admin.subscriptionStatus)}</TableCell>
                          <TableCell>
                            <span
                              className={`font-poppins ${
                                admin.daysRemaining < 0
                                  ? "text-red-600 font-medium"
                                  : admin.daysRemaining <= 7
                                    ? "text-yellow-600 font-medium"
                                    : "text-green-600"
                              }`}
                            >
                              {admin.daysRemaining < 0 ? "Expired" : `${admin.daysRemaining} days`}
                            </span>
                          </TableCell>
                          <TableCell>
                            <Switch
                              checked={admin.autoRenewal}
                              onCheckedChange={() => handleToggleAutoRenewal(admin.id)}
                              disabled={admin.subscriptionStatus === "Expired"}
                            />
                          </TableCell>
                          <TableCell className="font-poppins">{admin.totalEvents}</TableCell>
                          <TableCell className="font-inter">{admin.lastLogin}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel className="font-poppins">Actions</DropdownMenuLabel>
                                <DropdownMenuItem className="font-inter">
                                  <Calendar className="mr-2 h-4 w-4" />
                                  View Events
                                </DropdownMenuItem>
                                <DropdownMenuItem className="font-inter">
                                  <CreditCard className="mr-2 h-4 w-4" />
                                  Billing History
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => handleCloseSubscription(admin.id)}
                                  className="text-red-600 font-inter"
                                  disabled={admin.subscriptionStatus === "Expired"}
                                >
                                  <UserX className="mr-2 h-4 w-4" />
                                  Close Subscription
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
