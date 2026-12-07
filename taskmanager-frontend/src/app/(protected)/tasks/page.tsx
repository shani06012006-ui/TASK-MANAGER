import type { Metadata } from "next";
import Link from "next/link";
import TaskBrowser from "@/components/tasks/TaskBrowser";
import { listTasks } from "@/lib/api/tasks";
import { requireAccessToken } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "My tasks",
  description: "View, search, and manage your tasks.",
  robots: { index: false },
};

const titles = {
  all: "My tasks",
  pending: "Pending tasks",
  completed: "Completed tasks",
} as const;

interface TasksPageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function TasksPage({ searchParams }: TasksPageProps) {
  const { status } = await searchParams;
  const filter = status === "pending" || status === "completed" ? status : "all";

  const token = await requireAccessToken();
  const tasks = await listTasks(token);
  const visibleTasks = filter === "all" ? tasks : tasks.filter((task) => task.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{titles[filter]}</h1>
          <p className="text-sm text-slate-500">Use the filters in the sidebar to narrow the list.</p>
        </div>
        <Link
          href="/tasks/create"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          + Add task
        </Link>
      </div>

      <TaskBrowser
        tasks={visibleTasks}
        emptyMessage={filter === "all" ? "No tasks yet. Create your first task." : "No tasks in this list."}
      />
    </div>
  );
}