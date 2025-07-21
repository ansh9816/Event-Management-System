
"use client"

import { useState } from "react"
import {
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  FileText,
  BarChart3,
  Eye,
  CheckCircle,
  XCircle,
  Download,
  Plus,
  Clock,
  CreditCard,
  PieChartIcon,
  ArrowUpRight,
  Target,
  Search,
  CalendarDays,
  ArrowDownRight,
  Info,
} from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { XAxis, YAxis, CartesianGrid, ResponsiveContainer, Area, AreaChart } from "recharts"

  function RevenueDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("month")
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("overview")

  const dashboardStats = {
    totalRevenue: 12500000,
    monthlyRevenue: 1850000,
    lastMonthRevenue: 1620000,
    adminCommission: 250000,
    totalUsers: 15420,
    totalEvents: 2847,
    pendingApprovals: 23,
    activeChats: 12,
    refundsIssued: 125000,
    pendingPayouts: 450000,
  }

  const monthlyTrend = [
    { month: "Jan", revenue: 1200000, commission: 24000 },
    { month: "Feb", revenue: 1350000, commission: 27000 },
    { month: "Mar", revenue: 1450000, commission: 29000 },
    { month: "Apr", revenue: 1620000, commission: 32400 },
    { month: "May", revenue: 1850000, commission: 37000 },
    { month: "Jun", revenue: 1750000, commission: 35000 },
  ]

  const revenueBySource = [
    { name: "Ticket Sales", value: 8500000, color: "#3b82f6", percentage: 68 },
    { name: "Organizer Subscriptions", value: 2000000, color: "#10b981", percentage: 16 },
    { name: "Sponsored Events", value: 1500000, color: "#f59e0b", percentage: 12 },
    { name: "Extra Services", value: 500000, color: "#ef4444", percentage: 4 },
  ]

  const topEvents = [
    {
      name: "Summer Festival",
      revenue: 800000,
      commission: 16000,
      tickets: 3200,
      avgPrice: 250,
      status: "completed",
      organizer: "TechCorp Ltd",
      date: "2024-06-15",
    },
    {
      name: "Innovation Conference",
      revenue: 700000,
      commission: 14000,
      tickets: 2800,
      avgPrice: 250,
      status: "active",
      organizer: "EventPro",
      date: "2024-07-20",
    },
    {
      name: "Startup Expo",
      revenue: 600000,
      commission: 12000,
      tickets: 2000,
      avgPrice: 300,
      status: "upcoming",
      organizer: "BizEvents",
      date: "2024-08-10",
    },
    {
      name: "Tech Conference",
      revenue: 450000,
      commission: 9000,
      tickets: 1800,
      avgPrice: 250,
      status: "completed",
      organizer: "Innovation Hub",
      date: "2024-05-25",
    },
    {
      name: "Art Exhibition",
      revenue: 520000,
      commission: 10400,
      tickets: 2600,
      avgPrice: 200,
      status: "active",
      organizer: "Creative Space",
      date: "2024-07-01",
    },
  ]

  const organizerRevenue = [
    {
      name: "TechCorp Ltd",
      revenue: 2500000,
      commission: 50000,
      events: 12,
      growth: 15.2,
      avatar: "/placeholder.svg?height=32&width=32&text=TC",
    },
    {
      name: "EventPro",
      revenue: 2200000,
      commission: 44000,
      events: 18,
      growth: 8.7,
      avatar: "/placeholder.svg?height=32&width=32&text=EP",
    },
    {
      name: "BizEvents",
      revenue: 1800000,
      commission: 36000,
      events: 15,
      growth: -2.1,
      avatar: "/placeholder.svg?height=32&width=32&text=BE",
    },
    {
      name: "Creative Space",
      revenue: 1500000,
      commission: 30000,
      events: 10,
      growth: 22.5,
      avatar: "/placeholder.svg?height=32&width=32&text=CS",
    },
    {
      name: "Innovation Hub",
      revenue: 1200000,
      commission: 24000,
      events: 8,
      growth: 5.3,
      avatar: "/placeholder.svg?height=32&width=32&text=IH",
    },
  ]

  const paymentStatus = [
    { status: "Paid", count: 2456, amount: 10200000, color: "#10b981", percentage: 85 },
    { status: "Pending", count: 234, amount: 980000, color: "#f59e0b", percentage: 8 },
    { status: "Failed", count: 45, amount: 180000, color: "#ef4444", percentage: 4 },
    { status: "Refunded", count: 112, amount: 450000, color: "#6b7280", percentage: 3 },
  ]

  const recentTransactions = [
    {
      id: "TXN001",
      event: "Summer Festival",
      amount: 25000,
      status: "completed",
      date: "2024-07-20",
      organizer: "TechCorp Ltd",
    },
    {
      id: "TXN002",
      event: "Innovation Conference",
      amount: 18000,
      status: "pending",
      date: "2024-07-19",
      organizer: "EventPro",
    },
    {
      id: "TXN003",
      event: "Art Exhibition",
      amount: 12000,
      status: "completed",
      date: "2024-07-18",
      organizer: "Creative Space",
    },
    {
      id: "TXN004",
      event: "Startup Expo",
      amount: 30000,
      status: "failed",
      date: "2024-07-17",
      organizer: "BizEvents",
    },
    {
      id: "TXN005",
      event: "Tech Conference",
      amount: 22000,
      status: "completed",
      date: "2024-07-16",
      organizer: "Innovation Hub",
    },
  ]

  const calculatePercentageChange = (current: number, previous: number) => {
    const change = ((current - previous) / previous) * 100
    return change.toFixed(1)
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-IN").format(num)
  }

  const formatCurrency = (amt: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amt)

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "bg-green-100 text-green-800 border-green-200",
      upcoming: "bg-blue-100 text-blue-800 border-blue-200",
      completed: "bg-gray-100 text-gray-800 border-gray-200",
      cancelled: "bg-red-100 text-red-800 border-red-200",
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      failed: "bg-red-100 text-red-800 border-red-200",
    }
    return variants[status as keyof typeof variants] || variants.completed
  }

  const filteredEvents = topEvents.filter(
    (event) =>
      event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gray-50/50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Revenue Analytics</h1>
              <p className="text-sm text-gray-600 mt-1">Track and analyze your platform's revenue performance</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search events, organizers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-40">
                  <CalendarDays className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Daily</SelectItem>
                  <SelectItem value="week">Weekly</SelectItem>
                  <SelectItem value="month">Monthly</SelectItem>
                  <SelectItem value="year">Yearly</SelectItem>
                  <SelectItem value="custom">Custom Range</SelectItem>
                </SelectContent>
              </Select>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Export Options</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <FileText className="h-4 w-4 mr-2" />
                    Export as PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <FileText className="h-4 w-4 mr-2" />
                    Export as Excel
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <FileText className="h-4 w-4 mr-2" />
                    Export as CSV
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Report
              </Button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 lg:w-[400px]">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="events">Events</TabsTrigger>
              <TabsTrigger value="organizers">Organizers</TabsTrigger>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Key Metrics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-blue-600"></div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {formatCurrency(dashboardStats.totalRevenue)}
                        </p>
                        <div className="flex items-center text-sm">
                          <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                          <span className="text-green-600 font-medium">+14.2%</span>
                          <span className="text-gray-500 ml-1">vs last period</span>
                        </div>
                      </div>
                      <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <DollarSign className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-500 to-green-600"></div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-600">This Month</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {formatCurrency(dashboardStats.monthlyRevenue)}
                        </p>
                        <div className="flex items-center text-sm">
                          <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                          <span className="text-green-600 font-medium">
                            +{calculatePercentageChange(dashboardStats.monthlyRevenue, dashboardStats.lastMonthRevenue)}
                            %
                          </span>
                          <span className="text-gray-500 ml-1">vs last month</span>
                        </div>
                      </div>
                      <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-orange-600"></div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-600">Commission Earned</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {formatCurrency(dashboardStats.adminCommission)}
                        </p>
                        <div className="flex items-center text-sm">
                          <Target className="h-4 w-4 text-orange-500 mr-1" />
                          <span className="text-gray-600">2% avg rate</span>
                        </div>
                      </div>
                      <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Target className="h-6 w-6 text-orange-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-purple-600"></div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-600">Pending Payouts</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {formatCurrency(dashboardStats.pendingPayouts)}
                        </p>
                        <div className="flex items-center text-sm">
                          <Clock className="h-4 w-4 text-purple-500 mr-1" />
                          <span className="text-gray-600">To be processed</span>
                        </div>
                      </div>
                      <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Clock className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Trend */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2 text-blue-500" />
                        Revenue Trend
                      </div>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="h-4 w-4 text-gray-400" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Monthly revenue and commission trends</p>
                        </TooltipContent>
                      </Tooltip>
                    </CardTitle>
                    <CardDescription>Monthly performance over the last 6 months</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={monthlyTrend}>
                          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                          <XAxis dataKey="month" />
                          <YAxis tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`} />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#3b82f6"
                            fill="#3b82f6"
                            fillOpacity={0.1}
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Revenue by Source */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center">
                        <PieChartIcon className="h-5 w-5 mr-2 text-blue-500" />
                        Revenue Sources
                      </div>
                      <Tooltip>
                        <TooltipTrigger>
                          <Info className="h-4 w-4 text-gray-400" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Breakdown of revenue by different sources</p>
                        </TooltipContent>
                      </Tooltip>
                    </CardTitle>
                    <CardDescription>Distribution of revenue across different channels</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {revenueBySource.map((source, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                            <span className="font-medium text-sm">{source.name}</span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="text-right">
                              <p className="font-semibold text-sm">{formatCurrency(source.value)}</p>
                              <p className="text-xs text-gray-500">{source.percentage}%</p>
                            </div>
                            <div className="w-16">
                              <Progress value={source.percentage} className="h-2" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Payment Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2 text-green-500" />
                    Payment Status Overview
                  </CardTitle>
                  <CardDescription>Current status of all payment transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {paymentStatus.map((status, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border-2 border-dashed"
                        style={{
                          borderColor: `${status.color}40`,
                          backgroundColor: `${status.color}08`,
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-sm">{status.status}</span>
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: status.color }} />
                        </div>
                        <p className="text-lg font-bold mb-1">{formatCurrency(status.amount)}</p>
                        <p className="text-xs text-gray-600">{formatNumber(status.count)} transactions</p>
                        <div className="mt-2">
                          <Progress value={status.percentage} className="h-1" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="events" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2 text-blue-500" />
                    Top Performing Events
                  </CardTitle>
                  <CardDescription>Events ranked by revenue generation and performance metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {filteredEvents.map((event, index) => (
                      <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="font-semibold text-lg">{event.name}</h3>
                              <Badge className={getStatusBadge(event.status)}>{event.status}</Badge>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                              <div>
                                <p className="text-gray-500">Revenue</p>
                                <p className="font-semibold text-green-600">{formatCurrency(event.revenue)}</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Tickets Sold</p>
                                <p className="font-semibold">{formatNumber(event.tickets)}</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Avg Price</p>
                                <p className="font-semibold">{formatCurrency(event.avgPrice)}</p>
                              </div>
                              <div>
                                <p className="text-gray-500">Commission</p>
                                <p className="font-semibold text-blue-600">{formatCurrency(event.commission)}</p>
                              </div>
                            </div>
                            <div className="flex items-center justify-between mt-3 pt-3 border-t">
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Calendar className="h-4 w-4" />
                                <span>{formatDate(event.date)}</span>
                                <Separator orientation="vertical" className="h-4" />
                                <span>{event.organizer}</span>
                              </div>
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="organizers" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2 text-purple-500" />
                    Top Organizers by Revenue
                  </CardTitle>
                  <CardDescription>Performance metrics and revenue contribution by event organizers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {organizerRevenue.map((organizer, index) => (
                      <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={organizer.avatar || "/placeholder.svg"} alt={organizer.name} />
                              <AvatarFallback>
                                {organizer.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h3 className="font-semibold text-lg">{organizer.name}</h3>
                              <p className="text-sm text-gray-600">{organizer.events} events hosted</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold">{formatCurrency(organizer.revenue)}</p>
                            <div className="flex items-center justify-end space-x-1">
                              {organizer.growth > 0 ? (
                                <ArrowUpRight className="h-4 w-4 text-green-500" />
                              ) : (
                                <ArrowDownRight className="h-4 w-4 text-red-500" />
                              )}
                              <span
                                className={`text-sm font-medium ${
                                  organizer.growth > 0 ? "text-green-600" : "text-red-600"
                                }`}
                              >
                                {Math.abs(organizer.growth)}%
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Total Revenue</p>
                            <p className="font-semibold">{formatCurrency(organizer.revenue)}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Commission Earned</p>
                            <p className="font-semibold text-green-600">{formatCurrency(organizer.commission)}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Performance</p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Progress value={(organizer.revenue / 2500000) * 100} className="flex-1 h-2" />
                              <span className="text-xs text-gray-600">
                                {((organizer.revenue / 2500000) * 100).toFixed(0)}%
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="transactions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2 text-green-500" />
                    Recent Transactions
                  </CardTitle>
                  <CardDescription>Latest payment transactions and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentTransactions.map((transaction, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center space-x-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              transaction.status === "completed"
                                ? "bg-green-100"
                                : transaction.status === "pending"
                                  ? "bg-yellow-100"
                                  : "bg-red-100"
                            }`}
                          >
                            {transaction.status === "completed" ? (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            ) : transaction.status === "pending" ? (
                              <Clock className="h-5 w-5 text-yellow-600" />
                            ) : (
                              <XCircle className="h-5 w-5 text-red-600" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold">{transaction.event}</h4>
                            <p className="text-sm text-gray-600">
                              {transaction.organizer} • {formatDate(transaction.date)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-lg">{formatCurrency(transaction.amount)}</p>
                          <Badge className={getStatusBadge(transaction.status)}>{transaction.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </TooltipProvider>
  )
}


export default RevenueDashboard

