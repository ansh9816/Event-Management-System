"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, CheckCircle, ArrowUpRight, Search } from "lucide-react"
import { motion } from "framer-motion"
import AttendeeBookingsTable from "@/components/dashboard/AttendeeBookingsTable"
import { fetchAttendeeStats } from "@/lib/api"
import { useAuth } from "@/lib/auth/auth-provider"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

const data = [
  { name: "Upcoming", value: 3 },
  { name: "Past", value: 12 },
]

const COLORS = ["#8b5cf6", "#6366f1"]

export default function AttendeeDashboard() {
  const { auth } = useAuth()
  const [stats, setStats] = useState({
    upcomingEvents: 0,
    pastEvents: 0,
    totalBookings: 0,
  })
  const [isLoading, setIsLoading] = useState(false)

  // useEffect(() => {
  //   const getStats = async () => {
  //     if (!auth) return

  //     try {
  //       const data = await fetchAttendeeStats(user.id)
  //       setStats(data)
  //     } catch (error) {
  //       console.error("Error fetching stats:", error)
  //     } finally {
  //       setIsLoading(false)
  //     }
  //   }

  //   getStats()
  // }, [user])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text">My Dashboard</h1>
          <p className="text-muted-foreground">Manage your event bookings</p>
        </div>
        <Button asChild className="rounded-full">
          <Link href="/events">
            <Search className="mr-2 h-4 w-4" />
            Browse Events
          </Link>
        </Button>
      </div>

      <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Upcoming Events"
          value={stats.upcomingEvents}
          icon={Calendar}
          description="Events you're attending soon"
          change="Next on Jul 15"
          isLoading={isLoading}
          color="bg-blue-100 text-blue-600"
          variants={item}
        />
        <StatsCard
          title="Past Events"
          value={stats.pastEvents}
          icon={Clock}
          description="Events you've attended"
          change="Last on Jun 20"
          isLoading={isLoading}
          color="bg-purple-100 text-purple-600"
          variants={item}
        />
        <StatsCard
          title="Total Bookings"
          value={auth?.registered_attendees?.length}
          icon={CheckCircle}
          description="All your event registrations"
          change="+2 this month"
          isLoading={isLoading}
          color="bg-green-100 text-green-600"
          variants={item}
        />
      </motion.div>

      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="text-lg font-medium">Event Distribution</CardTitle>
              <CardDescription>Upcoming vs past events</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
              View Details
              <ArrowUpRight className="ml-1 h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>My Bookings</CardTitle>
            <CardDescription>Manage your event registrations</CardDescription>
          </CardHeader>
          <CardContent>
            <AttendeeBookingsTable />
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}

interface StatsCardProps {
  title: string
  value: number
  icon: React.ElementType
  description: string
  change?: string
  isLoading: boolean
  color: string
  variants?: any
}

function StatsCard({ title, value, icon: Icon, description, change, isLoading, color, variants }: StatsCardProps) {
  return (
    <motion.div variants={variants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
      <Card className="overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium">{title}</CardTitle>
          <div className={`${color} p-2 rounded-full`}>
            <Icon className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="h-8 bg-gray-200 rounded animate-pulse w-16 mb-1"></div>
          ) : (
            <div className="text-2xl font-bold">{value.toLocaleString()}</div>
          )}
          <p className="text-xs text-muted-foreground">{description}</p>
          {change && (
            <p className="text-xs text-green-600 mt-2 flex items-center">
              <ArrowUpRight className="mr-1 h-3 w-3" />
              {change}
            </p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
