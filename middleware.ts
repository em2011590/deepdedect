import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

/**
 * Middleware to protect routes
 * Redirects unauthenticated users to login page
 */
export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })

  // Protected routes
  const protectedRoutes = ['/scan', '/history']

  // Check if the request is for a protected route
  const isProtectedRoute = protectedRoutes.some((route) => request.nextUrl.pathname.startsWith(route))

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }

  // Redirect to home if accessing auth pages while logged in
  const authRoutes = ['/auth/login', '/auth/register']
  const isAuthRoute = authRoutes.some((route) => request.nextUrl.pathname.startsWith(route))

  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/scan', request.url))
  }

  return NextResponse.next()
}

/**
 * Configure which routes should be protected
 */
export const config = {
  matcher: ['/scan/:path*', '/history/:path*', '/auth/:path*'],
}
