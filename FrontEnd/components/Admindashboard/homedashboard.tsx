'use client'
import { useState } from "react"
import {
    DollarSign,
    TrendingUp,
    Bell,
    MessageSquare,
    Settings,
    ArrowUpRight,
    Target,
    User,
    Users,
    Calendar,
} from "lucide-react"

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
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

  function AdmindashboardHome() {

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

    const [dateFilter, setDateFilter] = useState("month")
    const [selectedMonth, setSelectedMonth] = useState<string | null>(null)

    const revenueData = [
        {
            month: "Jan",
            revenue: 850000,
            commission: 17000,
            events: [
                { name: "Tech Conference", revenue: 450000, commission: 9000 },
                { name: "Music Festival", revenue: 300000, commission: 6000 },
                { name: "Business Summit", revenue: 100000, commission: 2000 },
            ],
        },
        {
            month: "Feb",
            revenue: 920000,
            commission: 18400,
            events: [
                { name: "Art Exhibition", revenue: 520000, commission: 10400 },
                { name: "Food Festival", revenue: 250000, commission: 5000 },
                { name: "Sports Event", revenue: 150000, commission: 3000 },
            ],
        },
        {
            month: "Mar",
            revenue: 780000,
            commission: 15600,
            events: [
                { name: "Fashion Show", revenue: 380000, commission: 7600 },
                { name: "Book Fair", revenue: 200000, commission: 4000 },
                { name: "Gaming Tournament", revenue: 200000, commission: 4000 },
            ],
        },
        {
            month: "Apr",
            revenue: 1050000,
            commission: 21000,
            events: [
                { name: "Startup Expo", revenue: 600000, commission: 12000 },
                { name: "Health Summit", revenue: 300000, commission: 6000 },
                { name: "Education Fair", revenue: 150000, commission: 3000 },
            ],
        },
        {
            month: "May",
            revenue: 1180000,
            commission: 23600,
            events: [
                { name: "Innovation Conference", revenue: 700000, commission: 14000 },
                { name: "Cultural Festival", revenue: 350000, commission: 7000 },
                { name: "Trade Show", revenue: 130000, commission: 2600 },
            ],
        },
        {
            month: "Jun",
            revenue: 1250000,
            commission: 25000,
            events: [
                { name: "Summer Festival", revenue: 800000, commission: 16000 },
                { name: "Workshop Series", revenue: 300000, commission: 6000 },
                { name: "Networking Event", revenue: 150000, commission: 3000 },
            ],
        },
    ]

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
        }).format(amount)
    }


    const topEvents = [
        { name: "Summer Festival", revenue: 800000, commission: 16000, tickets: 3200, avgPrice: 250 },
        { name: "Innovation Conference", revenue: 700000, commission: 14000, tickets: 2800, avgPrice: 250 },
        { name: "Startup Expo", revenue: 600000, commission: 12000, tickets: 2000, avgPrice: 300 },
        { name: "Tech Conference", revenue: 450000, commission: 9000, tickets: 1800, avgPrice: 250 },
        { name: "Art Exhibition", revenue: 520000, commission: 10400, tickets: 2600, avgPrice: 200 },
    ]


    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="chart-tooltip">
                    <p className="font-semibold text-gray-900">{`${label}`}</p>
                    <p className="text-blue-600">{`Revenue: ${formatCurrency(payload[0].value)}`}</p>
                    <p className="text-green-600">
                        {`Commission: ${formatCurrency(payload[1]?.value || payload[0].value * 0.02)}`}
                    </p>
                    <button className="mt-2 text-xs text-blue-500 hover:text-blue-700" onClick={() => setSelectedMonth(label)}>
                        View Breakdown →
                    </button>
                </div>
            )
        }
        return null
    }

    const calculatePercentageChange = (current: number, previous: number) => {
        const change = ((current - previous) / previous) * 100
        return change.toFixed(1)
    }

    const formatNumber = (num: number) => {
        return new Intl.NumberFormat("en-IN").format(num)
    }


    return <>
        <div className="flex flex-col gap-4">
            <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="border-l-4 border-l-blue-500">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">Total Revenue</CardTitle>
                            <DollarSign className="h-5 w-5 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-900">{formatCurrency(dashboardStats.totalRevenue)}</div>
                            <div className="flex items-center mt-2">
                                <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
                                <span className="text-sm text-green-600 font-medium">
                                    +{calculatePercentageChange(dashboardStats.monthlyRevenue, dashboardStats.lastMonthRevenue)}%
                                </span>
                                <span className="text-sm text-gray-500 ml-2">from last month</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-green-500">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">Admin Commission</CardTitle>
                            <TrendingUp className="h-5 w-5 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-900">{formatCurrency(dashboardStats.adminCommission)}</div>
                            <p className="text-sm text-gray-500 mt-2">2% of total revenue</p>
                        </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-purple-500">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">Total Users</CardTitle>
                            <Users className="h-5 w-5 text-purple-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-900">{formatNumber(dashboardStats.totalUsers)}</div>
                            <p className="text-sm text-gray-500 mt-2">Active platform users</p>
                        </CardContent>
                    </Card>

                    <Card className="border-l-4 border-l-orange-500">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-gray-600">Total Events</CardTitle>
                            <Calendar className="h-5 w-5 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-900">{formatNumber(dashboardStats.totalEvents)}</div>
                            <p className="text-sm text-gray-500 mt-2">Events created</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <div>
                                <CardTitle className="text-xl font-bold text-gray-900">Revenue Analytics</CardTitle>
                                <CardDescription>Monthly revenue and commission breakdown</CardDescription>
                            </div>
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
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend />
                                    <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" radius={[4, 4, 0, 0]} />
                                    <Bar dataKey="commission" fill="#10b981" name="Commission" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-yellow-500">
                    <CardHeader>
                        <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
                            <Target className="h-5 w-5 text-yellow-500 mr-2" />
                            Best Revenue Event
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-600">{formatCurrency(topEvents[0].revenue)}</div>
                                <p className="text-sm text-gray-600 mt-1">{topEvents[0].name}</p>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Tickets Sold:</span>
                                    <span className="font-semibold">{formatNumber(topEvents[0].tickets)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Avg Price:</span>
                                    <span className="font-semibold">{formatCurrency(topEvents[0].avgPrice)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Commission:</span>
                                    <span className="font-semibold text-green-600">{formatCurrency(topEvents[0].commission)}</span>
                                </div>
                            </div>
                            <Button className="w-full bg-yellow-500 hover:bg-yellow-600" size="sm">
                                View Details
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </>
}

export default AdmindashboardHome