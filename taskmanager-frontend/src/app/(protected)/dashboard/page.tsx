import type { Metadata } from "next";
import Link from "next/link";
import DashboardStats from "@/components/dashboard/DashboardStats";
import TaskCard from "@/components/tasks/TaskCard";
import { listTasks } from "@/lib/api/tasks";
import { requireAccessToken } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "An overview of your tasks.",
  robots: { index: false },
};

export default async function DashboardPage() {
  const token = await requireAccessToken();
  const tasks = await listTasks(token);

  const completed = tasks.filter((task) => task.status === "completed").length;
  const pending = tasks.length - completed;
  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Link
          href="/tasks/create"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + Add task
        </Link>
      </div>

      <DashboardStats total={tasks.length} completed={completed} pending={pending} />

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Recent tasks</h2>
        {recentTasks.length === 0 ? (
          <p className="text-slate-600">No tasks yet. Create your first task to get started.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}