"use client"

import { useState, useEffect } from "react"
import { Users, Calendar, IndianRupee, Award } from "lucide-react"
import { useAuth } from "@/lib/auth/auth-provider"
import {
  getRevenue,
  getAllOrganizerAndAttendee,
  getEvents,
  getTopPayments,
  getMonthlyRevenue,
  getAdmincommitionfromorganizer,
} from "../ApiServices/ApiServices"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import MonthlyRevenueDashboard from "./monthlyRevenueChartWise"
import CommonLoader from "../commonloader/CommonLoader"

function AdminDashboardHome() {
  const [totalrevenue, setTotalRevenue] = useState<any>({})
  const [users, setUsers] = useState<any>({})
  const [allevents, setAllEvents] = useState<any[]>([])
  const [bestperformenceevent, setBestPerformenceEvent] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const [monthlyRevenue, setMonthlyRevenue] = useState<any>({})
  const [totalcommision, setTotalCommition] = useState<any>({})

  const { auth, isLoading: authLoading } = useAuth()
  const adminId = auth?._id

  useEffect(() => {
    if (authLoading) return

    if (!adminId) {
      setLoading(false)
      return
    }

    let isMounted = true

    const handlegetpayment = async () => {
      try {
        const response = await getRevenue(adminId)
        if (isMounted && (response?.statuscode === 200 || response?.status === 200)) {
          setTotalRevenue(response?.data ?? {})
        }
      } catch (error) {
        console.error("Error fetching revenue:", error)
      }
    }

    const getDashboardearnings = async () => {
      try {
        const response = await getAdmincommitionfromorganizer(adminId)
        if (isMounted && response) {
          setTotalCommition(response)
        }
      } catch (error) {
        console.error("Error fetching commission:", error)
      }
    }

    const getUsers = async () => {
      try {
        const response = await getAllOrganizerAndAttendee(adminId)
        if (isMounted && (response?.statuscode === 200 || response?.status === 200)) {
          setUsers(response?.data ?? {})
        }
      } catch (error) {
        console.error("Error fetching users:", error)
      }
    }

    const getAllEvents = async () => {
      try {
        const response = await getEvents(adminId)
        if (
          isMounted &&
          (response?.statuscode === 200 ||
            response?.statuscode === 201 ||
            response?.status === 200 ||
            response?.status === 201)
        ) {
          const eventData = Array.isArray(response?.data)
            ? response.data
            : Array.isArray(response?.data?.events)
              ? response.data.events
              : []
          setAllEvents(eventData)
        }
      } catch (error) {
        console.error("Error fetching events:", error)
      }
    }

    const getBestPerformenceEvent = async () => {
      try {
        const response = await getTopPayments(adminId)
        if (isMounted && (response?.statuscode === 200 || response?.status === 200)) {
          setBestPerformenceEvent(response?.data ?? {})
        }
      } catch (error) {
        console.error("Error fetching top payments:", error)
      }
    }

    const getMonthlyRevenues = async () => {
      try {
        const response = await getMonthlyRevenue(adminId)
        if (isMounted && (response?.statuscode === 200 || response?.status === 200)) {
          setMonthlyRevenue(response?.data ?? {})
        }
      } catch (error) {
        console.error("Error fetching monthly revenue:", error)
      }
    }

    setLoading(true)

    Promise.allSettled([
      getBestPerformenceEvent(),
      getAllEvents(),
      getUsers(),
      handlegetpayment(),
      getMonthlyRevenues(),
      getDashboardearnings(),
    ]).finally(() => {
      if (isMounted) {
        setLoading(false)
      }
    })

    return () => {
      isMounted = false
    }
  }, [adminId, authLoading])

  const formatCurrency = (amount: any) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(Number(amount) || 0)
  }

  const formatNumber = (num: any) => {
    return new Intl.NumberFormat("en-IN").format(Number(num) || 0)
  }

  const getInitials = (name: any) => {
    return (
      name
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase() || "U"
    )
  }

  if (authLoading || loading) {
    return <CommonLoader />
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-green-400 to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-100">Total Commition</CardTitle>
              <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center">
                <IndianRupee className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {formatCurrency(totalcommision?.totalRevenue)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Total Revenue</CardTitle>
              <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center">
                <IndianRupee className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {formatCurrency(totalrevenue?.totalRevenue)}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-100">Total Users</CardTitle>
              <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">
                {formatNumber(users?.Users?.length)}
              </div>
              <p className="text-sm text-white/80 mt-2">Active platform users</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-100">Total Events</CardTitle>
              <div className="h-12 w-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{formatNumber(allevents?.length)}</div>
              <p className="text-sm text-white/80 mt-2">Events created</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
          <Card className="bg-white shadow-lg">
            <MonthlyRevenueDashboard monthlyRevenue={monthlyRevenue} />
          </Card>

          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow duration-200">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-gray-900 flex items-center">
                <div className="h-8 w-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                  <Award className="h-5 w-5 text-yellow-600" />
                </div>
                Top Event Performance
              </CardTitle>
              <CardDescription className="text-gray-600">
                Best performing event this month
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {bestperformenceevent?._id ? (
                <>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg backdrop-blur-sm">
                    <h3 className="font-semibold text-lg text-gray-900 mb-2 capitalize">
                      {bestperformenceevent._id}
                    </h3>
                    <div className="text-3xl font-bold text-gray-900">
                      {formatCurrency(bestperformenceevent?.totalAmount)}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Total Revenue</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Average Price:</span>
                      <span className="font-semibold text-gray-900">
                        {formatCurrency(bestperformenceevent.averagePrice)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Total Participants:</span>
                      <span className="font-semibold text-gray-900">
                        {bestperformenceevent.usernames?.length || 0}
                      </span>
                    </div>
                  </div>
                  <Separator className="bg-gray-200" />
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Participants</h4>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {bestperformenceevent.usernames?.map((username: string, index: number) => (
                        <div key={index} className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8 ring-2 ring-gray-200">
                            <AvatarFallback className="text-xs bg-yellow-100 text-yellow-600 backdrop-blur-sm">
                              {getInitials(username)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium text-gray-900">{username}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">No event data available</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardHome