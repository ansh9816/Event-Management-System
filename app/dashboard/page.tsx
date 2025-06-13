"use client"
import { redirect } from "next/navigation"
import { getServerSession } from "@/lib/auth/auth-utils"
import AdminDashboard from "@/components/dashboard/AdminDashboard"
import OrganizerDashboard from "@/components/dashboard/OrganizerDashboard"
import AttendeeDashboard from "@/components/dashboard/AttendeeDashboard"

// export const metadata = {
//   title: "Dashboard | EventHub",
//   description: "Manage your events and view analytics",
// }

export default async function DashboardPage() {
   
     const user = JSON.parse(localStorage.getItem("user"))

  if (!user) {
    redirect("/login")
  }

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
