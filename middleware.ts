import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Route protection middleware
// In demo mode: allows all routes but adds helpful headers
// In production mode: redirects unauthenticated users from protected routes

const PROTECTED_ROUTES = ["/dashboard", "/analysis", "/history", "/profile", "/settings"];
const AUTH_ROUTES = ["/login", "/signup"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isProtectedRoute = PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  // Add security headers to all responses
  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-App-Name", "AI-Resume-Analyzer");

  // In demo mode or without proper auth cookie, we allow everything
  // This ensures the app works out-of-the-box without Firebase configuration
  // For production: uncomment the block below and implement proper JWT validation

  /*
  const authToken = request.cookies.get("auth-token")?.value;
  const isAuthenticated = Boolean(authToken);

  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  */

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static files and Next.js internals:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
