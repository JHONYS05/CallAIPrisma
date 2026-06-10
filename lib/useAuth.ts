"use client";

import { useSession, signOut } from "next-auth/react";

/**
 * useAuth
 * Returns the session user and helpers for API calls.
 * All API calls now go to /api/* (same Next.js app — no separate Django).
 */
export function useAuth() {
  const { data: session, status } = useSession();

  return {
    user:    session?.user,
    loading: status === "loading",
    signOut: () => signOut({ callbackUrl: "/auth/login" }),
  };
}

/**
 * apiFetch — authenticated fetch for Next.js API routes
 * Uses credentials: "include" — cookie-based session, no token needed.
 */
export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(path, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  if (res.status === 401) {
    signOut({ callbackUrl: "/auth/login" });
    throw new Error("Unauthorized");
  }

  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}
