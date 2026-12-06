import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api/django";
import { createTask } from "@/lib/api/tasks";
import { getAccessToken } from "@/lib/auth/session";
import type { TaskInput } from "@/types/task";

export async function POST(request: Request) {
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ detail: "Not authenticated." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as TaskInput;
    const task = await createTask(token, body);
    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    return apiErrorResponse(error);
  }
}