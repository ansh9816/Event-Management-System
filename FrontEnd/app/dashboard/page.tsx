"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import AdminDashboard from "@/components/dashboard/AdminDashboard"
import OrganizerDashboard from "@/components/dashboard/OrganizerDashboard"
import AttendeeDashboard from "@/components/dashboard/AttendeeDashboard"
import { useAuth } from "@/lib/auth/auth-provider"

export default function DashboardPage() {
    const router = useRouter()
    const{auth} = useAuth()
      

  useEffect(() => {
    // const storedUser = localStorage.getItem("user")
    if (!auth) {
      router.push("/login")
    }  
  }, [router])

  if (!auth) return null 

   

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        {auth?.role === "admin" && <AdminDashboard />}
        {auth?.role === "organizer" && <OrganizerDashboard />}
        {auth?.role === "attendee" && <AttendeeDashboard />}
      </div>
    </div>
  )
}
