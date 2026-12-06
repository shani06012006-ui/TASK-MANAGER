import { notFound } from "next/navigation";
import { ApiError, djangoFetch } from "@/lib/api/django";
import { requireAccessToken } from "@/lib/auth/session";
import type { Task, TaskInput } from "@/types/task";

export function listTasks(token: string) {
  return djangoFetch<Task[]>("/tasks/", { token });
}

export function getTask(token: string, id: string) {
  return djangoFetch<Task>(`/tasks/${id}/`, { token });
}

export function createTask(token: string, input: TaskInput) {
  return djangoFetch<Task>("/tasks/", { method: "POST", body: input, token });
}

export function updateTask(token: string, id: string, input: Partial<TaskInput>) {
  return djangoFetch<Task>(`/tasks/${id}/`, { method: "PATCH", body: input, token });
}

export function deleteTask(token: string, id: string) {
  return djangoFetch<void>(`/tasks/${id}/`, { method: "DELETE", token });
}

// Used by task pages: loads one task, or shows the 404 page if it is not found
export async function loadTaskForPage(id: string): Promise<Task> {
  const token = await requireAccessToken();
  try {
    return await getTask(token, id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }
    throw error;
  }
}