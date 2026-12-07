"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import TaskForm from "@/components/tasks/TaskForm";
import { CheckCircleIcon } from "@/components/ui/icons";

interface TaskDialogContextValue {
  openCreateTask: () => void;
}

const TaskDialogContext = createContext<TaskDialogContextValue | null>(null);

// Any client component inside the provider can call useTaskDialog().openCreateTask()
export function useTaskDialog() {
  const context = useContext(TaskDialogContext);
  if (!context) {
    throw new Error("useTaskDialog must be used inside TaskDialogProvider.");
  }
  return context;
}

export default function TaskDialogProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  // Changing this number remounts the form, so every open starts with empty fields
  const [formKey, setFormKey] = useState(0);
  const [toast, setToast] = useState("");

  const openCreateTask = useCallback(() => {
    setFormKey((key) => key + 1);
    setIsOpen(true);
  }, []);

  const closeDialog = useCallback(() => setIsOpen(false), []);

  // Close with the Escape key and stop the page behind the popup from scrolling
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeDialog();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeDialog]);

  // The success message disappears after 2.5 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  function handleCreated() {
    setIsOpen(false);
    setToast("Task created successfully");
    // Reloads the server data (sidebar counts, task lists, dashboard) without a full page refresh
    router.refresh();
  }

  return (
    <TaskDialogContext.Provider value={{ openCreateTask }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-violet-950/30 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            // Clicking the dark area outside the form closes the popup
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-task-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-xl sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 id="create-task-title" className="text-2xl font-bold text-slate-900">
                Create task
              </h2>
              <button
                type="button"
                onClick={closeDialog}
                aria-label="Close"
                className="rounded-xl px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-violet-50 hover:text-violet-700"
              >
                &times;
              </button>
            </div>

            <TaskForm key={formKey} onSuccess={handleCreated} onCancel={closeDialog} />
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-lg"
        >
          <CheckCircleIcon className="h-5 w-5" />
          {toast}
        </div>
      )}
    </TaskDialogContext.Provider>
  );
}