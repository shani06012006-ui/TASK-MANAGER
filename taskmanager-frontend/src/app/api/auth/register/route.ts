import { NextResponse } from "next/server";
import { obtainTokens, registerUser } from "@/lib/api/auth";
import { apiErrorResponse } from "@/lib/api/django";
import { setAuthCookies } from "@/lib/auth/cookies";

export async function POST(request: Request) {
  const body = (await request.json()) as { username: string; email: string; password: string };

  try {
    await registerUser(body.username, body.email, body.password);
    // Log the new user in straight away
    const tokens = await obtainTokens(body.username, body.password);
    const response = NextResponse.json({ ok: true }, { status: 201 });
    setAuthCookies(response, tokens);
    return response;
  } catch (error) {
    return apiErrorResponse(error);
  }
}