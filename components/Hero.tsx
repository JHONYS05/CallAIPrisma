"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      display: "flex", alignItems: "center",
      padding: "80px 2rem 2rem",
      position: "relative",
      overflow: "hidden",
      background: "radial-gradient(ellipse 70% 60% at 60% 50%, rgba(0,229,192,0.07) 0%, transparent 70%), #0a0f0f",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        opacity: 0.4,
      }} />

      {/* Content */}
      <div style={{
        maxWidth: "1200px", margin: "0 auto", width: "100%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        gap: "3rem", position: "relative", zIndex: 1,
      }}>

        {/* Left: Text */}
        <div style={{ flex: "0 0 55%", maxWidth: 600 }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            background: "rgba(0,229,192,0.08)", border: "1px solid var(--border)",
            borderRadius: "999px", padding: "0.35rem 0.9rem", marginBottom: "2rem",
            animation: "fadeSlideUp 0.5s ease both",
          }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--teal)", display: "inline-block" }} />
            <span style={{ fontSize: "0.78rem", color: "var(--teal)", fontFamily: "Syne, sans-serif", letterSpacing: "0.04em" }}>
              AI-Powered Phone System
            </span>
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "Syne, sans-serif", fontWeight: 800,
            fontSize: "clamp(2.6rem, 5vw, 4rem)",
            lineHeight: 1.07, letterSpacing: "-0.03em",
            color: "var(--text-primary)",
            marginBottom: "1.5rem",
            animation: "fadeSlideUp 0.6s ease 0.1s both",
          }}>
            Never Miss a Call.{" "}
            <span style={{ color: "var(--teal)" }}>AI<br />Answers Instantly.</span>
          </h1>

          {/* Subtext */}
          <p style={{
            fontSize: "1.05rem", color: "var(--text-muted)", lineHeight: 1.75,
            maxWidth: 480, marginBottom: "2.5rem",
            animation: "fadeSlideUp 0.6s ease 0.2s both",
          }}>
            Your AI receptionist picks up every call, identifies the caller,
            understands their intent, and takes action — booking appointments,
            updating your CRM, and sending confirmations automatically.
          </p>

          {/* CTAs */}
          <div style={{
            display: "flex", gap: "1rem", flexWrap: "wrap",
            animation: "fadeSlideUp 0.6s ease 0.3s both",
          }}>
            <Link href="/signup" style={{
              background: "var(--amber)", color: "#0a0f0f",
              fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem",
              padding: "0.85rem 1.8rem", borderRadius: "8px", textDecoration: "none",
              transition: "transform 0.15s, box-shadow 0.15s",
              boxShadow: "0 4px 20px rgba(245,158,11,0.3)",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(245,158,11,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(245,158,11,0.3)"; }}
            >
              Get Started Free
            </Link>
            <Link href="#demo" style={{
              background: "transparent", color: "var(--text-primary)",
              fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.95rem",
              padding: "0.85rem 1.8rem", borderRadius: "8px", textDecoration: "none",
              border: "1px solid var(--border)",
              transition: "border-color 0.2s, background 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--teal)"; e.currentTarget.style.background = "rgba(0,229,192,0.05)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "transparent"; }}
            >
              See It In Action
            </Link>
          </div>
        </div>

        {/* Right: Animated Phone Orb */}
        <div style={{
          flex: "0 0 40%", display: "flex", alignItems: "center", justifyContent: "center",
          animation: "fadeIn 0.8s ease 0.4s both",
        }}>
          <PhoneOrb />
        </div>
      </div>
    </section>
  );
}

function PhoneOrb() {
  return (
    <div style={{ position: "relative", width: 280, height: 280 }}>
      {/* Outer ring */}
      <div style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        border: "1px solid rgba(0,229,192,0.15)",
        animation: "pulse-ring 3s ease-in-out infinite",
      }} />
      {/* Middle ring */}
      <div style={{
        position: "absolute", inset: "20%", borderRadius: "50%",
        border: "1px solid rgba(0,229,192,0.25)",
        animation: "pulse-ring 3s ease-in-out 0.5s infinite",
      }} />
      {/* Spinning dashed ring */}
      <div style={{
        position: "absolute", inset: "8%", borderRadius: "50%",
        border: "1.5px dashed rgba(0,229,192,0.2)",
        animation: "spin-slow 12s linear infinite",
      }} />

      {/* Center circle */}
      <div style={{
        position: "absolute", inset: "30%", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,229,192,0.25) 0%, rgba(0,229,192,0.05) 70%)",
        border: "1.5px solid rgba(0,229,192,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center",
        animation: "float 4s ease-in-out infinite",
        boxShadow: "0 0 40px rgba(0,229,192,0.2)",
      }}>
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.08.02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
        </svg>
      </div>

      {/* Label: AI Answering */}
      <div style={{
        position: "absolute", top: "22%", right: "5%",
        background: "rgba(0,229,192,0.1)", border: "1px solid rgba(0,229,192,0.3)",
        borderRadius: "6px", padding: "0.25rem 0.6rem",
        fontSize: "0.7rem", color: "var(--teal)", fontFamily: "Syne, sans-serif",
        whiteSpace: "nowrap",
      }}>
        AI Answering
      </div>

      {/* Label: Instant Response */}
      <div style={{
        position: "absolute", bottom: "22%", right: "3%",
        background: "rgba(0,229,192,0.1)", border: "1px solid rgba(0,229,192,0.3)",
        borderRadius: "6px", padding: "0.25rem 0.6rem",
        fontSize: "0.7rem", color: "var(--teal)", fontFamily: "Syne, sans-serif",
        whiteSpace: "nowrap",
      }}>
        Instant Response
      </div>
    </div>
  );
}
