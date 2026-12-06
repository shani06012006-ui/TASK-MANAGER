import type { Metadata } from "next";
import TaskForm from "@/components/tasks/TaskForm";

export const metadata: Metadata = {
  title: "New task",
  robots: { index: false },
};

export default function CreateTaskPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Create task</h1>
      <TaskForm />
    </div>
  );
}