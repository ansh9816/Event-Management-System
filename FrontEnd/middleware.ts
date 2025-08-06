
// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";
 
// export function middleware(request: NextRequest) {
//   const role = request.cookies.get("role")?.value;
//   const { pathname } = request.nextUrl;
  
//   // Publicly accessible routes
//   const publicPaths = ["/", "/login", "/signup", "/contact", "/events"];

//   //  Allow public routes, event details (dynamic), and verify-enquiry
//   if (
//     publicPaths.includes(pathname) ||
//     pathname.startsWith("/events/") ||
//     pathname.startsWith("/verify-enquiry/")
//   ) {
//     return NextResponse.next();
//   }
   
//   // If no role (not authenticated), redirect to login
//   if (!role) {
//     return NextResponse.redirect(new URL("/login", request.url));
//   }
   
//   // Admin Routes Access
//   if (role === "admin") {
//     const adminAllowed = ["/", "/events", "/contact", "/dashboard"];
//     if (adminAllowed.includes(pathname) || pathname.startsWith("/events/")) {
//       return NextResponse.next();
//     } else {
//       return NextResponse.redirect(new URL("/dashboard", request.url));
//     }
//   }
  

//   // Organizer Routes Access
//   if (role === "organizer") {
//     const organizerAllowed = ["/", "/events", "/contact", "/organizerdashboard","/outer/dashboard"];
//     if (organizerAllowed.includes(pathname) || pathname.startsWith("/events/")) {
//       return NextResponse.next();
//     } else {
//       return NextResponse.redirect(new URL("/dashboard", request.url));
//     }
//   }

//   // attendee routes 

//    if (role === "attendee") {
//     const attendeeallowed = ["/", "/events", "/contact", "favorites"];
//     if (attendeeallowed.includes(pathname) || pathname.startsWith("/events/")) {
//       return NextResponse.next();
//     } else {
//       return NextResponse.redirect(new URL("/", request.url));
//     }
//   }
  

  
//   // Default: Organizer or Attendee accessing restricted routes → redirect to login
//   return NextResponse.redirect(new URL("/login", request.url));
// }

// // Match all routes except static assets & API routes
// export const config = {
//   matcher: [
//     "/((?!_next/|api/|static/|images/|fonts/|favicon.ico|.*\\..*$).*)",
//   ],
// };




import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const role = request.cookies.get("role")?.value;
  const { pathname } = request.nextUrl;

  // Publicly accessible routes
  const publicPaths = ["/", "/login", "/signup", "/contact", "/events"];

  //  Allow public pages, dynamic event details, verify-enquiry
  if (
    publicPaths.includes(pathname) ||
    pathname.startsWith("/events/") ||
    pathname.startsWith("/verify-enquiry/")
  ) {
    return NextResponse.next();
  }

  //  If user is NOT authenticated → redirect to login
  if (!role) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Role-based allowed paths mapping
  const roleRoutes: Record<string, string[]> = {
    admin: ["/", "/events", "/contact", "/dashboard"],
    organizer: ["/", "/events", "/contact", "/organizerdashboard", "/outer/dashboard"],
    attendee: ["/", "/events", "/contact", "/favorites"], 
  };

  const allowedPaths = roleRoutes[role] || [];

  //  Check if current path is allowed for role
  if (allowedPaths.includes(pathname) || pathname.startsWith("/events/")) {
    return NextResponse.next();
  }

  //  Redirect to proper default dashboard/home for each role
  if (role === "admin") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  } else if (role === "organizer") {
    return NextResponse.redirect(new URL("/outer/dashboard", request.url));
  } else if (role === "attendee") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Default fallback: redirect to login
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  matcher: [
    "/((?!_next/|api/|static/|images/|fonts/|favicon.ico|.*\\..*$).*)",
  ],
};


