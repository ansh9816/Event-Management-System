// middleware.js
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;
  const { pathname } = request.nextUrl;

  const publicPaths = ["/login", "/signup", "/","/events","/contact","/dashboard", "/superadmindashboard","/admindashboard","/events/create"];
    

  if (publicPaths.includes(pathname)) {
    return NextResponse.next();
  }

  if (accessToken) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", request.url);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    "/((?!_next/|api/|static/|images/|fonts/|favicon.ico|.*\\..*$).*)",
  ],
};
