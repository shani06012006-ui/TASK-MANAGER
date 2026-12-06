import type { NextResponse } from "next/server";

export const ACCESS_COOKIE = "access_token";
export const REFRESH_COOKIE = "refresh_token";

// These lifetimes must match SIMPLE_JWT in the Django settings.
const ACCESS_MAX_AGE = 60 * 15; // 15 minutes
const REFRESH_MAX_AGE = 60 * 60 * 24; // 1 day

const cookieOptions = {
  httpOnly: true, // JavaScript in the browser cannot read these cookies
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export function setAccessCookie(response: NextResponse, access: string) {
  response.cookies.set(ACCESS_COOKIE, access, { ...cookieOptions, maxAge: ACCESS_MAX_AGE });
}

export function setAuthCookies(response: NextResponse, tokens: { access: string; refresh: string }) {
  setAccessCookie(response, tokens.access);
  response.cookies.set(REFRESH_COOKIE, tokens.refresh, { ...cookieOptions, maxAge: REFRESH_MAX_AGE });
}

export function clearAuthCookies(response: NextResponse) {
  response.cookies.delete(ACCESS_COOKIE);
  response.cookies.delete(REFRESH_COOKIE);
}