import type { TaskStatus } from "@/types/task";

export default function StatusBadge({ status }: { status: TaskStatus }) {
  const isCompleted = status === "completed";
  return (
    <span
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
        isCompleted ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
      }`}
    >
      {isCompleted ? "Completed ✓" : "Pending"}
    </span>
  );
}