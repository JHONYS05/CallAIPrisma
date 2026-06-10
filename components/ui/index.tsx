"use client";
import { ReactNode, useState } from "react";

// ─── Badge ─────────────────────────────────────────────────────────────────

const BADGE_STYLES: Record<string, { bg: string; color: string }> = {
  answered:  { bg: "rgba(29,158,117,0.12)",  color: "#1D9E75" },
  confirmed: { bg: "rgba(29,158,117,0.12)",  color: "#1D9E75" },
  active:    { bg: "rgba(29,158,117,0.12)",  color: "#1D9E75" },
  connected: { bg: "rgba(29,158,117,0.12)",  color: "#1D9E75" },
  pending:   { bg: "rgba(186,117,23,0.12)",  color: "#BA7517" },
  missed:    { bg: "rgba(163,45,45,0.12)",   color: "#A32D2D" },
  cancelled: { bg: "rgba(163,45,45,0.12)",   color: "#A32D2D" },
  voicemail: { bg: "rgba(186,117,23,0.12)",  color: "#BA7517" },
  completed: { bg: "rgba(122,158,154,0.12)", color: "#7a9e9a" },
  pro:       { bg: "rgba(24,95,165,0.12)",   color: "#185FA5" },
};

export function Badge({ status, label }: { status: string; label?: string }) {
  const s = BADGE_STYLES[status.toLowerCase()] || BADGE_STYLES.completed;
  return (
    <span style={{
      background: s.bg, color: s.color,
      borderRadius: "999px", padding: "2px 8px",
      fontSize: "11px", fontWeight: 500,
      whiteSpace: "nowrap",
    }}>
      {label || status}
    </span>
  );
}

// ─── Toggle ────────────────────────────────────────────────────────────────

export function Toggle({ defaultOn = false, onChange }: { defaultOn?: boolean; onChange?: (v: boolean) => void }) {
  const [on, setOn] = useState(defaultOn);
  const toggle = () => { setOn(!on); onChange?.(!on); };
  return (
    <div onClick={toggle} style={{
      width: 36, height: 20, borderRadius: "999px", flexShrink: 0,
      background: on ? "#1D9E75" : "rgba(255,255,255,0.15)",
      position: "relative", cursor: "pointer", transition: "background .2s",
    }}>
      <div style={{
        position: "absolute", top: 3, left: on ? 19 : 3,
        width: 14, height: 14, borderRadius: "50%", background: "white",
        transition: "left .2s",
      }} />
    </div>
  );
}

// ─── StatCard ──────────────────────────────────────────────────────────────

export function StatCard({ label, value, sub, subColor }: {
  label: string; value: string | number; sub?: string; subColor?: string;
}) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.04)", borderRadius: "8px", padding: "12px 14px",
    }}>
      <p style={{ fontSize: 11, color: "#7a9e9a", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 6 }}>{label}</p>
      <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 22, color: "#f0faf8", lineHeight: 1 }}>{value}</p>
      {sub && <p style={{ fontSize: 11, color: subColor || "#7a9e9a", marginTop: 4 }}>{sub}</p>}
    </div>
  );
}

// ─── Card ──────────────────────────────────────────────────────────────────

export function Card({ children, style }: { children: ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: "#0c1515", border: "1px solid rgba(0,229,192,0.1)",
      borderRadius: "10px", overflow: "hidden",
      ...style,
    }}>
      {children}
    </div>
  );
}

export function CardHeader({ children }: { children: ReactNode }) {
  return (
    <div style={{
      padding: "12px 16px", borderBottom: "1px solid rgba(0,229,192,0.08)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexWrap: "wrap", gap: 8,
    }}>
      {children}
    </div>
  );
}

// ─── FieldRow ──────────────────────────────────────────────────────────────

export function FieldRow({ label, desc, children }: { label: string; desc?: string; children: ReactNode }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 18px", borderBottom: "1px solid rgba(0,229,192,0.06)",
      gap: 16,
    }}>
      <div>
        <p style={{ fontSize: 13, fontWeight: 500, color: "#f0faf8" }}>{label}</p>
        {desc && <p style={{ fontSize: 11, color: "#7a9e9a", marginTop: 2 }}>{desc}</p>}
      </div>
      {children}
    </div>
  );
}

// ─── StyledInput ───────────────────────────────────────────────────────────

export function StyledInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input {...props} style={{
      padding: "6px 10px", fontSize: 12, borderRadius: 8,
      border: "1px solid rgba(0,229,192,0.15)",
      background: "rgba(0,229,192,0.04)", color: "#f0faf8",
      fontFamily: "'DM Sans', sans-serif", minWidth: 200,
      outline: "none",
      ...props.style,
    }} />
  );
}

// ─── StyledSelect ──────────────────────────────────────────────────────────

export function StyledSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} style={{
      padding: "6px 8px", fontSize: 12, borderRadius: 8,
      border: "1px solid rgba(0,229,192,0.15)",
      background: "#0c1515", color: "#f0faf8",
      fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
      outline: "none",
      ...props.style,
    }} />
  );
}

// ─── ActionButton ──────────────────────────────────────────────────────────

export function ActionButton({ children, variant = "default", onClick, disabled }: {
  children: ReactNode; variant?: "default" | "primary" | "danger";
  onClick?: () => void; disabled?: boolean;
}) {
  const styles = {
    default: { bg: "transparent",  color: "#7a9e9a",  border: "1px solid rgba(0,229,192,0.15)" },
    primary: { bg: "#1D9E75",      color: "white",    border: "none" },
    danger:  { bg: "transparent",  color: "#f87171",  border: "1px solid rgba(239,68,68,0.3)" },
  }[variant];
  return (
    <button onClick={onClick} disabled={disabled} style={{
      padding: "5px 12px", fontSize: 12, borderRadius: 8,
      background: styles.bg, color: styles.color, border: styles.border,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily: "'DM Sans', sans-serif", opacity: disabled ? 0.5 : 1,
      transition: "opacity .15s",
    }}>
      {children}
    </button>
  );
}

// ─── SaveButton ────────────────────────────────────────────────────────────

export function SaveButton({ onSave }: { onSave?: () => void }) {
  const [saved, setSaved] = useState(false);
  const handle = () => { setSaved(true); onSave?.(); setTimeout(() => setSaved(false), 2000); };
  return (
    <button onClick={handle} style={{
      padding: "6px 16px", fontSize: 12, borderRadius: 8,
      background: saved ? "rgba(29,158,117,0.2)" : "#1D9E75",
      color: saved ? "#1D9E75" : "white", border: "none",
      cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
      transition: "background .2s, color .2s",
    }}>
      {saved ? "✓ Saved" : "Save changes"}
    </button>
  );
}
