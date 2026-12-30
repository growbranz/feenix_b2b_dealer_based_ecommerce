import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import type { Database } from '@/types'

export async function proxy(req: NextRequest) {
  const res = NextResponse.next()

  // Validate environment variables
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Missing Supabase environment variables in middleware')
    return res
  }

  const supabase = createServerClient<Database>(
    supabaseUrl,
    supabaseAnonKey,
    {
      cookies: {
        get(name: string) {
          return req.cookies.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          res.cookies.set({ name, value, ...options })
        },
        remove(name: string, options: any) {
          res.cookies.set({ name, value: '', ...options })
        },
      },
    }
  )

  const { pathname } = req.nextUrl

  // Define protected routes
  const protectedRoutes = ['/admin', '/dealer']
  const authRoutes = ['/auth/login', '/auth/register', '/auth/forgot-password', '/auth/reset-password']
  const publicRoutes = ['/', '/categories', '/products', '/about', '/contact']

  // Check if current path is protected or auth route
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route))
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route))
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route))

  // Skip auth check for public routes to avoid Supabase connectivity issues
  if (isPublicRoute) {
    return res
  }

  // Refresh session if needed (only for protected/auth routes)
  let session = null
  try {
    const { data: sessionData } = await supabase.auth.getSession()
    session = sessionData.session
  } catch (error) {
    // If Supabase is unreachable, continue without session
    console.error('Middleware auth session error:', error instanceof Error ? error.message : error)
  }

  // Redirect unauthenticated users from protected routes to login
  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL('/auth/login', req.url))
  }

  // Redirect authenticated users from auth routes to appropriate dashboard
  if (isAuthRoute && session) {
    // Fetch user profile to determine role and dealer status
    let profile = null
    try {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('role, dealer_status')
        .eq('id', session.user.id)
        .maybeSingle()
      profile = profileData
    } catch (error) {
      console.error('Middleware profile fetch error:', error instanceof Error ? error.message : error)
    }

    if (profile) {
      const profileData = profile as { role: string; dealer_status?: string }
      // Redirect based on user role and dealer status
      // Skip redirect if already on approval-status page to prevent redirect loops
      if (profileData.role === 'ADMIN' && pathname.startsWith('/auth') && pathname !== '/auth/approval-status') {
        return NextResponse.redirect(new URL('/admin', req.url))
      } else if (profileData.role === 'DEALER' && pathname.startsWith('/auth') && pathname !== '/auth/approval-status') {
        // Check dealer status before allowing access
        if (profileData.dealer_status === 'VERIFIED') {
          return NextResponse.redirect(new URL('/dealer', req.url))
        } else {
          // Redirect to approval status page for PENDING/REJECTED/SUSPENDED dealers
          return NextResponse.redirect(new URL('/auth/approval-status', req.url))
        }
      }
    }
  }

  // Role-based access control
  if (session && isProtectedRoute) {
    let profile = null
    try {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('role, dealer_status')
        .eq('id', session.user.id)
        .maybeSingle()
      profile = profileData
      console.log('Middleware - Profile data:', JSON.stringify(profile))
    } catch (error) {
      console.error('Middleware role check error:', error instanceof Error ? error.message : error)
    }

    if (profile) {
      const profileData = profile as { role: string; dealer_status?: string }
      console.log('Middleware - Role:', profileData.role, 'Dealer Status:', profileData.dealer_status, 'Pathname:', pathname)

      // Admin routes - only ADMIN role allowed
      if (pathname.startsWith('/admin') && profileData.role !== 'ADMIN') {
        console.log('Middleware - Redirecting to unauthorized (not admin)')
        return NextResponse.redirect(new URL('/unauthorized', req.url))
      }

      // Dealer routes - only VERIFIED DEALER role allowed, or ADMIN role for product management
      if (pathname.startsWith('/dealer')) {
        console.log('Middleware - Checking dealer route access...')
        // Allow admins to access dealer product pages for product management
        if (profileData.role === 'ADMIN' && pathname.startsWith('/dealer/products')) {
          console.log('Middleware - Admin accessing dealer product pages, allowing access')
          return res
        }
        if (profileData.role !== 'DEALER') {
          console.log('Middleware - Not a dealer, redirecting to unauthorized')
          return NextResponse.redirect(new URL('/unauthorized', req.url))
        }
        // Check dealer status - only VERIFIED dealers can access dealer dashboard
        // If dealer_status is null or not VERIFIED, redirect to approval status
        if (!profileData.dealer_status || profileData.dealer_status !== 'VERIFIED') {
          console.log('Middleware - Dealer not verified (status:', profileData.dealer_status, '), redirecting to approval status')
          return NextResponse.redirect(new URL('/auth/approval-status', req.url))
        }
        console.log('Middleware - Dealer verified, allowing access')
      }
    } else {
      console.log('Middleware - No profile found for user:', session.user.id)
    }
  }

  return res
}

export const matcher = [
  /*
   * Match all request paths except:
   * - _next/static (static files)
   * - _next/image (image optimization files)
   * - favicon.ico (favicon file)
   * - public folder
   */
  '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
]
