import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth_session_token')?.value;
  const isDashboard = request.nextUrl.pathname.startsWith('/dashboard');
  const isHome = request.nextUrl.pathname === '/';

  // If user is logged in and tries to access home, redirect to dashboard
  if (isHome && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // If user is not logged in and tries to access dashboard, redirect to home
  if (isDashboard && !token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/', '/dashboard/:path*'],
};
