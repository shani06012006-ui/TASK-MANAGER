import type { ReactNode } from "react";

export const inputClass =
  "w-full rounded-md border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";

interface FormFieldProps {
  label: string;
  name: string;
  error?: string;
  children: ReactNode;
}

export default function FormField({ label, name, error, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}