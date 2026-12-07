import type { Task, TaskInput } from "@/types/task";

export function getErrorMessage(data: unknown, fallback: string): string {
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    if (typeof record.detail === "string") {
      return record.detail;
    }
    // Django field errors look like { "username": ["message"] }
    for (const value of Object.values(record)) {
      if (Array.isArray(value) && typeof value[0] === "string") {
        return value[0];
      }
    }
  }
  return fallback;
}

export async function sendJson<T = unknown>(
  url: string,
  method: "POST" | "PATCH" | "DELETE",
  body?: unknown,
): Promise<T> {
  const response = await fetch(url, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const data = await response.json().catch(() => null);

  if (response.status === 404 && data === null) {
    throw new Error(`API route not found: ${url}. Check the file path under src/app/api.`);
  }

  if (!response.ok) {
    throw new Error(getErrorMessage(data, `Request failed (${response.status}).`));
  }

  return data as T;
}

export function createTaskRequest(input: TaskInput) {
  return sendJson<Task>("/api/tasks", "POST", input);
}

export function updateTaskRequest(id: number, input: Partial<TaskInput>) {
  return sendJson<Task>(`/api/tasks/${id}`, "PATCH", input);
}

export function deleteTaskRequest(id: number) {
  return sendJson<{ ok: boolean }>(`/api/tasks/${id}`, "DELETE");
}