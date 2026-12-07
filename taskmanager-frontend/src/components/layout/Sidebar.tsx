"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type ComponentType } from "react";
import ProgressBar from "@/components/ui/ProgressBar";
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  ClockIcon,
  DashboardIcon,
  ListIcon,
  LogoutIcon,
  MenuIcon,
  PlusIcon,
} from "@/components/ui/icons";
import { sendJson } from "@/lib/api/browser";

export interface SidebarCounts {
  total: number;
  pending: number;
  completed: number;
}

interface SidebarProps {
  username: string;
  counts: SidebarCounts;
}

type IconComponent = ComponentType<{ className?: string }>;

const menuLinks: { href: string; label: string; icon: IconComponent }[] = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/tasks", label: "My tasks", icon: ListIcon },
];

const filterLinks: {
  value: "all" | "pending" | "completed";
  label: string;
  icon: IconComponent;
}[] = [
  { value: "all", label: "All tasks", icon: ListIcon },
  { value: "pending", label: "Pending", icon: ClockIcon },
  { value: "completed", label: "Completed", icon: CheckCircleIcon },
];

// "/tasks" stays active on "/tasks/5" too, but not on "/tasks/create"
function isMenuLinkActive(pathname: string, href: string): boolean {
  if (href === "/tasks") {
    return pathname === "/tasks" || (pathname.startsWith("/tasks/") && pathname !== "/tasks/create");
  }
  return pathname === href;
}

export default function Sidebar({ username, counts }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [collapsed, setCollapsed] = useState(false); // desktop only
  const [mobileOpen, setMobileOpen] = useState(false); // phones only
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Only highlight a filter when we are on the task list page
  const activeFilter = pathname === "/tasks" ? (searchParams.get("status") ?? "all") : null;

  const completionPercent =
    counts.total === 0 ? 0 : Math.round((counts.completed / counts.total) * 100);
  const initials = username.slice(0, 2).toUpperCase();

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await sendJson("/api/auth/logout", "POST");
      router.push("/login");
      router.refresh();
    } catch {
      setIsLoggingOut(false);
    }
  }

  // Hides text labels when the desktop sidebar is collapsed
  const labelHidden = collapsed ? "md:hidden" : "";

  return (
    <aside
      className={`m-3 flex flex-col rounded-3xl border-2 border-white bg-white/85 shadow-[0_6px_0_0_#ddd6fe] backdrop-blur transition-[width] duration-200 md:sticky md:top-4 md:m-4 md:h-[calc(100vh-2rem)] md:shrink-0 md:overflow-y-auto ${
        collapsed ? "md:w-24" : "md:w-72"
      }`}
    >
      {/* Header: owl logo, phone menu button, desktop collapse button */}
      <div className="flex items-center justify-between gap-2 px-4 pt-4">
        <Link
          href="/dashboard"
          onClick={closeMobileMenu}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-2xl shadow-[0_3px_0_0_#c4b5fd]">
            🦉
          </span>
          <span className={`truncate text-xl font-bold text-violet-700 ${labelHidden}`}>
            Task Manager
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="rounded-xl p-2 text-violet-700 hover:bg-violet-50 md:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-xl p-2 text-violet-500 hover:bg-violet-50 md:inline-flex"
          >
            <ChevronLeftIcon
              className={`h-4 w-4 transition-transform duration-200 ${collapsed ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Body: hidden on phones until the menu button is pressed. Always visible on desktop. */}
      <div className={`${mobileOpen ? "flex" : "hidden"} flex-1 flex-col gap-6 px-3 pb-4 pt-2 md:flex`}>
        <Link
          href="/tasks/create"
          onClick={closeMobileMenu}
          className={`flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-3 py-3 text-sm font-bold text-white ${
            collapsed ? "md:px-0" : ""
          }`}
        >
          <PlusIcon className="h-5 w-5" />
          <span className={labelHidden}>Add task</span>
        </Link>

        <nav aria-label="Main navigation" className="space-y-1.5">
          <p className={`px-3 pb-1 text-xs font-bold uppercase tracking-wider text-violet-300 ${labelHidden}`}>
            Menu
          </p>
          {menuLinks.map((link) => {
            const active = isMenuLinkActive(pathname, link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                aria-current={active ? "page" : undefined}
                title={link.label}
                className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  collapsed ? "md:justify-center" : ""
                } ${
                  active
                    ? "bg-violet-100 text-violet-700 shadow-[0_3px_0_0_#c4b5fd]"
                    : "text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className={labelHidden}>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <nav aria-label="Task filters" className="space-y-1.5">
          <p className={`px-3 pb-1 text-xs font-bold uppercase tracking-wider text-violet-300 ${labelHidden}`}>
            Filters
          </p>
          {filterLinks.map((filter) => {
            const active = activeFilter === filter.value;
            const href = filter.value === "all" ? "/tasks" : `/tasks?status=${filter.value}`;
            const count =
              filter.value === "all"
                ? counts.total
                : filter.value === "pending"
                  ? counts.pending
                  : counts.completed;
            const Icon = filter.icon;

            return (
              <Link
                key={filter.value}
                href={href}
                onClick={closeMobileMenu}
                aria-current={active ? "true" : undefined}
                title={filter.label}
                className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  collapsed ? "md:justify-center" : ""
                } ${
                  active
                    ? "bg-violet-100 text-violet-700 shadow-[0_3px_0_0_#c4b5fd]"
                    : "text-slate-600 hover:bg-violet-50 hover:text-violet-700"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className={`flex-1 ${labelHidden}`}>{filter.label}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                    active ? "bg-white text-violet-700" : "bg-pink-100 text-pink-700"
                  } ${labelHidden}`}
                >
                  {count}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className={`rounded-2xl bg-gradient-to-br from-yellow-100 to-pink-100 p-4 ${labelHidden}`}>
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-slate-700">Progress ⭐</span>
            <span className="font-bold text-violet-700">{completionPercent}%</span>
          </div>
          <div className="mt-3">
            <ProgressBar value={completionPercent} label="Tasks completed" />
          </div>
          <p className="mt-2 text-xs font-medium text-slate-600">
            {counts.completed} of {counts.total} tasks completed
          </p>
        </div>

        <div className={`mt-auto space-y-3 border-t-2 border-violet-50 pt-4 ${labelHidden}`}>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink-200 text-sm font-bold text-pink-800">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">{username}</p>
              <p className="text-xs text-slate-500">Signed in</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-violet-100 bg-white px-3 py-2.5 text-sm font-semibold text-violet-700 shadow-[0_3px_0_0_#ede9fe] transition hover:bg-violet-50 active:translate-y-0.5 disabled:opacity-60"
          >
            <LogoutIcon className="h-4 w-4" />
            {isLoggingOut ? "Logging out..." : "Log out"}
          </button>
        </div>
      </div>
    </aside>
  );
}