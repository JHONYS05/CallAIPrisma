"use client";
import { useEffect, useRef } from "react";
import type { DashboardStats } from "../../app/dashboard/page";

function useCountUp(target: number, duration = 1200) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      if (ref.current) ref.current.textContent = Math.round(target * ease).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return ref;
}

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  accent?: string;
  sub?: string;
  delay?: number;
}

function StatCard({ label, value, suffix = "", accent = "#00e5c0", sub, delay = 0 }: StatCardProps) {
  const ref = useCountUp(value, 1000 + delay);
  return (
    <div style={{
      background: "#0c1515",
      border: "1px solid rgba(0,229,192,0.1)",
      borderRadius: "10px",
      padding: "1.25rem 1.5rem",
      flex: 1,
      minWidth: 0,
      animation: `fadeSlideUp 0.5s ease ${delay}ms both`,
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Glow dot */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: 80, height: 80,
        background: `radial-gradient(circle at 100% 0%, ${accent}18 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />
      <p style={{ fontSize: "0.76rem", color: "#7a9e9a", letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: "0.6rem" }}>
        {label}
      </p>
      <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", color: "#f0faf8", lineHeight: 1, letterSpacing: "-0.03em" }}>
        <span ref={ref}>0</span><span style={{ fontSize: "1.1rem", color: accent, marginLeft: 2 }}>{suffix}</span>
      </p>
      {sub && <p style={{ fontSize: "0.75rem", color: "#7a9e9a", marginTop: "0.45rem" }}>{sub}</p>}
    </div>
  );
}

export default function StatsRow({ stats }: { stats: DashboardStats }) {
  const mins = Math.floor(stats.avg_duration_seconds / 60);
  const secs = stats.avg_duration_seconds % 60;

  return (
    <div style={{ display: "flex", gap: "1rem" }}>
      <StatCard label="Total Calls"        value={stats.total_calls}         sub="All time"                         delay={0}   />
      <StatCard label="Answer Rate"        value={Math.round(stats.answer_rate)} suffix="%" accent="#00e5c0"        sub={`${stats.answered} answered · ${stats.missed} missed`} delay={60}  />
      <StatCard label="Appointments"       value={stats.appointments_booked}  accent="#f59e0b" sub="Booked by AI"   delay={120} />
      <StatCard label="Avg Call Duration"  value={mins}  suffix={`m ${secs}s`} accent="#7a9e9a" sub="Per answered call" delay={180} />
    </div>
  );
}
