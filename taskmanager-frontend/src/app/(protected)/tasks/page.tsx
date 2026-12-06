import type { Metadata } from "next";
import Link from "next/link";
import TaskCard from "@/components/tasks/TaskCard";
import { listTasks } from "@/lib/api/tasks";
import { requireAccessToken } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "My tasks",
  description: "View, filter, and manage your tasks.",
  robots: { index: false },
};

const filters = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
] as const;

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
        <h1 className="text-2xl font-bold">My tasks</h1>
        <Link
          href="/tasks/create"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + Add task
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => {
          const isActive = filter === item.value;
          const href = item.value === "all" ? "/tasks" : `/tasks?status=${item.value}`;
          return (
            <Link
              key={item.value}
              href={href}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      {visibleTasks.length === 0 ? (
        <p className="text-slate-600">No tasks to show.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}