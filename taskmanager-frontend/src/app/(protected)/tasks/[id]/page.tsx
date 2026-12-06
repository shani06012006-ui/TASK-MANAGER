import type { Metadata } from "next";
import Link from "next/link";
import DeleteTaskButton from "@/components/tasks/DeleteTaskButton";
import StatusBadge from "@/components/tasks/StatusBadge";
import TaskStatusToggle from "@/components/tasks/TaskStatusToggle";
import { loadTaskForPage } from "@/lib/api/tasks";
import { formatDate } from "@/lib/format";

interface TaskDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: TaskDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const task = await loadTaskForPage(id);
  return {
    title: task.title,
    robots: { index: false },
  };
}

export default async function TaskDetailPage({ params }: TaskDetailPageProps) {
  const { id } = await params;
  const task = await loadTaskForPage(id);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link href="/tasks" className="text-sm text-indigo-600 hover:underline">
        &larr; Back to tasks
      </Link>

      <div className="space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="break-words text-2xl font-bold">{task.title}</h1>
          <StatusBadge status={task.status} />
        </div>

        <p className="whitespace-pre-line text-slate-700">{task.description || "No description."}</p>

        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">Created</dt>
            <dd>{formatDate(task.created_at)}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Due date</dt>
            <dd>{task.due_date ? formatDate(task.due_date) : "Not set"}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-start gap-3 pt-2">
          <TaskStatusToggle task={task} />
          <Link
            href={`/tasks/${task.id}/edit`}
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100"
          >
            Edit
          </Link>
          <DeleteTaskButton taskId={task.id} />
        </div>
      </div>
    </div>
  );
}