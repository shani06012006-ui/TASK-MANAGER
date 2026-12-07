import type { Metadata } from "next";
import Link from "next/link";
import DeleteTaskButton from "@/components/tasks/DeleteTaskButton";
import StatusBadge from "@/components/tasks/StatusBadge";
import TaskStatusToggle from "@/components/tasks/TaskStatusToggle";
import { loadTaskForPage } from "@/lib/api/tasks";
import { formatDate } from "@/lib/format";

// A fixed title. Fetching the task here would block the page (Cache Components rule).
export const metadata: Metadata = {
  title: "Task details",
  robots: { index: false },
};

interface TaskDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
  const { id } = await params;
  const task = await loadTaskForPage(id);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/tasks" className="text-sm font-semibold text-violet-700 hover:underline">
        &larr; Back to tasks
      </Link>

      <div className="space-y-4 rounded-3xl border-2 border-white bg-white p-6 shadow-[0_6px_0_0_#ddd6fe]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="break-words text-2xl font-bold text-slate-900">{task.title}</h1>
          <StatusBadge status={task.status} />
        </div>

        <p className="whitespace-pre-line text-slate-700">{task.description || "No description."}</p>

        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-medium text-slate-500">Created</dt>
            <dd className="text-slate-800">{formatDate(task.created_at)}</dd>
          </div>
          <div>
            <dt className="font-medium text-slate-500">Due date</dt>
            <dd className="text-slate-800">{task.due_date ? formatDate(task.due_date) : "Not set"}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-start gap-3 pt-2">
          <TaskStatusToggle task={task} />
          <Link
            href={`/tasks/${task.id}/edit`}
            className="rounded-2xl border-2 border-violet-100 bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-[0_3px_0_0_#ede9fe] hover:bg-violet-50"
          >
            Edit
          </Link>
          <DeleteTaskButton taskId={task.id} />
        </div>
      </div>
    </div>
  );
}