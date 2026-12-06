"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import ErrorMessage from "@/components/ui/ErrorMessage";
import FormField, { inputClass } from "@/components/ui/FormField";
import { createTaskRequest, updateTaskRequest } from "@/lib/api/browser";
import { validateTask, type FieldErrors } from "@/lib/validation";
import type { Task, TaskStatus } from "@/types/task";

interface TaskFormProps {
  task?: Task;
}

type FormValues = {
  title: string;
  description: string;
  status: TaskStatus;
  due_date: string;
};

export default function TaskForm({ task }: TaskFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>({
    title: task?.title ?? "",
    description: task?.description ?? "",
    status: task?.status ?? "pending",
    due_date: task?.due_date ?? "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError("");

    const validation = validateTask(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const payload = {
      title: values.title.trim(),
      description: values.description.trim(),
      status: values.status,
      // An empty date must be sent as null, because Django does not accept ""
      due_date: values.due_date || null,
    };

    setIsSubmitting(true);
    try {
      if (task) {
        await updateTaskRequest(task.id, payload);
        router.push(`/tasks/${task.id}`);
      } else {
        await createTaskRequest(payload);
        router.push("/tasks");
      }
      router.refresh();
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Could not save the task.");
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <FormField label="Title" name="title" error={errors.title}>
        <input
          id="title"
          name="title"
          value={values.title}
          onChange={handleChange}
          maxLength={200}
          className={inputClass}
        />
      </FormField>

      <FormField label="Description" name="description">
        <textarea
          id="description"
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
          className={inputClass}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Status" name="status">
          <select id="status" name="status" value={values.status} onChange={handleChange} className={inputClass}>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </FormField>

        <FormField label="Due date (optional)" name="due_date" error={errors.due_date}>
          <input
            id="due_date"
            name="due_date"
            type="date"
            value={values.due_date}
            onChange={handleChange}
            className={inputClass}
          />
        </FormField>
      </div>

      {serverError && <ErrorMessage message={serverError} />}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-md bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : task ? "Save changes" : "Create task"}
        </button>
        <Link
          href={task ? `/tasks/${task.id}` : "/tasks"}
          className="rounded-md px-4 py-2 text-slate-600 hover:bg-slate-100"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}