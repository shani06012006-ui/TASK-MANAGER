import type { ReactNode } from "react";

export const inputClass =
  "w-full rounded-2xl border-2 border-violet-100 bg-white px-4 py-2.5 text-slate-800 placeholder:text-slate-400 transition focus:border-violet-400 focus:outline-none focus:ring-4 focus:ring-violet-100";

interface FormFieldProps {
  label: string;
  name: string;
  error?: string;
  children: ReactNode;
}

export default function FormField({ label, name, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-violet-900">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm font-medium text-rose-600">{error}</p>}
    </div>
  );
}