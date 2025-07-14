// "use client"

// import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
// import { useRouter } from "next/navigation"
// import { getCurrentUser } from "@/components/ApiServices/ApiServices" 
 
 

// interface User{
//   id: string,
//   name: string,
//   email: string,
//   role: string
// }
// interface AuthContextType {
//   auth:null,
//   setAuth:()=>void,
//   loading: boolean
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined)

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [auth, setAuth] = useState<User | null>(null)
//   const [isLoading, setIsLoading] = useState(true)
  

//   useEffect(()=>{
//       const authUser = async()=>{
//          try {
//              setIsLoading(true);
//              const userData = await getCurrentUser()
              
//               if(userData?.data){
//                  setAuth(userData?.data)
//               }
//          } catch (error) {
//             setAuth(null)
//          }finally{
//            setIsLoading(false)
//          }
//       }
//       authUser()
//   },[])

//   return <AuthContext.Provider value={{ auth, setAuth, isLoading }}>{children}</AuthContext.Provider>
// }

// export function useAuth() {
//   const context = useContext(AuthContext)
//   if (context === undefined) {
//     throw new Error("useAuth must be used within an AuthProvider")
//   }
//   return context
// }





"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from "react"
import { getCurrentUser } from "@/components/ApiServices/ApiServices"

interface User {
  id: string
  name: string
  email: string
  role: string
}

interface AuthContextType {
  auth: User | null
  setAuth: (user: User | null) => void
  refreshUser: () => Promise<void>         
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [auth, setAuth] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // ✅ create reusable refresh function
  const refreshUser = useCallback(async () => {
    try {
      setIsLoading(true)
      const response = await getCurrentUser()
      if (response?.data) {
        setAuth(response.data)
      } else {
        setAuth(null)
      }
    } catch (error) {
      console.error("Failed to fetch current user", error)
      setAuth(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  return (
    <AuthContext.Provider value={{ auth, setAuth, refreshUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

