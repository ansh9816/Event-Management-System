"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/components/ui/use-toast"
import { useAuth } from "@/lib/auth/auth-provider"
import {UserCheck} from "lucide-react"
 
const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
  role: z.string({
    required_error: "Please select a role.",
  }),
})

 const user = JSON.parse(localStorage.getItem("user"));


type FormValues = z.infer<typeof formSchema>

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()
  const { login } = useAuth()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      role:""
    },
  })

   const checkValidation = () => {
  const { email, password, role } = form.getValues(); 
    console.log("email passworrd role",email,password,role)
  if (user.email !== email) {
    return toast({
      title: "Invalid email",
      description: "Please enter a valid email address.",
      variant: "destructive",
    });
  }

  if (user.password !== password) {
    return toast({
      title: "Invalid password",
      description: "Please enter a valid password.",
      variant: "destructive",
    });
  }

  if (user.role !== role) {
    return toast({
      title: "Invalid role",
      description: "Please select a valid role.",
      variant: "destructive",
    });
  }
  switch (role) {
    case  "admin":
      router.push("/dashboard")
      break;
    case "organizer":
      router.push("/organizer");
      break;
    case "attendee":
      router.push("/attendee");
      break;
    default:
      toast({
        title: "Unknown role",
        description: "This role is not recognized.",
        variant: "destructive",
      });
  }
};

  
  const onSubmit = async (data: FormValues) => {
    setIsLoading(true)
    try {
      // await login(data.email, data.password)

      checkValidation()
      
      toast({
        title: "Login successful",
        description: "You have been logged in successfully.",
      })
      router.push("/dashboard")
    } catch (error) {
      toast({
        title: "Login failed",
        description: "Invalid email or password. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const fillCredentials = (role: string) => {
    if (role === "admin") {
      form.setValue("email", "admin@events.com")
      form.setValue("password", "admin123")
    } else if (role === "organizer") {
      form.setValue("email", "organizer@events.com")
      form.setValue("password", "org123")
    } else {
      form.setValue("email", "attendee@events.com")
      form.setValue("password", "user123")
    }
  }

  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-center">Login to EventHub</CardTitle>
        <CardDescription className="text-center">Enter your credentials to access your account</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="admin" onClick={() => fillCredentials("admin")}>
              Admin
            </TabsTrigger>
            <TabsTrigger value="organizer" onClick={() => fillCredentials("organizer")}>
              Organizer
            </TabsTrigger>
            <TabsTrigger value="attendee" onClick={() => fillCredentials("attendee")}>
              Attendee
            </TabsTrigger>
          </TabsList>
          <TabsContent value="admin" className="text-sm text-muted-foreground">
            <p>Admin credentials:</p>
            <p>Email: admin@events.com</p>
            <p>Password: admin123</p>
          </TabsContent>
          <TabsContent value="organizer" className="text-sm text-muted-foreground">
            <p>Organizer credentials:</p>
            <p>Email: organizer@events.com</p>
            <p>Password: org123</p>
          </TabsContent>
          <TabsContent value="attendee" className="text-sm text-muted-foreground">
            <p>Attendee credentials:</p>
            <p>Email: attendee@events.com</p>
            <p>Password: user123</p>
          </TabsContent>
          <TabsContent value="login" className="space-y-4">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="your.email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••••" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

            <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center">
                  <UserCheck className="mr-2 h-4 w-4 text-primary" />I am registering as
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="border-gray-300 focus-visible:ring-primary">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="attendee">Attendee (Join Events)</SelectItem>
                    <SelectItem value="organizer">Organizer (Host Events)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Logging in..." : "Login"}
                </Button>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <div className="text-sm text-center text-muted-foreground">
          <Link href="/forgot-password" className="text-primary hover:underline">
            Forgot password?
          </Link>
        </div>
        <div className="text-sm text-center text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-primary hover:underline">
            Register
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}
