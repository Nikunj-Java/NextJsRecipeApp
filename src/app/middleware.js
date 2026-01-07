import { NextResponse } from "next/server";

export async function middleware(request) {
  
  const user = request.cookies.get("user")?.value;

  console.log("Middleware Working!")
  if (!user && request.nextUrl.pathname.startsWith("/profile")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile/:path*"],
};
