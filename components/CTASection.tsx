"use client";
import Link from "next/link";

export default function CTASection() {
  return (
    <section
      style={{
        background: "#0a0f0f",
        padding: "80px 2rem 100px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: 680,
          width: "100%",
          borderRadius: "16px",
          padding: "64px 48px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          background: "linear-gradient(135deg, #0c1f1f 0%, #0f2a1e 50%, #1a1a0f 100%)",
          border: "1px solid rgba(0,229,192,0.12)",
          animation: "fadeSlideUp 0.6s ease both",
        }}
      >
        {/* Glow blobs */}
        <div style={{
          position: "absolute", top: "-40px", left: "-40px",
          width: 220, height: 220, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,229,192,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "-60px", right: "-40px",
          width: 260, height: 260, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245,158,11,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        {/* Heading */}
        <h2 style={{
          fontFamily: "Syne, sans-serif",
          fontWeight: 800,
          fontSize: "clamp(1.75rem, 3.5vw, 2.6rem)",
          letterSpacing: "-0.03em",
          lineHeight: 1.15,
          color: "#f0faf8",
          marginBottom: "1.1rem",
          position: "relative",
        }}>
          Ready to Let AI Handle Your Calls?
        </h2>

        {/* Subtext */}
        <p style={{
          fontSize: "1rem",
          color: "#7a9e9a",
          lineHeight: 1.7,
          maxWidth: 420,
          margin: "0 auto 2.5rem",
          position: "relative",
        }}>
          Set up in minutes. No hardware needed. Start converting missed calls into booked appointments today.
        </p>

        {/* Buttons */}
        <div style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          flexWrap: "wrap",
          position: "relative",
        }}>
          <Link
            href="/signup"
            style={{
              background: "#f59e0b",
              color: "#0a0f0f",
              fontFamily: "Syne, sans-serif",
              fontWeight: 700,
              fontSize: "0.95rem",
              padding: "0.85rem 2rem",
              borderRadius: "8px",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              transition: "transform 0.15s, box-shadow 0.15s",
              boxShadow: "0 4px 20px rgba(245,158,11,0.3)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 28px rgba(245,158,11,0.4)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(245,158,11,0.3)";
            }}
          >
            Start Free Trial →
          </Link>

          <Link
            href="/demo"
            style={{
              background: "transparent",
              color: "#f0faf8",
              fontFamily: "Syne, sans-serif",
              fontWeight: 600,
              fontSize: "0.95rem",
              padding: "0.85rem 2rem",
              borderRadius: "8px",
              textDecoration: "none",
              border: "1.5px solid rgba(0,229,192,0.35)",
              transition: "border-color 0.2s, background 0.2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(0,229,192,0.7)";
              e.currentTarget.style.background = "rgba(0,229,192,0.06)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(0,229,192,0.35)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            Book a Demo
          </Link>
        </div>
      </div>
    </section>
  );
}
