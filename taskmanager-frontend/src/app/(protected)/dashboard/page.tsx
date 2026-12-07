import type { Metadata } from "next";
import AddTaskButton from "@/components/tasks/AddTaskButton";
import TaskCard from "@/components/tasks/TaskCard";
import DashboardStats from "@/components/dashboard/DashboardStats";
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
  const recentTasks = tasks.slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">Here is how your tasks are going.</p>
        </div>
        <AddTaskButton />
      </div>

      <DashboardStats total={tasks.length} completed={completed} pending={pending} />

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Recent tasks</h2>
        {recentTasks.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-violet-200 bg-white/70 p-10 text-center text-slate-600">
            No tasks yet. Click <span className="font-bold text-violet-700">+ Add task</span> to get started.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {recentTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}