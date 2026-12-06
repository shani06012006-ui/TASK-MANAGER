"use client";

import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import ErrorMessage from "@/components/ui/ErrorMessage";
import FormField, { inputClass } from "@/components/ui/FormField";
import { sendJson } from "@/lib/api/browser";
import { validateAuth, type FieldErrors } from "@/lib/validation";

interface AuthFormProps {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const [values, setValues] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isRegister = mode === "register";

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError("");

    const validation = validateAuth(mode, values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await sendJson(`/api/auth/${mode}`, "POST", values);
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong.");
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormField label="Username" name="username" error={errors.username}>
        <input
          id="username"
          name="username"
          value={values.username}
          onChange={handleChange}
          autoComplete="username"
          className={inputClass}
        />
      </FormField>

      {isRegister && (
        <FormField label="Email" name="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            autoComplete="email"
            className={inputClass}
          />
        </FormField>
      )}

      <FormField label="Password" name="password" error={errors.password}>
        <input
          id="password"
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          autoComplete={isRegister ? "new-password" : "current-password"}
          className={inputClass}
        />
      </FormField>

      {serverError && <ErrorMessage message={serverError} />}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {isSubmitting ? "Please wait..." : isRegister ? "Create account" : "Log in"}
      </button>
    </form>
  );
}