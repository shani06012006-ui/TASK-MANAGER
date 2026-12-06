"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import ErrorMessage from "@/components/ui/ErrorMessage";
import { deleteTaskRequest } from "@/lib/api/browser";

export default function DeleteTaskButton({ taskId }: { taskId: number }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    if (!window.confirm("Delete this task? This cannot be undone.")) {
      return;
    }

    setIsDeleting(true);
    setError("");
    try {
      await deleteTaskRequest(taskId);
      router.push("/tasks");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete the task.");
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        className="rounded-md border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
      >
        {isDeleting ? "Deleting..." : "Delete"}
      </button>
      {error && <ErrorMessage message={error} />}
    </div>
  );
}