import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/api/django";
import { deleteTask, getTask, updateTask } from "@/lib/api/tasks";
import { getAccessToken } from "@/lib/auth/session";
import type { TaskInput } from "@/types/task";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ detail: "Not authenticated." }, { status: 401 });
  }

  try {
    const task = await getTask(token, id);
    return NextResponse.json(task);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ detail: "Not authenticated." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<TaskInput>;
    const task = await updateTask(token, id, body);
    return NextResponse.json(task);
  } catch (error) {
    return apiErrorResponse(error);
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const token = await getAccessToken();
  if (!token) {
    return NextResponse.json({ detail: "Not authenticated." }, { status: 401 });
  }

  try {
    await deleteTask(token, id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return apiErrorResponse(error);
  }
}