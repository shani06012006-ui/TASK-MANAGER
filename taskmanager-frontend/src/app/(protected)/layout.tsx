import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";
import TaskDialogProvider from "@/components/tasks/TaskDialogProvider";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { fetchCurrentUser } from "@/lib/api/auth";
import { listTasks } from "@/lib/api/tasks";
import { requireAccessToken } from "@/lib/auth/session";

// The layout itself does not wait for Django.
// The slow work happens in AuthenticatedShell, which runs inside <Suspense>.
export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<LoadingSpinner label="Loading your workspace..." />}>
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}

async function AuthenticatedShell({ children }: { children: ReactNode }) {
  const token = await requireAccessToken();

  // Load the user and their tasks in parallel to keep the page fast.
  // If Django rejects the token, send the user to login.
  const [user, tasks] = await Promise.all([
    fetchCurrentUser(token).catch(() => redirect("/login")),
    listTasks(token),
  ]);

  const completed = tasks.filter((task) => task.status === "completed").length;
  const counts = {
    total: tasks.length,
    completed,
    pending: tasks.length - completed,
  };

  return (
    <TaskDialogProvider>
      <div className="relative flex min-h-screen flex-col md:flex-row">
        <DecorBlobs />
        <Sidebar username={user.username} counts={counts} />
        <main className="relative min-w-0 flex-1 px-4 py-4 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </TaskDialogProvider>
  );
}

// Soft, blurred color shapes in the background. Purely decorative.
function DecorBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <span className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-yellow-200/60 blur-3xl" />
      <span className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-pink-200/70 blur-3xl" />
      <span className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-emerald-200/60 blur-3xl" />
    </div>
  );
}