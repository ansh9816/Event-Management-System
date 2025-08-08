
"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { Search, CheckCircle, Clock, User, CreditCard, Calendar, AlertCircle, Loader2, Copy, Mail, Shield } from 'lucide-react'
import { toast } from "@/hooks/use-toast"

// Types
interface BookingData {
  entrycode: string
  ordername: string
  monthName: string
  status: string
  role: string
  username: string
  email: string
  amount: number
  currency: string
  orderId: string
  paymentId: string
  success?: boolean
}

interface ApiResponse {
  statuscode: number
  data: BookingData
  success: boolean
  message?: string
}

interface DetailItem {
  label: string
  value: string | number
  icon: React.ReactNode
  type?: 'text' | 'badge' | 'status' | 'code' | 'email' | 'currency'
  variant?: 'default' | 'secondary' | 'outline' | 'destructive'
}

import { useAuth } from "@/lib/auth/auth-provider"
import { getBookingDetailsByCheckinNo } from "../ApiServices/ApiServices"
export default function BookingDetailsTable() {
  const [checkInNumber, setCheckInNumber] = useState("")
  const [bookingData, setBookingData] = useState<BookingData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { auth } = useAuth()

  const formatAmount = useCallback((amount: number, currency: string): string => {
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency || 'USD'
      }).format(amount)
    } catch {
      return `${currency || 'USD'} ${amount}`
    }
  }, [])

  const copyToClipboard = useCallback(async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied!",
        description: `${label} copied to clipboard`,
      })
    } catch {
      toast({
        title: "Copy failed",
        description: "Unable to copy to clipboard",
        variant: "destructive"
      })
    }
  }, [])

  const validateCheckInNumber = (value: string): boolean => {
    return /^[A-Z]{3}-\d{6}$/.test(value.trim())
  }

  const getBookingDetailsData = useCallback(async () => {
    if (!checkInNumber.trim()) {
      setError("Please enter a check-in number")
      return
    }

    if (!validateCheckInNumber(checkInNumber)) {
      setError("Please enter a valid check-in number (format: EVT-123456)")
      return
    }

    if (!auth?._id) {
      setError("Authentication required. Please log in.")
      return
    }

    try {
      setLoading(true)
      setError(null)
      setBookingData(null)

      const response = await getBookingDetailsByCheckinNo(auth._id, checkInNumber.trim())
      
      if (response.statuscode === 200 && response.success) {
        setBookingData(response.data)
        toast({
          title: "Booking found!",
          description: "Your booking details have been loaded successfully.",
        })
      } else {
        setError(response.message || "Booking not found. Please check your check-in number and try again.")
      }
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || err?.message || "Failed to fetch booking details. Please try again."
      setError(errorMessage)
      toast({
        title: "Search failed",
        description: errorMessage,
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }, [checkInNumber, auth?._id])

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      getBookingDetailsData()
    }
  }

  const basicDetails: DetailItem[] = [
    { 
      label: "Entry Code", 
      value: bookingData?.entrycode || "", 
      icon: <Shield className="h-4 w-4" />,
      type: 'code'
    },
    { 
      label: "Event Name", 
      value: bookingData?.ordername || "", 
      icon: <Calendar className="h-4 w-4" />
    },
    { 
      label: "Month", 
      value: bookingData?.monthName || "", 
      icon: <Clock className="h-4 w-4" />
    },
    { 
      label: "Status", 
      value: bookingData?.status || "", 
      icon: <CheckCircle className="h-4 w-4" />,
      type: 'status'
    },
    { 
      label: "Role", 
      value: bookingData?.role || "", 
      icon: <User className="h-4 w-4" />,
      type: 'badge',
      variant: 'outline'
    }
  ]

  const userDetails: DetailItem[] = [
    { 
      label: "Full Name", 
      value: bookingData?.username || "",
      icon: <User className="h-4 w-4" />
    },
    { 
      label: "Email Address", 
      value: bookingData?.email || "",
      icon: <Mail className="h-4 w-4" />,
      type: 'email'
    }
  ]

  const paymentDetails: DetailItem[] = [
    { 
      label: "Amount", 
      value: bookingData ? formatAmount(bookingData.amount, bookingData.currency) : "",
      icon: <CreditCard className="h-4 w-4" />,
      type: 'currency'
    },
    { 
      label: "Currency", 
      value: bookingData?.currency || "",
      icon: <CreditCard className="h-4 w-4" />,
      type: 'badge'
    },
    { 
      label: "Order ID", 
      value: bookingData?.orderId || "",
      icon: <CreditCard className="h-4 w-4" />,
      type: 'code'
    },
    { 
      label: "Payment ID", 
      value: bookingData?.paymentId || "",
      icon: <CreditCard className="h-4 w-4" />,
      type: 'code'
    },
    { 
      label: "Payment Status", 
      value: bookingData?.status || "",
      icon: <CheckCircle className="h-4 w-4" />,
      type: 'status'
    }
  ]

  const renderTableCell = (detail: DetailItem) => {
    const { value, type, variant = 'default' } = detail

    if (!value) return <span className="text-muted-foreground">-</span>

    switch (type) {
      case 'code':
        return (
          <div className="flex items-center gap-2">
            <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
              {value}
            </code>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(value.toString(), detail.label)}
              className="h-6 w-6 p-0"
            >
              <Copy className="h-3 w-3" />
            </Button>
          </div>
        )
      case 'email':
        return (
          <a 
            href={`mailto:${value}`} 
            className="text-primary hover:underline flex items-center gap-1"
          >
            {value}
          </a>
        )
      case 'status':
        return (
          <Badge variant="default" className="bg-green-500 hover:bg-green-600 capitalize">
            <CheckCircle className="h-3 w-3 mr-1" />
            {value}
          </Badge>
        )
      case 'badge':
        return (
          <Badge variant={variant as any} className="capitalize">
            {value}
          </Badge>
        )
      case 'currency':
        return (
          <span className="text-2xl font-bold text-green-600">
            {value}
          </span>
        )
      default:
        return <span className="font-medium">{value}</span>
    }
  }

  const renderTable = (details: DetailItem[], title: string, description: string, icon: React.ReactNode) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Field</TableHead>
              <TableHead>Value</TableHead>
              <TableHead className="w-[100px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {details.map((detail, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-2">
                    {detail.icon}
                    {detail.label}
                  </div>
                </TableCell>
                <TableCell>
                  {renderTableCell(detail)}
                </TableCell>
                <TableCell>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )

  const renderLoadingSkeleton = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex justify-between items-center">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-4 rounded-full" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="w-full max-w-6xl mx-auto space-y-6">
        {/* Search Form */}
        <Card className="shadow-lg border-0 bg-white/90 backdrop-blur">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl font-bold text-gray-800">
              Find Your Booking
            </CardTitle>
            <CardDescription className="text-gray-600">
              Enter your check-in number to view booking details
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="checkin" className="text-sm font-semibold">
                Check-in Number
              </Label>
              <Input
                id="checkin"
                placeholder="e.g., EVT-440874"
                value={checkInNumber}
                onChange={(e) => {
                  setCheckInNumber(e.target.value.toUpperCase())
                  setError(null)
                }}
                onKeyPress={handleKeyPress}
                className="h-12 text-lg"
                disabled={loading}
                aria-describedby={error ? "error-message" : undefined}
              />
              {error && (
                <Alert variant="destructive" id="error-message">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
            </div>
            <Button 
              onClick={getBookingDetailsData}
              className="w-full h-12 text-base font-semibold"
              disabled={loading || !checkInNumber.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-4 w-4" />
                  Search Booking
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Loading State */}
        {loading && renderLoadingSkeleton()}

        {/* Booking Details */}
        {bookingData && !loading && (
          <div className="space-y-6">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm">
                <TabsTrigger value="overview" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Overview
                </TabsTrigger>
                <TabsTrigger value="user" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  User Info
                </TabsTrigger>
                <TabsTrigger value="payment" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  Payment
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview">
                {renderTable(
                  basicDetails,
                  "Booking Overview",
                  "Essential booking information and status",
                  <Calendar className="h-5 w-5" />
                )}
              </TabsContent>

              <TabsContent value="user">
                {renderTable(
                  userDetails,
                  "User Information",
                  "Personal and identification details",
                  <User className="h-5 w-5" />
                )}
              </TabsContent>

              <TabsContent value="payment">
                {renderTable(
                  paymentDetails,
                  "Payment Information",
                  "Transaction and payment details",
                  <CreditCard className="h-5 w-5" />
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}

        {/* No Results */}
        {!loading && checkInNumber && !bookingData && error && (
          <Card className="text-center py-12 shadow-lg">
            <CardContent>
              <div className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <Search className="h-8 w-8 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">No Booking Found</h3>
                  <p className="text-gray-500 mt-2 max-w-md mx-auto">
                    {error}
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    Please verify your check-in number and try again.
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setCheckInNumber("")
                    setError(null)
                  }}
                  className="mt-4"
                >
                  Try Again
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

