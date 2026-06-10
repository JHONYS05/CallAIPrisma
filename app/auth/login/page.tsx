"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  // Already signed in → redirect to dashboard
  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await signIn("google", {
        callbackUrl: "/dashboard",
        redirect:    false,
      });
      if (result?.error) {
        setError("Sign-in failed. Please try again.");
        setLoading(false);
      }
      // On success NextAuth redirects to callbackUrl automatically
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  if (status === "loading") return <LoadingScreen />;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0f0f",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif",
      padding: "1.5rem",
    }}>
      {/* Background grid */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: "linear-gradient(rgba(0,229,192,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,192,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      <div style={{
        width: "100%",
        maxWidth: 420,
        position: "relative",
        zIndex: 1,
        animation: "fadeSlideUp 0.5s ease both",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.6rem",
            marginBottom: "1.5rem",
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "#00e5c0",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0f0f" strokeWidth="2.5">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.1 1.18 2 2 0 012.08.02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
            </div>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.3rem", color: "#f0faf8" }}>
              CallAI
            </span>
          </div>
          <h1 style={{
            fontFamily: "Syne, sans-serif",
            fontWeight: 800,
            fontSize: "1.75rem",
            letterSpacing: "-0.03em",
            color: "#f0faf8",
            marginBottom: "0.5rem",
          }}>
            Welcome back
          </h1>
          <p style={{ fontSize: "0.9rem", color: "#7a9e9a" }}>
            Sign in to your CallAI account
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "#0c1515",
          border: "1px solid rgba(0,229,192,0.12)",
          borderRadius: "16px",
          padding: "2.5rem",
        }}>
          {/* Error */}
          {error && (
            <div style={{
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.25)",
              borderRadius: "8px",
              padding: "0.75rem 1rem",
              marginBottom: "1.5rem",
              fontSize: "0.85rem",
              color: "#f87171",
            }}>
              {error}
            </div>
          )}

          {/* Google button */}
          <button
            onClick={handleGoogleSignIn}
            disabled={loading}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.75rem",
              background: loading ? "rgba(255,255,255,0.05)" : "#ffffff",
              color: "#1a1a1a",
              border: "none",
              borderRadius: "10px",
              padding: "0.9rem 1.5rem",
              fontSize: "0.95rem",
              fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "opacity 0.2s, transform 0.15s",
              opacity: loading ? 0.7 : 1,
            }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            {loading ? (
              <Spinner />
            ) : (
              <GoogleIcon />
            )}
            {loading ? "Signing in…" : "Continue with Google"}
          </button>

          {/* Divider */}
          <div style={{
            display: "flex", alignItems: "center", gap: "1rem",
            margin: "1.75rem 0",
          }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(0,229,192,0.08)" }} />
            <span style={{ fontSize: "0.78rem", color: "#7a9e9a" }}>secure sign-in</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(0,229,192,0.08)" }} />
          </div>

          {/* Trust badges */}
          <div style={{
            display: "flex", justifyContent: "center", gap: "1.5rem",
            flexWrap: "wrap",
          }}>
            {["SOC 2 compliant", "256-bit encryption", "GDPR ready"].map(badge => (
              <div key={badge} style={{
                display: "flex", alignItems: "center", gap: "0.35rem",
                fontSize: "0.75rem", color: "#7a9e9a",
              }}>
                <span style={{ color: "#00e5c0", fontSize: "0.7rem" }}>✓</span>
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p style={{
          textAlign: "center",
          fontSize: "0.78rem",
          color: "#7a9e9a",
          marginTop: "1.5rem",
          lineHeight: 1.6,
        }}>
          By signing in you agree to our{" "}
          <a href="/terms" style={{ color: "#00e5c0", textDecoration: "none" }}>Terms</a>
          {" "}and{" "}
          <a href="/privacy" style={{ color: "#00e5c0", textDecoration: "none" }}>Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function Spinner() {
  return (
    <div style={{
      width: 18, height: 18,
      border: "2px solid rgba(0,0,0,0.15)",
      borderTopColor: "#1a1a1a",
      borderRadius: "50%",
      animation: "spin 0.7s linear infinite",
    }} />
  );
}

function LoadingScreen() {
  return (
    <div style={{
      minHeight: "100vh", background: "#0a0f0f",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{
        width: 32, height: 32,
        border: "2px solid rgba(0,229,192,0.2)",
        borderTopColor: "#00e5c0",
        borderRadius: "50%",
        animation: "spin 0.7s linear infinite",
      }} />
    </div>
  );
}
