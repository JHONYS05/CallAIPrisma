"use client";
import { useState } from "react";
import type { CallLog } from "../../app/dashboard/page";

const STATUS_STYLES: Record<string, { bg: string; color: string; label: string }> = {
  answered:  { bg: "rgba(0,229,192,0.1)",  color: "#00e5c0", label: "Answered"  },
  missed:    { bg: "rgba(239,68,68,0.12)", color: "#f87171", label: "Missed"    },
  voicemail: { bg: "rgba(245,158,11,0.1)", color: "#fbbf24", label: "Voicemail" },
};

const INTENT_LABELS: Record<string, string> = {
  appointment: "📅 Booking",
  inquiry:     "💬 Inquiry",
  support:     "🔧 Support",
  general:     "📞 General",
};

function fmtDuration(s: number) {
  if (s === 0) return "—";
  const m = Math.floor(s / 60), r = s % 60;
  return m > 0 ? `${m}m ${r}s` : `${r}s`;
}

function fmtTime(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function CallsTable({ calls }: { calls: CallLog[] }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("all");

  const filters = ["all", "answered", "missed", "voicemail"];
  const filtered = filter === "all" ? calls : calls.filter(c => c.status === filter);

  return (
    <div style={{
      background: "#0c1515",
      border: "1px solid rgba(0,229,192,0.1)",
      borderRadius: "10px",
      overflow: "hidden",
      animation: "fadeSlideUp 0.5s ease 0.25s both",
    }}>
      {/* Header */}
      <div style={{
        padding: "1rem 1.25rem",
        borderBottom: "1px solid rgba(0,229,192,0.08)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: "0.75rem",
      }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#f0faf8" }}>
          Recent Calls
        </h2>
        {/* Filter pills */}
        <div style={{ display: "flex", gap: "0.35rem" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              background: filter === f ? "rgba(0,229,192,0.12)" : "transparent",
              color: filter === f ? "#00e5c0" : "#7a9e9a",
              border: `1px solid ${filter === f ? "rgba(0,229,192,0.3)" : "rgba(255,255,255,0.06)"}`,
              borderRadius: "999px", padding: "0.25rem 0.7rem",
              fontSize: "0.75rem", cursor: "pointer",
              fontFamily: "DM Sans, sans-serif",
              transition: "all 0.15s",
              textTransform: "capitalize",
            }}>
              {f === "all" ? `All (${calls.length})` : `${STATUS_STYLES[f]?.label} (${calls.filter(c => c.status === f).length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(0,229,192,0.06)" }}>
              {["Caller", "Intent", "Duration", "Status", "Time", ""].map(h => (
                <th key={h} style={{
                  padding: "0.65rem 1.25rem", textAlign: "left",
                  fontSize: "0.72rem", color: "#7a9e9a",
                  fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((call, i) => {
              const st = STATUS_STYLES[call.status];
              const isOpen = expanded === call.id;
              return (
                <>
                  <tr key={call.id} style={{
                    borderBottom: "1px solid rgba(0,229,192,0.05)",
                    transition: "background 0.15s",
                    cursor: "pointer",
                    animation: `fadeSlideUp 0.4s ease ${i * 40}ms both`,
                  }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,229,192,0.03)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    onClick={() => setExpanded(isOpen ? null : call.id)}
                  >
                    <td style={{ padding: "0.75rem 1.25rem", minWidth: 160 }}>
                      <div style={{ fontWeight: 500, fontSize: "0.875rem", color: "#f0faf8", lineHeight: 1.3 }}>
                        {call.contact_name !== "Unknown" ? call.contact_name : <span style={{ color: "#7a9e9a" }}>Unknown</span>}
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "#7a9e9a", marginTop: 1 }}>{call.caller_number}</div>
                    </td>
                    <td style={{ padding: "0.75rem 1.25rem" }}>
                      <span style={{ fontSize: "0.8rem", color: "#a0c0bc" }}>{INTENT_LABELS[call.intent]}</span>
                    </td>
                    <td style={{ padding: "0.75rem 1.25rem" }}>
                      <span style={{ fontSize: "0.85rem", color: "#f0faf8", fontVariantNumeric: "tabular-nums" }}>
                        {fmtDuration(call.duration_seconds)}
                      </span>
                    </td>
                    <td style={{ padding: "0.75rem 1.25rem" }}>
                      <span style={{
                        background: st.bg, color: st.color,
                        borderRadius: "999px", padding: "0.2rem 0.6rem",
                        fontSize: "0.75rem", fontWeight: 500,
                      }}>{st.label}</span>
                    </td>
                    <td style={{ padding: "0.75rem 1.25rem" }}>
                      <span style={{ fontSize: "0.8rem", color: "#7a9e9a", whiteSpace: "nowrap" }}>{fmtTime(call.started_at)}</span>
                    </td>
                    <td style={{ padding: "0.75rem 1rem", textAlign: "right" }}>
                      <span style={{
                        color: "#7a9e9a", fontSize: "0.8rem",
                        transform: isOpen ? "rotate(90deg)" : "rotate(0)",
                        display: "inline-block", transition: "transform 0.2s",
                      }}>›</span>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr key={`${call.id}-expand`}>
                      <td colSpan={6} style={{ padding: "0 1.25rem 1rem", background: "rgba(0,229,192,0.03)" }}>
                        <div style={{
                          borderLeft: "2px solid rgba(0,229,192,0.3)",
                          paddingLeft: "0.85rem",
                          fontSize: "0.82rem",
                          color: "#a0c0bc",
                          lineHeight: 1.6,
                        }}>
                          <span style={{ color: "#7a9e9a", marginRight: "0.5rem" }}>AI summary:</span>
                          {call.ai_summary || "No summary available."}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div style={{
        padding: "0.75rem 1.25rem",
        borderTop: "1px solid rgba(0,229,192,0.06)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontSize: "0.78rem", color: "#7a9e9a" }}>
          Showing {filtered.length} of {calls.length} calls
        </span>
        <button style={{
          fontSize: "0.78rem", color: "#00e5c0",
          background: "none", border: "none", cursor: "pointer",
          fontFamily: "DM Sans, sans-serif",
        }}>
          View all →
        </button>
      </div>
    </div>
  );
}
