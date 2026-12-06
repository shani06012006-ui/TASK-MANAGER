export type TaskStatus = "pending" | "completed";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  created_at: string;
  due_date: string | null;
}

export interface TaskInput {
  title: string;
  description: string;
  status: TaskStatus;
  due_date: string | null;
}