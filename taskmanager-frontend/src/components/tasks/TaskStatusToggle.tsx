"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { updateTaskRequest } from "@/lib/api/browser";
import type { Task } from "@/types/task";

export default function TaskStatusToggle({ task }: { task: Task }) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const isCompleted = task.status === "completed";

  async function handleToggle() {
    setIsSaving(true);
    setError("");
    try {
      await updateTaskRequest(task.id, { status: isCompleted ? "pending" : "completed" });
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update the task.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleToggle}
        disabled={isSaving}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {isSaving ? "Saving..." : isCompleted ? "Mark as pending" : "Mark as completed"}
      </button>
      {error && <ErrorMessage message={error} />}
    </div>
  );
}