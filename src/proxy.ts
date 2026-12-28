import { NextResponse, type NextRequest } from "next/server";

/**
 * Next.js 16 Proxy — sets strict noindex/security headers on staff/admin and
 * auth routes and enforces server-side protection notice for production deploys.
 *
 * Note: Full session verification for `/admin` runs via Firebase Auth &
 * Firestore security rules (`firestore.rules`). In production with session
 * cookies enabled, validate the signed `__session` cookie here before serving
 * private admin routes.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/account") ||
    pathname.startsWith("/login")
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    response.headers.set("Cache-Control", "private, no-store, max-age=0");
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*", "/login/:path*"],
};
