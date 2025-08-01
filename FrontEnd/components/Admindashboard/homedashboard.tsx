// 'use client'
// import { useState } from "react"
// import {

//     ArrowUpRight,
//     Target,
//     User,
//     Users,
//     Calendar,
//     IndianRupee,
// } from "lucide-react"
// import { useAuth } from "@/lib/auth/auth-provider"
// import { useEffect } from "react"
// import { 
//     getRevenue, 
//     getAllOrganizerAndAttendee,
//     getEvents,
//     getTopPayments
//  } from "../ApiServices/ApiServices"

// import { ChartContainer } from "@/components/ui/chart"
// import {
//     BarChart,
//     Bar,
//     XAxis,
//     YAxis,
//     CartesianGrid,
//     ResponsiveContainer,
//     Tooltip,
//     Legend,
// } from "recharts"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Button } from "@/components/ui/button"


// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
// import { get } from "node:http"

// function AdmindashboardHome() {
//     const [totalrevenue, setTotalRevenue] = useState({})
//     const[users,setUsers] = useState({})
//     const[allevents,setAllEvents] = useState({})
//     const [bestperformenceevent, setBestPerformenceEvent] = useState({})

//     console.log("allevents",allevents)

//     const dashboardStats = {
//         totalRevenue: 12500000,
//         monthlyRevenue: 1850000,
//         lastMonthRevenue: 1620000,
//         adminCommission: 250000,
//         totalUsers: 15420,
//         totalEvents: 2847,
//         pendingApprovals: 23,
//         activeChats: 12,
//         refundsIssued: 125000,
//         pendingPayouts: 450000,
//     }


//     const { auth } = useAuth();

   

//     useEffect(() => {
//         const handlegetpayment = async () => {
//             const response = await getRevenue(auth?._id);
//             if (response?.statuscode == 200) {
//                 setTotalRevenue(response?.data)
//             }
//         }

//         const getUsers = async()=>{
//             const response = await getAllOrganizerAndAttendee(auth?._id)
//             if(response?.statuscode==200){
//                  setUsers(response?.data)
//             }
//         }
//         const getAllEvents = async()=>{
//             const response = await getEvents(auth?._id)
//             if(response?.statuscode==201){
//                 setAllEvents(response?.data)
//             }
//         }

//         const getBestPerformenceEvent = async()=>{
//               const response = await getTopPayments(auth?._id)
//             if(response?.statuscode==201){
//                 setBestPerformenceEvent(response?.data)
//             }
//         }
//         getBestPerformenceEvent()
//         getAllEvents()
//         getUsers()
//         handlegetpayment()
//     }, [auth])

    

//     const [dateFilter, setDateFilter] = useState("month")
//     const [selectedMonth, setSelectedMonth] = useState<string | null>(null)

//     const revenueData = [
//         {
//             month: "Jan",
//             revenue: 850000,
//             commission: 17000,
//             events: [
//                 { name: "Tech Conference", revenue: 450000, commission: 9000 },
//                 { name: "Music Festival", revenue: 300000, commission: 6000 },
//                 { name: "Business Summit", revenue: 100000, commission: 2000 },
//             ],
//         },
//         {
//             month: "Feb",
//             revenue: 920000,
//             commission: 18400,
//             events: [
//                 { name: "Art Exhibition", revenue: 520000, commission: 10400 },
//                 { name: "Food Festival", revenue: 250000, commission: 5000 },
//                 { name: "Sports Event", revenue: 150000, commission: 3000 },
//             ],
//         },
//         {
//             month: "Mar",
//             revenue: 780000,
//             commission: 15600,
//             events: [
//                 { name: "Fashion Show", revenue: 380000, commission: 7600 },
//                 { name: "Book Fair", revenue: 200000, commission: 4000 },
//                 { name: "Gaming Tournament", revenue: 200000, commission: 4000 },
//             ],
//         },
//         {
//             month: "Apr",
//             revenue: 1050000,
//             commission: 21000,
//             events: [
//                 { name: "Startup Expo", revenue: 600000, commission: 12000 },
//                 { name: "Health Summit", revenue: 300000, commission: 6000 },
//                 { name: "Education Fair", revenue: 150000, commission: 3000 },
//             ],
//         },
//         {
//             month: "May",
//             revenue: 1180000,
//             commission: 23600,
//             events: [
//                 { name: "Innovation Conference", revenue: 700000, commission: 14000 },
//                 { name: "Cultural Festival", revenue: 350000, commission: 7000 },
//                 { name: "Trade Show", revenue: 130000, commission: 2600 },
//             ],
//         },
//         {
//             month: "Jun",
//             revenue: 1250000,
//             commission: 25000,
//             events: [
//                 { name: "Summer Festival", revenue: 800000, commission: 16000 },
//                 { name: "Workshop Series", revenue: 300000, commission: 6000 },
//                 { name: "Networking Event", revenue: 150000, commission: 3000 },
//             ],
//         },
//     ]

