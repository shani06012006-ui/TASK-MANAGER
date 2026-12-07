interface ProgressBarProps {
  value: number; // 0 to 100
  label?: string;
}

export default function ProgressBar({ value, label = "Completion" }: ProgressBarProps) {
  // Keep the value between 0 and 100 so the bar never overflows
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 w-full overflow-hidden rounded-full bg-slate-200"
    >
      <div
        className="h-full rounded-full bg-indigo-500 transition-all duration-500 ease-out"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}