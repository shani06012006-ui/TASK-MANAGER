"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState, type ComponentType } from "react";
import { useTaskDialog } from "@/components/tasks/TaskDialogProvider";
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
type FilterValue = "all" | "pending" | "completed";

const menuLinks: { href: string; label: string; icon: IconComponent }[] = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/tasks", label: "My tasks", icon: ListIcon },
];

const filterLinks: { value: FilterValue; label: string; icon: IconComponent }[] = [
  { value: "all", label: "All tasks", icon: ListIcon },
  { value: "pending", label: "Pending", icon: ClockIcon },
  { value: "completed", label: "Completed", icon: CheckCircleIcon },
];

// "/tasks" stays active on "/tasks/5", but not on "/tasks/create"
function isMenuLinkActive(pathname: string, href: string): boolean {
  if (href === "/tasks") {
    return pathname === "/tasks" || (pathname.startsWith("/tasks/") && pathname !== "/tasks/create");
  }
  return pathname === href;
}

interface NavItemProps {
  href: string;
  label: string;
  icon: IconComponent;
  active: boolean;
  collapsed: boolean;
  badge?: number;
  onNavigate: () => void;
}

// One navigation row, used for both the menu and the filters
function NavItem({ href, label, icon: Icon, active, collapsed, badge, onNavigate }: NavItemProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      title={label}
      className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-all duration-150 ${
        collapsed ? "md:justify-center md:px-0" : ""
      } ${
        active
          ? "bg-violet-100 text-violet-700 shadow-[0_3px_0_0_#c4b5fd]"
          : "text-slate-600 hover:bg-violet-50 hover:text-violet-700"
      }`}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <span className={`flex-1 truncate ${collapsed ? "md:hidden" : ""}`}>{label}</span>
      {badge !== undefined && (
        <span
          className={`min-w-[1.5rem] rounded-full px-2 py-0.5 text-center text-xs font-bold ${
            active ? "bg-white text-violet-700" : "bg-violet-50 text-violet-600"
          } ${collapsed ? "md:hidden" : ""}`}
        >
          {badge}
        </span>
      )}
    </Link>
  );
}

function SectionLabel({ children, collapsed }: { children: string; collapsed: boolean }) {
  return (
    <p
      className={`px-3 pb-1.5 text-[11px] font-bold uppercase tracking-widest text-violet-400 ${
        collapsed ? "md:hidden" : ""
      }`}
    >
      {children}
    </p>
  );
}

export default function Sidebar({ username, counts }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { openCreateTask } = useTaskDialog();

  const [collapsed, setCollapsed] = useState(false); // desktop only
  const [mobileOpen, setMobileOpen] = useState(false); // phones only
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Only highlight a filter on the task list page
  const activeFilter: FilterValue | null =
    pathname === "/tasks" ? ((searchParams.get("status") as FilterValue) ?? "all") : null;

  const completionPercent =
    counts.total === 0 ? 0 : Math.round((counts.completed / counts.total) * 100);
  const initials = username.slice(0, 2).toUpperCase();

  const countFor: Record<FilterValue, number> = {
    all: counts.total,
    pending: counts.pending,
    completed: counts.completed,
  };

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  function handleAddTask() {
    closeMobileMenu();
    openCreateTask();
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

  return (
    <aside
      className={`m-3 flex flex-col rounded-3xl border-2 border-white bg-white/90 shadow-[0_6px_0_0_#ddd6fe] backdrop-blur transition-[width] duration-200 md:sticky md:top-4 md:m-4 md:h-[calc(100vh-2rem)] md:shrink-0 ${
        collapsed ? "md:w-20" : "md:w-72"
      }`}
    >
      {/* Header: brand, mobile menu button, desktop collapse button */}
      <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-4">
        <Link
          href="/dashboard"
          onClick={closeMobileMenu}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-xl shadow-[0_3px_0_0_#c4b5fd]">
            🦉
          </span>
          <span className={`truncate text-lg font-bold text-violet-700 ${collapsed ? "md:hidden" : ""}`}>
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
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-xl p-2 text-violet-500 hover:bg-violet-50 md:inline-flex"
          >
            <ChevronLeftIcon
              className={`h-4 w-4 transition-transform duration-200 ${collapsed ? "rotate-180" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Body: hidden on phones until the menu button is pressed. Always visible on desktop. */}
      <div className={`${mobileOpen ? "flex" : "hidden"} min-h-0 flex-1 flex-col md:flex`}>
        {/* Scrollable middle section, so the footer always stays visible */}
        <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-3 pb-4 pt-2">
          <button
            type="button"
            onClick={handleAddTask}
            title="Add task"
            className={`flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-3 py-3 text-sm font-bold text-white ${
              collapsed ? "md:px-0" : ""
            }`}
          >
            <PlusIcon className="h-5 w-5" />
            <span className={collapsed ? "md:hidden" : ""}>Add task</span>
          </button>

          <nav aria-label="Main navigation" className="space-y-1">
            <SectionLabel collapsed={collapsed}>Menu</SectionLabel>
            {menuLinks.map((link) => (
              <NavItem
                key={link.href}
                href={link.href}
                label={link.label}
                icon={link.icon}
                active={isMenuLinkActive(pathname, link.href)}
                collapsed={collapsed}
                onNavigate={closeMobileMenu}
              />
            ))}
          </nav>

          <nav aria-label="Task filters" className="space-y-1">
            <SectionLabel collapsed={collapsed}>Filters</SectionLabel>
            {filterLinks.map((filter) => (
              <NavItem
                key={filter.value}
                href={filter.value === "all" ? "/tasks" : `/tasks?status=${filter.value}`}
                label={filter.label}
                icon={filter.icon}
                active={activeFilter === filter.value}
                collapsed={collapsed}
                badge={countFor[filter.value]}
                onNavigate={closeMobileMenu}
              />
            ))}
          </nav>

          <div
            className={`rounded-2xl bg-gradient-to-br from-yellow-100 via-white to-pink-100 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.8)] ${
              collapsed ? "md:hidden" : ""
            }`}
          >
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-700">Progress</span>
              <span className="font-bold text-violet-700">{completionPercent}%</span>
            </div>
            <div className="mt-3">
              <ProgressBar value={completionPercent} label="Tasks completed" />
            </div>
            <p className="mt-2 text-xs font-medium text-slate-600">
              {counts.completed} of {counts.total} tasks completed
            </p>
          </div>
        </div>

        {/* Footer: always visible user row with a compact logout button */}
        <div className="shrink-0 border-t-2 border-violet-50 p-3">
          <div
            className={`flex items-center gap-3 rounded-2xl bg-violet-50/70 p-2.5 ${
              collapsed ? "md:justify-center md:bg-transparent md:p-0" : ""
            }`}
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pink-200 text-xs font-bold text-pink-800"
              aria-hidden="true"
            >
              {initials}
            </span>

            <div className={`min-w-0 flex-1 ${collapsed ? "md:hidden" : ""}`}>
              <p className="truncate text-sm font-semibold text-slate-900">{username}</p>
              <p className="text-xs text-slate-500">Signed in</p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              aria-label="Log out"
              title="Log out"
              className={`shrink-0 rounded-xl p-2 text-violet-600 transition hover:bg-white active:translate-y-0.5 disabled:opacity-60 ${
                collapsed ? "md:hidden" : ""
              }`}
            >
              <LogoutIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}