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
 
import { useToast } from "@/components/ui/use-toast"
import { useAuth } from "@/lib/auth/auth-provider"
 
import { useAppDispatch,useAppSelector } from "@/lib/store"
import { setloginformdata ,resetloginformdata} from "../ReduxSlices/UserSlice"
import {Loader2} from "lucide-react"
import { loginUserThunk } from "../ReduxSlices/UserSlice"
 
const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
   
})

 


type FormValues = z.infer<typeof formSchema>

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false)

  const {loginformdata,loading} = useAppSelector((state) => state.user)

   
   

  const dispatch = useAppDispatch()
  const router = useRouter()
  const { toast } = useToast()
  const { refreshUser } = useAuth()

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email:  loginformdata.email,
      password: loginformdata.password,
    },
  })
   
     const handleloginFormChange = (field: string, value: string) => {
       form.setValue(field, value);
       dispatch(setloginformdata({ [field]: value }));
     }


    // const onSubmit = (data: FormValues) => {
    //   dispatch(loginUserThunk(data))
    //     .then((res) => {
          
    //       if (
    //         res.type === "user/loginUserThunk/fulfilled" &&
    //         res.payload?.statuscode === 201
    //       ) {
    //         toast({
    //           title: "Login successful",
    //           description: "You have been logged in successfully.",
    //         });
    //         localStorage.setItem("user", JSON.stringify(res.payload.data));
    //         const userString = localStorage.getItem("user")
    //            if(userString){
    //             const user = JSON.parse(userString)
    //             switch (user?.role) {
    //             case  "admin":
    //               router.push("/dashboard")
    //               break;
    //             case "organizer":
    //               router.push("/dashboard");
    //               break;
    //             case "attendee":
    //               router.push("/dashboard");
    //               break;
    //             default:
    //               toast({
    //                 title: "Unknown role",
    //                 description: "This role is not recognized.",
    //                 variant: "destructive",
    //               });
    //           }
    //            }
    //         dispatch(resetloginformdata());
    //       } else {
    //         // Handle rejected payload here if needed
    //         toast({
    //           title: "Error",
    //           description:
    //             res.payload ||
    //             "Something went wrong while creating your account.",
    //           variant: "destructive",
    //         });
    //       }
    //     })
    //     .catch((error) => {
    //       // NOTE: This `.catch()` only catches JS/dispatch-level errors, not rejected thunk
    //       toast({
    //         title: "Error",
    //         description:
    //           error.message ||
    //           "Something went wrong while creating your account.",
    //         variant: "destructive",
    //       });
    //     });
    // }



//   const onSubmit = (data: FormValues) => {
//   dispatch(loginUserThunk(data))
//     .then((res) => {
//       if (
//         res.type === "user/loginUserThunk/fulfilled" &&
//         res.payload?.statuscode === 201
//       ) {
//         toast({
//           title: "Login successful",
//           description: "You have been logged in successfully.",
//         });

//         const { user, accessToken } = res.payload.data;

        
//         localStorage.setItem("accessToken", accessToken);

//         // ✅ Optional: also store user if needed
//         localStorage.setItem("user", JSON.stringify(user));

//         // ✅ Navigate based on role
//         switch (user?.role) {
//           case "admin":
//           case "organizer":
//           case "attendee":
//             router.push("/dashboard");
//             break;
//           default:
//             toast({
//               title: "Unknown role",
//               description: "This role is not recognized.",
//               variant: "destructive",
//             });
//         }

//         dispatch(resetloginformdata());
//       } else {
//         toast({
//           title: "Login Failed",
//           description:
//             res.payload?.message ||
//             "Something went wrong while logging in.",
//           variant: "destructive",
//         });
//       }
//     })
//     .catch((error) => {
//       toast({
//         title: "Error",
//         description:
//           error.message || "Something went wrong during login.",
//         variant: "destructive",
//       });
//     });
// };



const onSubmit = async (data: FormValues) => {
  try {
    const res = await dispatch(loginUserThunk(data)).unwrap();

     
    if (res?.statuscode === 201) {
      toast({
        title: "Login successful",
        description: "You have been logged in successfully.",
      });
       
       await refreshUser()
      const { user, accessToken } = res.data;

      console.log(user, accessToken);

      // ✅ Store token and user
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("user", JSON.stringify(user));

      // ✅ Navigate based on role
      switch (user?.role) {
        case "admin":
        case "organizer":
        case "attendee":
          router.push("/dashboard");
          break;
        default:
          toast({
            title: "Unknown role",
            description: "This role is not recognized.",
            variant: "destructive",
          });
      }

      dispatch(resetloginformdata());
    } else {
      toast({
        title: "Login Failed",
        description:
          res.message || "Something went wrong while logging in.",
        variant: "destructive",
      });
    }
  } catch (error: any) {
    toast({
      title: "Error",
      description:
        error?.message || "Something went wrong during login.",
      variant: "destructive",
    });
  }
};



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
                        <Input
                         placeholder="your.email@example.com"
                          {...field}
                           onChange={(e) => {
                              field.onChange(e);
                              handleloginFormChange("email", e.target.value);
                           }}
                          />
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
                        <Input 
                        type="password" 
                        placeholder="••••••••" {...field} 
                        onChange={(e) => {
                          field.onChange(e);
                          handleloginFormChange("password", e.target.value);
                        }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

            
                <Button 
                type="submit" 
                className="w-full flex justify-center items-center bg-primary " disabled={loading}>
                  {loading ?  <div className="flex items-center justify-center gap-1">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                     <span>loading...</span>
                  </div> : "Login"}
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
