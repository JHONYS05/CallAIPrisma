"use client";
import { useState } from "react";
import type { Appointment } from "../../app/dashboard/page";

const STATUS_STYLES: Record<string, { color: string; bg: string }> = {
  pending:   { color: "#fbbf24", bg: "rgba(245,158,11,0.1)"  },
  confirmed: { color: "#00e5c0", bg: "rgba(0,229,192,0.1)"   },
  cancelled: { color: "#f87171", bg: "rgba(239,68,68,0.12)"  },
  completed: { color: "#7a9e9a", bg: "rgba(122,158,154,0.1)" },
};

function fmtApptTime(iso: string) {
  const d = new Date(iso);
  return {
    date: d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
    time: d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
  };
}

export default function AppointmentsPanel({ appointments }: { appointments: Appointment[] }) {
  const [actionId, setActionId] = useState<number | null>(null);

  const handleAction = async (id: number, action: "confirm" | "cancel") => {
    setActionId(id);
    try {
      await fetch(`http://localhost:8001/api/appointments/${id}/${action}/`, {
        method: "POST",
        headers: { Authorization: `Token ${localStorage.getItem("auth_token") || ""}` },
      });
      // In real app: refetch or update local state
    } finally {
      setActionId(null);
    }
  };

  return (
    <div style={{
      background: "#0c1515",
      border: "1px solid rgba(0,229,192,0.1)",
      borderRadius: "10px",
      overflow: "hidden",
      animation: "fadeSlideUp 0.5s ease 0.3s both",
    }}>
      {/* Header */}
      <div style={{
        padding: "1rem 1.25rem",
        borderBottom: "1px solid rgba(0,229,192,0.08)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.95rem", color: "#f0faf8" }}>
          Upcoming
        </h2>
        <span style={{
          background: "rgba(0,229,192,0.1)", color: "#00e5c0",
          borderRadius: "999px", padding: "0.15rem 0.55rem", fontSize: "0.72rem", fontWeight: 600,
        }}>{appointments.length}</span>
      </div>

      {/* List */}
      <div style={{ padding: "0.5rem 0" }}>
        {appointments.map((appt, i) => {
          const { date, time } = fmtApptTime(appt.scheduled_at);
          const st = STATUS_STYLES[appt.status];
          const isLoading = actionId === appt.id;
          return (
            <div key={appt.id} style={{
              padding: "0.85rem 1.25rem",
              borderBottom: i < appointments.length - 1 ? "1px solid rgba(0,229,192,0.05)" : "none",
              animation: `fadeSlideUp 0.4s ease ${i * 50}ms both`,
            }}>
              {/* Top row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontWeight: 500, fontSize: "0.85rem", color: "#f0faf8", lineHeight: 1.3 }}>
                    {appt.contact_name}
                  </p>
                  <p style={{ fontSize: "0.77rem", color: "#7a9e9a", marginTop: 1 }}>{appt.service}</p>
                </div>
                <span style={{
                  background: st.bg, color: st.color,
                  borderRadius: "999px", padding: "0.15rem 0.55rem",
                  fontSize: "0.7rem", fontWeight: 500, whiteSpace: "nowrap", flexShrink: 0,
                  textTransform: "capitalize",
                }}>{appt.status}</span>
              </div>

              {/* Time */}
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginTop: "0.5rem" }}>
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="3" width="14" height="12" rx="2" stroke="#7a9e9a" strokeWidth="1.5"/>
                  <path d="M5 1v3M11 1v3M1 7h14" stroke="#7a9e9a" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span style={{ fontSize: "0.77rem", color: "#a0c0bc" }}>{date}</span>
                <span style={{ fontSize: "0.72rem", color: "#7a9e9a" }}>·</span>
                <span style={{ fontSize: "0.77rem", color: "#a0c0bc" }}>{time}</span>
              </div>

              {/* Actions for pending */}
              {appt.status === "pending" && (
                <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.6rem" }}>
                  <button
                    disabled={isLoading}
                    onClick={() => handleAction(appt.id, "confirm")}
                    style={{
                      background: "rgba(0,229,192,0.1)", color: "#00e5c0",
                      border: "1px solid rgba(0,229,192,0.25)",
                      borderRadius: "5px", padding: "0.28rem 0.65rem",
                      fontSize: "0.75rem", cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      opacity: isLoading ? 0.5 : 1, transition: "opacity 0.15s",
                    }}>
                    Confirm
                  </button>
                  <button
                    disabled={isLoading}
                    onClick={() => handleAction(appt.id, "cancel")}
                    style={{
                      background: "transparent", color: "#f87171",
                      border: "1px solid rgba(239,68,68,0.2)",
                      borderRadius: "5px", padding: "0.28rem 0.65rem",
                      fontSize: "0.75rem", cursor: "pointer",
                      fontFamily: "DM Sans, sans-serif",
                      opacity: isLoading ? 0.5 : 1, transition: "opacity 0.15s",
                    }}>
                    Cancel
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
