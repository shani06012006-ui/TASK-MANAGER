import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/config";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"] });

const description =
  "A friendly task manager to organize your work, track progress, and stay on top of due dates.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Task Manager | Organize your tasks",
    template: "%s | Task Manager",
  },
  description,
  applicationName: "Task Manager",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Task Manager",
    description,
    url: SITE_URL,
    siteName: "Task Manager",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fredoka.className} min-h-screen antialiased`}>{children}</body>
    </html>
  );
}