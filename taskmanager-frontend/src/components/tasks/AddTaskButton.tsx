"use client";

import { useTaskDialog } from "@/components/tasks/TaskDialogProvider";

export default function AddTaskButton() {
  const { openCreateTask } = useTaskDialog();

  return (
    <button
      type="button"
      onClick={openCreateTask}
      className="rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white"
    >
      + Add task
    </button>
  );
}