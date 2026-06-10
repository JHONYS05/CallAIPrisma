"use client";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: "#080d0d",
      borderTop: "1px solid rgba(0,229,192,0.08)",
      padding: "1.5rem 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "1rem",
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{
          width: 26, height: 26, borderRadius: "50%",
          background: "#00e5c0",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0,
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0a0f0f" strokeWidth="2.5">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.08.02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
          </svg>
        </div>
        <span style={{
          fontFamily: "Syne, sans-serif",
          fontWeight: 700,
          fontSize: "0.95rem",
          color: "#f0faf8",
          letterSpacing: "-0.02em",
        }}>
          CallAI
        </span>
      </div>

      {/* Copyright */}
      <p style={{
        fontSize: "0.82rem",
        color: "#7a9e9a",
      }}>
        © {year} CallAI. All rights reserved.
      </p>
    </footer>
  );
}
