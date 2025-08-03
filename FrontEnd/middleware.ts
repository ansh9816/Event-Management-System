// // middleware.js
// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export function middleware(request: NextRequest) {
//   const accessToken = request.cookies.get("accessToken")?.value;
//   const { pathname } = request.nextUrl;

//   const publicPaths = ["/login", "/signup", "/","/events","/contact","/dashboard", "/superadmindashboard","/admindashboard","/events/create"];
    

//   if (publicPaths.includes(pathname)) {
//     return NextResponse.next();
//   }

//   if (accessToken) {
//     return NextResponse.next();
//   }

//   const loginUrl = new URL("/login", request.url);
//   return NextResponse.redirect(loginUrl);
// }

// export const config = {
//   matcher: [
//     "/((?!_next/|api/|static/|images/|fonts/|favicon.ico|.*\\..*$).*)",
//   ],
// };




import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")
  const { pathname } = request.nextUrl;

  const publicPaths = [
    "/",
    "/login",
    "/signup",
    "/events",
    "/contact",
    "/dashboard",
    "/superadmindashboard",
    "/events/create",
    "/events",
    "/organizerdashboard",
    "/favorites",
    "/profile",
  
  ];

  // ✅ Allow public paths or dynamic edit path
  if (
    publicPaths.includes(pathname) ||
    pathname.startsWith("/events/edit/")
  ) {
    return NextResponse.next();
  }

  if(pathname.startsWith("/events/")){
    return NextResponse.next();
  }

  // ✅ Allow if user is authenticated
  if (accessToken) {
    return NextResponse.next();
  }

  // 🔒 Redirect to login if not authenticated
  const loginUrl = new URL("/login", request.url);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/|api/|static/|images/|fonts/|favicon.ico|.*\\..*$).*)"],
};

