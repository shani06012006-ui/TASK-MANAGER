import Link from "next/link";
import StatusBadge from "@/components/tasks/StatusBadge";
import { formatDate } from "@/lib/format";
import type { Task } from "@/types/task";

export default function TaskCard({ task }: { task: Task }) {
  const isCompleted = task.status === "completed";

  return (
    <Link
      href={`/tasks/${task.id}`}
      className="block rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:ring-indigo-300"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className={`font-semibold ${isCompleted ? "text-slate-400 line-through" : ""}`}>
          {task.title}
        </h3>
        <StatusBadge status={task.status} />
      </div>
      {task.description && (
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{task.description}</p>
      )}
      {task.due_date && (
        <p className="mt-3 text-xs text-slate-500">Due {formatDate(task.due_date)}</p>
      )}
    </Link>
  );
}