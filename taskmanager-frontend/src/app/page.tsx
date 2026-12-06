import { redirect } from "next/navigation";

export default function HomePage() {
  // The middleware sends logged-out users from /dashboard to /login
  redirect("/dashboard");
}