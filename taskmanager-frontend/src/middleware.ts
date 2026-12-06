import { NextResponse, type NextRequest } from "next/server";
import { refreshAccessToken } from "@/lib/api/auth";
import { ACCESS_COOKIE, REFRESH_COOKIE, clearAuthCookies, setAccessCookie } from "@/lib/auth/cookies";

export async function middleware(request: NextRequest) {
  if (request.cookies.has(ACCESS_COOKIE)) {
    return NextResponse.next();
  }

  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;

  if (refreshToken) {
    try {
      const newAccess = await refreshAccessToken(refreshToken);
      // Update the request too, so the page rendering in this same request sees the new token
      request.cookies.set(ACCESS_COOKIE, newAccess);
      const response = NextResponse.next({ request });
      setAccessCookie(response, newAccess);
      return response;
    } catch {
      // The refresh token is invalid or expired. Fall through to the login redirect.
    }
  }

  const response = NextResponse.redirect(new URL("/login", request.url));
  clearAuthCookies(response);
  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/tasks/:path*"],
};