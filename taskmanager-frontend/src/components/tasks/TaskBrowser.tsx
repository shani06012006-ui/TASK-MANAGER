"use client";

import { useMemo, useState } from "react";
import TaskCard from "@/components/tasks/TaskCard";
import { SearchIcon } from "@/components/ui/icons";
import { inputClass } from "@/components/ui/FormField";
import type { Task } from "@/types/task";

type SortOption = "newest" | "due" | "title";

interface TaskBrowserProps {
  tasks: Task[];
  emptyMessage: string;
}

export default function TaskBrowser({ tasks, emptyMessage }: TaskBrowserProps) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");

  const visibleTasks = useMemo(() => {
    const search = query.trim().toLowerCase();

    const filtered = tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(search) ||
        task.description.toLowerCase().includes(search),
    );

    if (sort === "due") {
      // Tasks with a due date come first, earliest first. Tasks without a date go last.
      return [...filtered].sort((a, b) => {
        if (!a.due_date && !b.due_date) return 0;
        if (!a.due_date) return 1;
        if (!b.due_date) return -1;
        return a.due_date.localeCompare(b.due_date);
      });
    }

    if (sort === "title") {
      return [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }

    // "newest" keeps the order from Django (newest first)
    return filtered;
  }, [tasks, query, sort]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            aria-label="Search tasks"
            placeholder="Search by title or description"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className={`${inputClass} pl-9`}
          />
        </div>

        <select
          aria-label="Sort tasks"
          value={sort}
          onChange={(event) => setSort(event.target.value as SortOption)}
          className={`${inputClass} sm:w-48`}
        >
          <option value="newest">Newest first</option>
          <option value="due">Due date</option>
          <option value="title">Title (A to Z)</option>
        </select>
      </div>

      <p className="text-sm text-slate-500">
        Showing {visibleTasks.length} of {tasks.length} tasks
      </p>

      {visibleTasks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          {tasks.length === 0 ? emptyMessage : "No tasks match your search."}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}