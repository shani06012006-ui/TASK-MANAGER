import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import { fetchCurrentUser } from "@/lib/api/auth";
import { requireAccessToken } from "@/lib/auth/session";

export default async function ProtectedLayout({ children }: { children: ReactNode }) {
  const token = await requireAccessToken();
  // If Django rejects the token, send the user to login
  const user = await fetchCurrentUser(token).catch(() => redirect("/login"));

  return (
    <div className="min-h-screen">
      <Navbar username={user.username} />
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}