export function formatDate(value: string): string {
  // Plain dates like "2026-12-10" are parsed as local dates to avoid a one-day shift
  const date = value.length === 10 ? new Date(`${value}T00:00:00`) : new Date(value);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}