"use client";
import type { CallLog } from "../../app/dashboard/page";

const INTENT_ICONS: Record<string, string> = {
  appointment: "📅",
  inquiry: "💬",
  support: "🔧",
  general: "📞",
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

export default function ActivityFeed({ calls }: { calls: CallLog[] }) {
  return (
    <div style={{
      background: "#0c1515",
      border: "1px solid rgba(0,229,192,0.1)",
      borderRadius: "10px",
      overflow: "hidden",
      animation: "fadeSlideUp 0.5s ease 0.4s both",
    }}>
      <div style={{
        padding: "1rem 1.25rem",
        borderBottom: "1px solid rgba(0,229,192,0.08)",
      }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#f0faf8" }}>
          AI Activity
        </h2>
      </div>

      <div style={{ padding: "0.5rem 0" }}>
        {calls.map((call, i) => (
          <div key={call.id} style={{
            display: "flex", gap: "0.75rem",
            padding: "0.75rem 1.25rem",
            borderBottom: i < calls.length - 1 ? "1px solid rgba(0,229,192,0.05)" : "none",
            animation: `fadeSlideUp 0.4s ease ${i * 50}ms both`,
          }}>
            {/* Icon circle */}
            <div style={{
              width: 30, height: 30, borderRadius: "50%",
              background: call.status === "answered" ? "rgba(0,229,192,0.1)" : "rgba(239,68,68,0.08)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "0.8rem", flexShrink: 0, marginTop: 1,
            }}>
              {call.status === "missed" ? "📵" : INTENT_ICONS[call.intent]}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: "0.82rem", color: "#f0faf8", lineHeight: 1.4 }}>
                {call.ai_summary || `${call.status} call from ${call.caller_number}`}
              </p>
              <div style={{ display: "flex", gap: "0.4rem", alignItems: "center", marginTop: "0.25rem" }}>
                <span style={{ fontSize: "0.72rem", color: "#7a9e9a" }}>{timeAgo(call.started_at)}</span>
                {call.contact_name !== "Unknown" && (
                  <>
                    <span style={{ fontSize: "0.65rem", color: "#7a9e9a" }}>·</span>
                    <span style={{ fontSize: "0.72rem", color: "#a0c0bc" }}>{call.contact_name}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
