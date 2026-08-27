import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || '';
  const isAdminSubdomain = hostname.startsWith('admin.') || hostname.startsWith('localhost:3000') && request.nextUrl.pathname.startsWith('/admin');

  // Rewrite admin subdomain to /admin/*
  if (isAdminSubdomain && !request.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.rewrite(
      new URL(`/admin${request.nextUrl.pathname}${request.nextUrl.search}`, request.url)
    );
  }

  // Block admin routes on main domain (unless it's the admin subdomain)
  if (request.nextUrl.pathname.startsWith('/admin') && !hostname.startsWith('admin.')) {
    // Allow access on localhost for development
    if (hostname.includes('localhost') || hostname.includes('127.0.0.1')) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL('/404', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - assets (public assets)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
  ],
};