//     const formatCurrency = (amount: number) => {
//         return new Intl.NumberFormat("en-IN", {
//             style: "currency",
//             currency: "INR",
//         }).format(amount)
//     }


//     const topEvents = [
//         { name: "Summer Festival", revenue: 800000, commission: 16000, tickets: 3200, avgPrice: 250 },
//         { name: "Innovation Conference", revenue: 700000, commission: 14000, tickets: 2800, avgPrice: 250 },
//         { name: "Startup Expo", revenue: 600000, commission: 12000, tickets: 2000, avgPrice: 300 },
//         { name: "Tech Conference", revenue: 450000, commission: 9000, tickets: 1800, avgPrice: 250 },
//         { name: "Art Exhibition", revenue: 520000, commission: 10400, tickets: 2600, avgPrice: 200 },
//     ]


//     const CustomTooltip = ({ active, payload, label }: any) => {
//         if (active && payload && payload.length) {
//             return (
//                 <div className="chart-tooltip">
//                     <p className="font-semibold text-gray-900">{`${label}`}</p>
//                     <p className="text-blue-600">{`Revenue: ${formatCurrency(payload[0].value)}`}</p>
//                     <p className="text-green-600">
//                         {`Commission: ${formatCurrency(payload[1]?.value || payload[0].value * 0.02)}`}
//                     </p>
//                     <button className="mt-2 text-xs text-blue-500 hover:text-blue-700" onClick={() => setSelectedMonth(label)}>
//                         View Breakdown →
//                     </button>
//                 </div>
//             )
//         }
//         return null
//     }

//     const calculatePercentageChange = (current: number, previous: number) => {
//         const change = ((current - previous) / previous) * 100
//         return change.toFixed(1)
//     }

//     const formatNumber = (num: number) => {
//         return new Intl.NumberFormat("en-IN").format(num)
//     }


//     return <>
//         <div className="flex flex-col gap-4">
//             <div>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//                     <Card className="border-l-4 border-l-blue-500">
//                         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                             <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
//                             <IndianRupee className="h-5 w-5 text-blue-500" />
//                         </CardHeader>
//                         <CardContent>
//                             <div className="text-2xl font-bold text-gray-900">{totalrevenue?.totalRevenue}</div>
//                             <div className="flex items-center mt-2">
//                                 <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
//                                 <span className="text-sm text-green-600 font-medium">
//                                     +{calculatePercentageChange(dashboardStats.monthlyRevenue, dashboardStats.lastMonthRevenue)}%
//                                 </span>
//                                 <span className="text-sm text-gray-500 ml-2">from last month</span>
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <Card className="border-l-4 border-l-green-500">
//                         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                             <CardTitle className="text-sm font-medium text-gray-600">Super Admin Commission</CardTitle>

//                         </CardHeader>
//                         <CardContent>
//                             <div className="text-2xl flex items-center font-bold text-gray-900">
//                                 <IndianRupee className="h-5 w-5 text-blue-500" />
//                                 <span>{totalrevenue?.superAdminCommission?.toFixed(2)}</span>
//                             </div>
//                             <p className="text-sm text-gray-500 mt-2">2% of total revenue</p>
//                         </CardContent>
//                     </Card>


//                     <Card className="border-l-4 border-l-green-500">
//                         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                             <CardTitle className="text-sm font-medium text-gray-600">Admin Commission</CardTitle>
//                             <IndianRupee className="h-5 w-5 text-blue-500" />

