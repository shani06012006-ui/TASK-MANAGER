import type { ComponentType } from "react";
import ProgressBar from "@/components/ui/ProgressBar";
import { CheckCircleIcon, ClockIcon, ListIcon } from "@/components/ui/icons";

interface DashboardStatsProps {
  total: number;
  completed: number;
  pending: number;
}

const cards: {
  key: "total" | "completed" | "pending";
  label: string;
  icon: ComponentType<{ className?: string }>;
  tone: string;
}[] = [
  { key: "total", label: "Total tasks", icon: ListIcon, tone: "bg-violet-100 text-violet-600" },
  { key: "completed", label: "Completed", icon: CheckCircleIcon, tone: "bg-emerald-100 text-emerald-600" },
  { key: "pending", label: "Pending", icon: ClockIcon, tone: "bg-amber-100 text-amber-600" },
];

export default function DashboardStats({ total, completed, pending }: DashboardStatsProps) {
  const values = { total, completed, pending };
  const completionPercent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.key}
              className="flex items-center gap-4 rounded-3xl border-2 border-white bg-white p-5 shadow-[0_6px_0_0_#ddd6fe] transition hover:-translate-y-1"
            >
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${card.tone}`}>
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                <p className="text-3xl font-bold text-slate-900">{values[card.key]}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border-2 border-white bg-white p-6 shadow-[0_6px_0_0_#ddd6fe]">
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-semibold text-violet-900">Overall completion 🎉</span>
          <span className="font-bold text-violet-700">{completionPercent}%</span>
        </div>
        <ProgressBar value={completionPercent} label="Overall completion" />
      </div>
    </div>
  );
}