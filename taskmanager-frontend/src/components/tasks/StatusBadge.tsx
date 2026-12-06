import type { TaskStatus } from "@/types/task";

export default function StatusBadge({ status }: { status: TaskStatus }) {
  const isCompleted = status === "completed";
  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isCompleted ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
      }`}
    >
      {isCompleted ? "Completed" : "Pending"}
    </span>
  );
}