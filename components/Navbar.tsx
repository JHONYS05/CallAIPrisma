"use client";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const isSignedIn = status === "authenticated";

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 2rem", height: "60px",
      background: "rgba(10,15,15,0.85)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid var(--border)",
      animation: "fadeIn 0.6s ease both",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%",
          background: "var(--teal,#00e5c0)", display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0f0f" strokeWidth="2.5">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.08.02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
          </svg>
        </div>
        <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.15rem", color: "#f0faf8", letterSpacing: "-0.02em" }}>
          CallAI
        </span>
      </div>

      {/* Nav links */}
      <div style={{ display: "flex", gap: "2rem" }}>
        {["Features", "How It Works", "Pricing"].map((item) => (
          <Link key={item} href={`#${item.toLowerCase().replace(/ /g, "-")}`}
            style={{ color: "#7a9e9a", fontSize: "0.9rem", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#f0faf8")}
            onMouseLeave={e => (e.currentTarget.style.color = "#7a9e9a")}
          >{item}</Link>
        ))}
      </div>

      {/* Auth buttons */}
      <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
        {isSignedIn ? (
          <>
            {/* Avatar */}
            {session.user?.image && (
              <img src={session.user.image} alt={session.user.name || ""}
                style={{ width: 30, height: 30, borderRadius: "50%", border: "2px solid rgba(0,229,192,0.3)" }}
              />
            )}
            <Link href="/dashboard" style={{
              color: "#f0faf8", fontSize: "0.875rem", textDecoration: "none",
              padding: "0.4rem 0.85rem", borderRadius: "6px",
              background: "rgba(0,229,192,0.08)", border: "1px solid rgba(0,229,192,0.2)",
            }}>
              Dashboard
            </Link>
            <button onClick={() => signOut({ callbackUrl: "/" })} style={{
              background: "none", border: "none", color: "#7a9e9a",
              fontSize: "0.875rem", cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            }}>
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link href="/auth/login" style={{ color: "#7a9e9a", fontSize: "0.9rem", textDecoration: "none", padding: "0.4rem 0.8rem" }}>
              Log In
            </Link>
            <Link href="/auth/login" style={{
              background: "#00e5c0", color: "#0a0f0f",
              fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.85rem",
              padding: "0.5rem 1.1rem", borderRadius: "6px", textDecoration: "none",
              transition: "background 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.background = "#00b89a")}
              onMouseLeave={e => (e.currentTarget.style.background = "#00e5c0")}
            >
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
