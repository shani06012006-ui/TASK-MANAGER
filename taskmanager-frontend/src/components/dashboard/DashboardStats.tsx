interface DashboardStatsProps {
  total: number;
  completed: number;
  pending: number;
}

export default function DashboardStats({ total, completed, pending }: DashboardStatsProps) {
  const items = [
    { label: "Total tasks", value: total },
    { label: "Completed", value: completed },
    { label: "Pending", value: pending },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-600">{item.label}</p>
          <p className="mt-2 text-3xl font-bold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}