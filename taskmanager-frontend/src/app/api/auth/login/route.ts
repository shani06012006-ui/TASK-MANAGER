import { NextResponse } from "next/server";
import { obtainTokens } from "@/lib/api/auth";
import { apiErrorResponse } from "@/lib/api/django";
import { setAuthCookies } from "@/lib/auth/cookies";

export async function POST(request: Request) {
  const body = (await request.json()) as { username: string; password: string };

  try {
    const tokens = await obtainTokens(body.username, body.password);
    const response = NextResponse.json({ ok: true });
    setAuthCookies(response, tokens);
    return response;
  } catch (error) {
    return apiErrorResponse(error);
  }
}