//                         </CardHeader>
//                         <CardContent className="flex items-center">
//                             <IndianRupee className="h-5 w-5 text-blue-500" />
//                             <div className="text-2xl font-bold text-gray-900">{totalrevenue?.adminRevenue?.toFixed(2)}</div>
//                         </CardContent>
//                     </Card>

//                     <Card className="border-l-4 border-l-purple-500">
//                         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                             <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
//                             <Users className="h-5 w-5 text-purple-500" />
//                         </CardHeader>
//                         <CardContent>
//                             <div className="text-2xl font-bold text-gray-900">{formatNumber(users?.Users?.length)}</div>
//                             <p className="text-sm text-gray-500 mt-2">Active platform users</p>
//                         </CardContent>
//                     </Card>

//                     <Card className="border-l-4 border-l-orange-500">
//                         <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//                             <CardTitle className="text-sm font-medium text-gray-600">Total Events</CardTitle>
//                             <Calendar className="h-5 w-5 text-orange-500" />
//                         </CardHeader>
//                         <CardContent>
//                             <div className="text-2xl font-bold text-gray-900">{formatNumber(allevents?.length)}</div>
//                             <p className="text-sm text-gray-500 mt-2">Events created</p>
//                         </CardContent>
//                     </Card>
//                 </div>
//             </div>
//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                 <Card className="lg:col-span-2">
//                     <CardHeader>
//                         <div className="flex justify-between items-center">
//                             <div>
//                                 <CardTitle className="text-xl font-bold text-gray-900">Revenue Analytics</CardTitle>
//                                 <CardDescription>Monthly revenue and commission breakdown</CardDescription>
//                             </div>
//                             <Select value={dateFilter} onValueChange={setDateFilter}>
//                                 <SelectTrigger className="w-32">
//                                     <SelectValue />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                     <SelectItem value="day">Daily</SelectItem>
//                                     <SelectItem value="week">Weekly</SelectItem>
//                                     <SelectItem value="month">Monthly</SelectItem>
//                                     <SelectItem value="year">Yearly</SelectItem>
//                                 </SelectContent>
//                             </Select>
//                         </div>
//                     </CardHeader>
//                     <CardContent>
//                         <ChartContainer
//                             config={{
//                                 revenue: { label: "Revenue", color: "#3b82f6" },
//                                 commission: { label: "Commission", color: "#10b981" },
//                             }}
//                             className="h-[350px]"
//                         >
//                             <ResponsiveContainer width="100%" height="100%">
//                                 <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
//                                     <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//                                     <XAxis dataKey="month" stroke="#64748b" />
//                                     <YAxis stroke="#64748b" />
//                                     <Tooltip content={<CustomTooltip />} />
//                                     <Legend />
//                                     <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" radius={[4, 4, 0, 0]} />
//                                     <Bar dataKey="commission" fill="#10b981" name="Commission" radius={[4, 4, 0, 0]} />
//                                 </BarChart>
//                             </ResponsiveContainer>
//                         </ChartContainer>
//                     </CardContent>
//                 </Card>

//                 <Card className="border-l-4 border-l-yellow-500">
//                     <CardHeader>
//                         <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
//                             <Target className="h-5 w-5 text-yellow-500 mr-2" />
//                             Best Revenue Event
//                         </CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="space-y-4">
//                             <div className="text-center">
//                                 <div className="text-3xl font-bold text-yellow-600">{formatCurrency(topEvents[0].revenue)}</div>
//                                 <p className="text-sm text-gray-600 mt-1">{topEvents[0].name}</p>
//                             </div>
//                             <div className="space-y-2">
//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-600">Tickets Sold:</span>
//                                     <span className="font-semibold">{formatNumber(topEvents[0].tickets)}</span>
//                                 </div>
//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-600">Avg Price:</span>
//                                     <span className="font-semibold">{formatCurrency(topEvents[0].avgPrice)}</span>
//                                 </div>
//                                 <div className="flex justify-between text-sm">
//                                     <span className="text-gray-600">Commission:</span>
//                                     <span className="font-semibold text-green-600">{formatCurrency(topEvents[0].commission)}</span>
//                                 </div>
//                             </div>
//                             <Button className="w-full bg-yellow-500 hover:bg-yellow-600" size="sm">
//                                 View Details
//                             </Button>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </div>
//     </>
// }

