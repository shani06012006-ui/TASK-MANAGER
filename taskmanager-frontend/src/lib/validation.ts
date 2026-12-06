export type FieldErrors = Record<string, string>;

export function validateAuth(
  mode: "login" | "register",
  values: { username: string; email: string; password: string },
): FieldErrors {
  const errors: FieldErrors = {};

  if (!values.username.trim()) {
    errors.username = "Username is required.";
  }

  if (mode === "register") {
    if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      errors.email = "Enter a valid email address.";
    }
    if (values.password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }
  } else if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateTask(values: { title: string; due_date: string }): FieldErrors {
  const errors: FieldErrors = {};
  const title = values.title.trim();

  if (!title) {
    errors.title = "Title is required.";
  } else if (title.length > 200) {
    errors.title = "Title must be 200 characters or fewer.";
  }

  if (values.due_date && Number.isNaN(Date.parse(values.due_date))) {
    errors.due_date = "Enter a valid date.";
  }

  return errors;
}