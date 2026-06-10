import type { Metadata } from "next";
import "./globals.css";
import AuthProvider from "../lib/AuthProvider";

export const metadata: Metadata = {
  title: "CallAI — Never Miss a Call",
  description: "AI-Powered Phone System that answers instantly, books appointments, and updates your CRM automatically.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
