import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Task Manager",
    template: "%s | Task Manager",
  },
  description: "A friendly task manager to organize your work and track progress.",
  openGraph: {
    title: "Task Manager",
    description: "A friendly task manager to organize your work and track progress.",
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