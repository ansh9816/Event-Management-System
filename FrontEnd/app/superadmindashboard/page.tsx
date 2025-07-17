"use client"

import { useState } from "react"
 import LoginPage from "@/components/SuperAdminDashBoard/superadminlogin"
 import SuperAdminDashboard from "@/components/SuperAdminDashBoard/superadmindashboard"


export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [adminInfo, setAdminInfo] = useState({
    name: "Super Admin",
    email: "admin@eventmaster.com",
  })

  const handleLoginSuccess = (email: string) => {
    setIsAuthenticated(true)
    setAdminInfo((prev) => ({ ...prev, email }))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setAdminInfo({
      name: "Super Admin",
      email: "admin@eventmaster.com",
    })
  }

  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />
  }
  
  return <SuperAdminDashboard adminInfo={adminInfo} onLogout={handleLogout} />
}
