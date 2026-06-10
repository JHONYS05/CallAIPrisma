/**
 * TenantThemeProvider
 * Fetches tenant branding from DRF and injects CSS variables + Google Fonts
 * into the document. Works with Next.js App Router.
 *
 * Usage in layout.tsx:
 *   <TenantThemeProvider>
 *     {children}
 *   </TenantThemeProvider>
 */

"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export interface TenantTheme {
  brand_name: string;
  tagline: string;
  logo_url: string;
  favicon_url: string;
  color_primary: string;
  color_accent: string;
  color_bg: string;
  color_surface: string;
  color_text: string;
  color_muted: string;
  font_heading: string;
  font_body: string;
  privacy_policy_url: string;
  terms_url: string;
  css_variables: Record<string, string>;
  google_fonts_url: string;
}

const DEFAULT_THEME: TenantTheme = {
  brand_name: "CallAI",
  tagline: "Never Miss a Call. AI Answers Instantly.",
  logo_url: "",
  favicon_url: "",
  color_primary: "#00e5c0",
  color_accent: "#f59e0b",
  color_bg: "#0a0f0f",
  color_surface: "#0c1515",
  color_text: "#f0faf8",
  color_muted: "#7a9e9a",
  font_heading: "Syne",
  font_body: "DM Sans",
  privacy_policy_url: "",
  terms_url: "",
  css_variables: {},
  google_fonts_url: "",
};

const TenantContext = createContext<TenantTheme>(DEFAULT_THEME);

export function useTenant() {
  return useContext(TenantContext);
}

async function fetchTheme(): Promise<TenantTheme> {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8001";
  const host = typeof window !== "undefined" ? window.location.hostname : "";

  const params = new URLSearchParams();
  if (host && host !== "localhost") params.set("domain", host);

  const res = await fetch(`${API}/api/tenant/theme/?${params}`, {
    next: { revalidate: 300 }, // cache 5 min
  });

  if (!res.ok) return DEFAULT_THEME;
  return res.json();
}

export function TenantThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<TenantTheme>(DEFAULT_THEME);

  useEffect(() => {
    fetchTheme().then((t) => {
      setTheme(t);
      applyTheme(t);
    });
  }, []);

  return (
    <TenantContext.Provider value={theme}>
      {children}
    </TenantContext.Provider>
  );
}

/** Injects CSS variables and Google Fonts link into <head>. */
function applyTheme(theme: TenantTheme) {
  // CSS variables on :root
  const vars = Object.entries(theme.css_variables)
    .map(([k, v]) => `${k}: ${v};`)
    .join("\n  ");

  let styleEl = document.getElementById("tenant-theme") as HTMLStyleElement;
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "tenant-theme";
    document.head.appendChild(styleEl);
  }
  styleEl.textContent = `:root {\n  ${vars}\n}`;

  // Google Fonts
  if (theme.google_fonts_url) {
    let fontEl = document.getElementById("tenant-fonts") as HTMLLinkElement;
    if (!fontEl) {
      fontEl = document.createElement("link");
      fontEl.id = "tenant-fonts";
      fontEl.rel = "stylesheet";
      document.head.appendChild(fontEl);
    }
    fontEl.href = theme.google_fonts_url;
  }

  // Favicon
  if (theme.favicon_url) {
    let faviconEl = document.querySelector("link[rel='icon']") as HTMLLinkElement;
    if (!faviconEl) {
      faviconEl = document.createElement("link");
      faviconEl.rel = "icon";
      document.head.appendChild(faviconEl);
    }
    faviconEl.href = theme.favicon_url;
  }

  // Page title prefix
  if (theme.brand_name) {
    document.title = document.title.replace(/^.*? —/, `${theme.brand_name} —`);
  }
}
