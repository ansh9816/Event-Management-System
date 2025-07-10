"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import AdminDashboard from "@/components/dashboard/AdminDashboard"
import OrganizerDashboard from "@/components/dashboard/OrganizerDashboard"
import AttendeeDashboard from "@/components/dashboard/AttendeeDashboard"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      router.push("/login")
    } else {
      setUser(JSON.parse(storedUser))
    }
  }, [router])

  if (!user) return null 

   console.log("user",user)

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        {user.role === "admin" && <AdminDashboard />}
        {user.role === "organizer" && <OrganizerDashboard />}
        {user.role === "attendee" && <AttendeeDashboard />}
      </div>
    </div>
  )
}
