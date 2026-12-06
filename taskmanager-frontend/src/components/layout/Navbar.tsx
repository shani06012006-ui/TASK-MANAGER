"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { sendJson } from "@/lib/api/browser";

const navLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/tasks", label: "My tasks" },
  { href: "/tasks/create", label: "New task" },
];

export default function Navbar({ username }: { username: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await sendJson("/api/auth/logout", "POST");
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <div className="flex flex-wrap items-center gap-6">
          <Link href="/dashboard" className="text-lg font-bold text-indigo-600">
            Task Manager
          </Link>
          <ul className="flex gap-4 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={
                    pathname === link.href
                      ? "font-semibold text-indigo-600"
                      : "text-slate-600 hover:text-slate-900"
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-slate-600">
            Signed in as <span className="font-medium text-slate-900">{username}</span>
          </span>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-md border border-slate-300 px-3 py-1.5 hover:bg-slate-100"
          >
            Log out
          </button>
        </div>
      </nav>
    </header>
  );
}