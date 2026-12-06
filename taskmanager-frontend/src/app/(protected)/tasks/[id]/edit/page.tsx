import type { Metadata } from "next";
import TaskForm from "@/components/tasks/TaskForm";
import { loadTaskForPage } from "@/lib/api/tasks";

interface EditTaskPageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Edit task",
  robots: { index: false },
};

export default async function EditTaskPage({ params }: EditTaskPageProps) {
  const { id } = await params;
  const task = await loadTaskForPage(id);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Edit task</h1>
      <TaskForm task={task} />
    </div>
  );
}