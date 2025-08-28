import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  const publicPaths = ['/login', '/verify', '/status'];
  
  const protectedPaths = ['/home'];
  
  const accessToken = request.cookies.get('accessToken')?.value;
  
  if (protectedPaths.some(path => pathname.startsWith(path)) && !accessToken) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  
  if (publicPaths.some(path => pathname.startsWith(path)) && accessToken && !pathname.startsWith('/status')) {
    return NextResponse.redirect(new URL('/home', request.url));
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
