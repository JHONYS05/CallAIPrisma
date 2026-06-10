"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { useAuth } from "../../lib/useAuth";

const NAV = [
  { label:"Overview",     href:"/dashboard",                icon:<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/><rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg> },
  { label:"Calls",        href:"/dashboard/calls",          icon:<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.5 10.97v2a1.33 1.33 0 01-1.45 1.33 13.19 13.19 0 01-5.75-2.05A12.99 12.99 0 012.05 7a13.19 13.19 0 01-2.04-5.77A1.33 1.33 0 011.33.5h2a1.33 1.33 0 011.33 1.15c.085.64.24 1.27.47 1.87a1.33 1.33 0 01-.3 1.41L3.93 5.94a10.67 10.67 0 004 4l.99-.99a1.33 1.33 0 011.41-.3c.6.23 1.23.385 1.87.47a1.33 1.33 0 011.3 1.84z"/></svg> },
  { label:"Appointments", href:"/dashboard/appointments",   icon:<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="2.67" width="14" height="12" rx="1.33"/><path d="M10.67 1.33v2.67M5.33 1.33v2.67M1 6.67h14"/></svg> },
  { label:"Contacts",     href:"/dashboard/contacts",       icon:<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10.67 14v-1.33A2.67 2.67 0 008 10H4a2.67 2.67 0 00-2.67 2.67V14"/><circle cx="6" cy="5.33" r="2.67"/><path d="M13.33 5.33v4M15.33 7.33h-4"/></svg> },
  { label:"Settings",     href:"/dashboard/settings",       icon:<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="2"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M2.93 2.93l1.41 1.41M11.66 11.66l1.41 1.41M2.93 13.07l1.41-1.41M11.66 4.34l1.41-1.41"/></svg> },
];

export default function DashboardShell({
  children, title, subtitle, loading,
}: {
  children: ReactNode; title?: string; subtitle?: string; loading?: boolean;
}) {
  const path = usePathname();
  const { user, signOut } = useAuth();

  return (
    <div style={{ minHeight: "100vh", background: "#0a0f0f", display: "flex", fontFamily: "'DM Sans', sans-serif" }}>
      {/* Sidebar */}
      <aside style={{ width: 220, flexShrink: 0, background: "#0c1515", borderRight: "1px solid rgba(0,229,192,0.08)", display: "flex", flexDirection: "column", padding: "0 0 1.5rem", position: "sticky", top: 0, height: "100vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "1.25rem", borderBottom: "1px solid rgba(0,229,192,0.08)" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#00e5c0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0a0f0f" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.08.02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
          </div>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1rem", color: "#f0faf8" }}>CallAI</span>
        </div>

        <nav style={{ padding: "1rem 0.75rem", flex: 1 }}>
          {NAV.map(item => {
            const active = path === item.href || (item.href !== "/dashboard" && path.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} style={{
                display: "flex", alignItems: "center", gap: "0.65rem",
                padding: "0.55rem 0.75rem", borderRadius: "6px", marginBottom: "2px",
                textDecoration: "none", fontSize: "0.875rem",
                fontWeight: active ? 500 : 400,
                color: active ? "#00e5c0" : "#7a9e9a",
                background: active ? "rgba(0,229,192,0.08)" : "transparent",
                transition: "background 0.15s, color 0.15s",
              }}>
                <span style={{ flexShrink: 0 }}>{item.icon}</span>
                {item.label}
                {active && <span style={{ marginLeft: "auto", width: 4, height: 4, borderRadius: "50%", background: "#00e5c0" }} />}
              </Link>
            );
          })}
        </nav>

        {/* User chip */}
        <div style={{ margin: "0 0.75rem", padding: "0.75rem", borderRadius: "8px", background: "rgba(0,229,192,0.05)", border: "1px solid rgba(0,229,192,0.1)", display: "flex", alignItems: "center", gap: "0.6rem" }}>
          {user?.image ? (
            <img src={user.image} alt="" style={{ width: 30, height: 30, borderRadius: "50%" }} />
          ) : (
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg,#00e5c0,#0f6e56)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, color: "#0a0f0f" }}>
              {user?.name?.charAt(0) || "J"}
            </div>
          )}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "0.8rem", color: "#f0faf8", fontWeight: 500, lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user?.name || "Jane Doe"}</div>
            <div style={{ fontSize: "0.7rem", color: "#7a9e9a" }}>Pro plan</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, minWidth: 0, padding: "1.75rem", overflowY: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.75rem" }}>
          <div>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.35rem", color: "#f0faf8", letterSpacing: "-0.02em", lineHeight: 1.2 }}>{title || "Dashboard"}</h1>
            {subtitle && <p style={{ fontSize: "0.82rem", color: "#7a9e9a", marginTop: "2px" }}>{subtitle}</p>}
          </div>
          <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
            {loading && <span style={{ fontSize: "0.78rem", color: "#00e5c0" }}>Syncing…</span>}
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}
