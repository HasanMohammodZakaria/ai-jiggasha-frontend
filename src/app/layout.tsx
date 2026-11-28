import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: {
    default: "Jiggasha",
    template: "%s · Jiggasha",
  },
  description:
    "Ask questions about your own notes and get answers with page citations, summaries, flashcards and quizzes.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