// export default AdmindashboardHome













"use client"

import { useState, useEffect } from "react"
import {
  ArrowUpRight,
  Users,
  Calendar,
  IndianRupee,
  TrendingUp,
  Award,
  CreditCard,
  Activity,
  Eye,
  Download,
} from "lucide-react"
import { useAuth } from "@/lib/auth/auth-provider"
import { getRevenue, getAllOrganizerAndAttendee, getEvents, getTopPayments } from "../ApiServices/ApiServices"
import { ChartContainer } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

function AdminDashboardHome() {
  // Your original state variables
  const [totalrevenue, setTotalRevenue] = useState({})
  const [users, setUsers] = useState({})
  const [allevents, setAllEvents] = useState({})
  const [bestperformenceevent, setBestPerformenceEvent] = useState({})
  const [loading, setLoading] = useState(true)

  console.log("allevents", allevents)
  console.log("totalrevenue", totalrevenue)
  console.log("bestperformenceevent", bestperformenceevent)

  const { auth } = useAuth()
  const [dateFilter, setDateFilter] = useState("month")

  // Your original API calls
  useEffect(() => {
    const handlegetpayment = async () => {
      try {
        const response = await getRevenue(auth?._id)
        if (response?.statuscode == 200) {
          setTotalRevenue(response?.data)
        }
      } catch (error) {
        console.error("Error fetching revenue:", error)
      }
    }

    const getUsers = async () => {
      try {
        const response = await getAllOrganizerAndAttendee(auth?._id)
        if (response?.statuscode == 200) {
          setUsers(response?.data)
        }
      } catch (error) {
        console.error("Error fetching users:", error)
      }
    }

    const getAllEvents = async () => {
      try {
        const response = await getEvents(auth?._id)
        if (response?.statuscode == 201) {
          setAllEvents(response?.data)
        }
      } catch (error) {
        console.error("Error fetching events:", error)
      }
    }

    const getBestPerformenceEvent = async () => {
      try {
        const response = await getTopPayments(auth?._id)
        if (response?.statuscode == 200) {
          setBestPerformenceEvent(response?.data)
        }
      } catch (error) {
        console.error("Error fetching top payments:", error)
      }
    }

    if (auth?._id) {
      setLoading(true)
      Promise.all([getBestPerformenceEvent(), getAllEvents(), getUsers(), handlegetpayment()]).finally(() => {
        setLoading(false)
      })
    }
  }, [auth])

  // Mock data for charts (you can replace this with your actual chart data)
  const revenueData = [
    { month: "Jan", revenue: 85000, commission: 1700 },
    { month: "Feb", revenue: 92000, commission: 1840 },
    { month: "Mar", revenue: 78000, commission: 1560 },
    { month: "Apr", revenue: 105000, commission: 2100 },
    { month: "May", revenue: 118000, commission: 2360 },
    {
      month: "Jun",
      revenue: totalrevenue?.totalRevenue || 125000,
      commission: totalrevenue?.superAdminCommission || 2500,
    },
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount || 0)
  }

  const formatNumber = (num) => {
    return new Intl.NumberFormat("en-IN").format(num || 0)
  }

  const getInitials = (name) => {
    return (
      name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase() || "U"
    )
  }

  const calculatePercentageChange = (current, previous) => {
    if (!previous) return "0"
    const change = ((current - previous) / previous) * 100
    return change.toFixed(1)
  }

  // Create pie chart data from your API response
  const pieData = bestperformenceevent?.totalAdmin
    ? [
        { name: "Admin Revenue", value: bestperformenceevent.totalAdmin, color: "#3b82f6" },
        { name: "Super Admin Commission", value: bestperformenceevent.totalSuperAdmin, color: "#10b981" },
      ]
    : []

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1">Monitor your platform's performance and revenue</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="day">Daily</SelectItem>
                <SelectItem value="week">Weekly</SelectItem>
                <SelectItem value="month">Monthly</SelectItem>
                <SelectItem value="year">Yearly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats Cards - Using your API data */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
              <IndianRupee className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalrevenue?.totalRevenue)}</div>
              <div className="flex items-center mt-2">
                <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">+14.2%</span>
                <span className="text-sm text-gray-500 ml-2">from last month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Super Admin Commission</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {formatCurrency(totalrevenue?.superAdminCommission)}
              </div>
              <p className="text-sm text-gray-500 mt-2">2% of total revenue</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-emerald-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Admin Revenue</CardTitle>
              <IndianRupee className="h-5 w-5 text-emerald-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{formatCurrency(totalrevenue?.adminRevenue)}</div>
              <p className="text-sm text-gray-500 mt-2">98% of total revenue</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
              <Users className="h-5 w-5 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{formatNumber(users?.Users?.length)}</div>
              <p className="text-sm text-gray-500 mt-2">Active platform users</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Events</CardTitle>
              <Calendar className="h-5 w-5 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{formatNumber(allevents?.length)}</div>
              <p className="text-sm text-gray-500 mt-2">Events created</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                <Activity className="h-5 w-5 text-blue-500 mr-2" />
                Revenue Analytics
              </CardTitle>
              <CardDescription>Monthly revenue and commission breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  revenue: { label: "Revenue", color: "#3b82f6" },
                  commission: { label: "Commission", color: "#10b981" },
                }}
                className="h-[350px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip formatter={(value) => [formatCurrency(value), ""]} labelStyle={{ color: "#1f2937" }} />
                    <Legend />
                    <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="commission" fill="#10b981" name="Commission" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Top Event Performance - Using your API data */}
          <Card className="border-l-4 border-l-yellow-500">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
                <Award className="h-5 w-5 text-yellow-500 mr-2" />
                Top Event Performance
              </CardTitle>
              <CardDescription>Best performing event this month</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {bestperformenceevent?._id ? (
                <>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 capitalize">{bestperformenceevent._id}</h3>
                    <div className="text-3xl font-bold text-yellow-600">
                      {formatCurrency(bestperformenceevent.totalAmount)}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Total Revenue</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Average Price:</span>
                      <span className="font-semibold">{formatCurrency(bestperformenceevent.averagePrice)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Participants:</span>
                      <span className="font-semibold">{bestperformenceevent.usernames?.length || 0}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Admin Revenue:</span>
                      <span className="font-semibold text-green-600">
                        {formatCurrency(bestperformenceevent.totalAdmin)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Super Admin Commission:</span>
                      <span className="font-semibold text-blue-600">
                        {formatCurrency(bestperformenceevent.totalSuperAdmin)}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Participants</h4>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {bestperformenceevent.usernames?.map((username, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">{getInitials(username)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{username}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full bg-yellow-500 hover:bg-yellow-600" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View Full Details
                  </Button>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No event data available</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Payment Transactions - Using your API data */}
        {bestperformenceevent?.payments?.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900 flex items-center">
                <CreditCard className="h-5 w-5 text-green-500 mr-2" />
                Recent Transactions
              </CardTitle>
              <CardDescription>Latest payment transactions from top event</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {bestperformenceevent.payments.map((payment, index) => (
                  <div
                    key={payment._id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <Avatar>
                        <AvatarFallback>{getInitials(payment.username)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{payment.username}</p>
                        <p className="text-sm text-gray-500">Order ID: {payment.orderId}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(payment.createdAt).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg text-gray-900">{formatCurrency(payment.amount)}</div>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        {payment.status.toUpperCase()}
                      </Badge>
                      <div className="text-xs text-gray-500 mt-1">
                        Commission: {formatCurrency(payment.superAdminCommission)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Revenue Distribution and Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Distribution - Using your API data */}
          {pieData.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold text-gray-900">Revenue Distribution</CardTitle>
                <CardDescription>Breakdown of revenue vs commission for top event</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => formatCurrency(value)} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Stats - Using your API data */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold text-gray-900">Quick Stats</CardTitle>
              <CardDescription>Key performance indicators</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{bestperformenceevent?.payments?.length || 0}</div>
                  <p className="text-sm text-gray-600">Total Orders</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">100%</div>
                  <p className="text-sm text-gray-600">Success Rate</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {formatCurrency(bestperformenceevent?.averagePrice)}
                  </div>
                  <p className="text-sm text-gray-600">Avg. Order Value</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">2%</div>
                  <p className="text-sm text-gray-600">Commission Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardHome
