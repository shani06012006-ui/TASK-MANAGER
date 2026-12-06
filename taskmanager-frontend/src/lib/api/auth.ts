import { djangoFetch } from "@/lib/api/django";
import type { User } from "@/types/user";

export interface TokenPair {
  access: string;
  refresh: string;
}

export function obtainTokens(username: string, password: string) {
  return djangoFetch<TokenPair>("/auth/token/", {
    method: "POST",
    body: { username, password },
  });
}

export function registerUser(username: string, email: string, password: string) {
  return djangoFetch<User>("/auth/register/", {
    method: "POST",
    body: { username, email, password },
  });
}

export async function refreshAccessToken(refresh: string): Promise<string> {
  const data = await djangoFetch<{ access: string }>("/auth/token/refresh/", {
    method: "POST",
    body: { refresh },
  });
  return data.access;
}

export function fetchCurrentUser(token: string) {
  return djangoFetch<User>("/auth/me/", { token });
}