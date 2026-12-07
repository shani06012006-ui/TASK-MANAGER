import Link from "next/link";
import StatusBadge from "@/components/tasks/StatusBadge";
import { formatDate } from "@/lib/format";
import type { Task } from "@/types/task";

export default function TaskCard({ task }: { task: Task }) {
  const isCompleted = task.status === "completed";

  return (
    <Link
      href={`/tasks/${task.id}`}
      className={`group flex h-full flex-col rounded-3xl border-2 border-white bg-white p-5 transition duration-200 hover:-translate-y-1 ${
        isCompleted ? "shadow-[0_6px_0_0_#a7f3d0]" : "shadow-[0_6px_0_0_#fde68a]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3
          className={`font-semibold text-slate-900 transition group-hover:text-violet-700 ${
            isCompleted ? "text-slate-400 line-through" : ""
          }`}
        >
          {task.title}
        </h3>
        <StatusBadge status={task.status} />
      </div>

      {task.description && (
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{task.description}</p>
      )}

      {task.due_date && (
        <p className="mt-auto inline-block self-start rounded-full bg-violet-50 px-3 py-1 pt-1 text-xs font-medium text-violet-700 mt-4">
          📅 Due {formatDate(task.due_date)}
        </p>
      )}
    </Link>
  );
}