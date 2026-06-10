"use client";
import { useState, useEffect } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import { Badge, Card, CardHeader, StatCard, ActionButton } from "@/components/ui";
import { useAuth, apiFetch } from "@/lib/useAuth";

interface Appointment {
  id: number;
  contact_name: string;
  contact_phone: string;
  service: string;
  scheduled_at: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
}

const MOCK: Appointment[] = [
  { id:1, contact_name:"Anna Blake",    contact_phone:"+1(510)555-0234", service:"Follow-up",         scheduled_at:"2026-03-14T10:00:00Z", status:"confirmed" },
  { id:2, contact_name:"David Park",    contact_phone:"+1(707)555-0891", service:"Consultation",      scheduled_at:"2026-03-14T14:30:00Z", status:"pending"   },
  { id:3, contact_name:"Sarah Chen",    contact_phone:"+1(415)555-0192", service:"Dental Cleaning",   scheduled_at:"2026-03-18T15:00:00Z", status:"confirmed" },
  { id:4, contact_name:"Priya Nair",    contact_phone:"+1(415)555-0044", service:"Consultation",      scheduled_at:"2026-03-19T11:00:00Z", status:"pending"   },
  { id:5, contact_name:"Leila Hoffman", contact_phone:"+1(415)555-0776", service:"New Patient Intake",scheduled_at:"2026-03-20T10:30:00Z", status:"confirmed" },
  { id:6, contact_name:"Marcus Webb",   contact_phone:"+1(628)555-0341", service:"Product Demo",      scheduled_at:"2026-03-21T14:00:00Z", status:"pending"   },
  { id:7, contact_name:"Tom Nguyen",    contact_phone:"+1(415)555-0561", service:"Follow-up",         scheduled_at:"2026-03-22T09:00:00Z", status:"confirmed" },
  { id:8, contact_name:"James Okafor",  contact_phone:"+1(650)555-0213", service:"Dental Cleaning",   scheduled_at:"2026-03-10T13:00:00Z", status:"cancelled" },
];

function fmtAppt(iso: string) {
  const d = new Date(iso);
  return {
    date: d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
    time: d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
  };
}

export default function AppointmentsPage() {
  const { } = useAuth();
  const [appts, setAppts] = useState<Appointment[]>(MOCK);
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    
    apiFetch<{ results: Appointment[] }>("/api/appointments/?ordering=scheduled_at&limit=50")
      .then(d => setAppts(d.results))
      .catch(() => {});
  }, [token]);

  const changeStatus = async (id: number, action: "confirm" | "cancel") => {
    setAppts(prev => prev.map(a => a.id === id ? { ...a, status: action === "confirm" ? "confirmed" : "cancelled" } : a));
    if (token) {
      await apiFetch(`/api/appointments/${id}/${action}/`, token, { method: "POST" }).catch(() => {});
    }
  };

  const filtered = appts.filter(a => filter === "all" || a.status === filter);
  const pending   = appts.filter(a => a.status === "pending").length;
  const confirmed = appts.filter(a => a.status === "confirmed").length;

  return (
    <DashboardShell title="Appointments" subtitle="March 2026">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        <StatCard label="This month"  value={appts.length}  sub="+18% vs last month" subColor="#1D9E75" />
        <StatCard label="Pending"     value={pending}        sub="Awaiting confirmation" subColor="#BA7517" />
        <StatCard label="Confirmed"   value={confirmed}      sub="Upcoming this month" subColor="#1D9E75" />
        <StatCard label="No-shows"    value={3}              sub="2.3% no-show rate" />
      </div>

      <Card>
        <CardHeader>
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#f0faf8" }}>All appointments</span>
          <div style={{ display: "flex", gap: 4 }}>
            {["all", "pending", "confirmed", "cancelled"].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                borderRadius: "999px", padding: "3px 10px", fontSize: 11,
                cursor: "pointer", fontFamily: "'DM Sans',sans-serif",
                background: filter === f ? "rgba(0,229,192,0.1)" : "transparent",
                color: filter === f ? "#00e5c0" : "#7a9e9a",
                border: `1px solid ${filter === f ? "rgba(0,229,192,0.3)" : "rgba(255,255,255,0.06)"}`,
                textTransform: "capitalize",
              }}>{f === "all" ? `All (${appts.length})` : f}</button>
            ))}
          </div>
        </CardHeader>

        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(0,229,192,0.06)" }}>
              {["Patient", "Service", "Date & time", "Status", ""].map(h => (
                <th key={h} style={{ padding: "7px 14px", textAlign: "left", fontSize: 11, color: "#7a9e9a", fontWeight: 500, textTransform: "uppercase", letterSpacing: ".04em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(appt => {
              const { date, time } = fmtAppt(appt.scheduled_at);
              const isOpen = expanded === appt.id;
              return (
                <>
                  <tr key={appt.id}
                    onClick={() => setExpanded(isOpen ? null : appt.id)}
                    style={{ borderBottom: "1px solid rgba(0,229,192,0.05)", cursor: "pointer" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,229,192,0.03)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <td style={{ padding: "10px 14px", fontWeight: 500, fontSize: 13, color: "#f0faf8" }}>{appt.contact_name}</td>
                    <td style={{ padding: "10px 14px", fontSize: 12, color: "#a0c0bc" }}>{appt.service}</td>
                    <td style={{ padding: "10px 14px", fontSize: 12, color: "#f0faf8" }}>{date} · {time}</td>
                    <td style={{ padding: "10px 14px" }}><Badge status={appt.status} /></td>
                    <td style={{ padding: "10px 14px", textAlign: "right", fontSize: 12, color: "#7a9e9a" }}>{isOpen ? "▾" : "›"}</td>
                  </tr>
                  {isOpen && (
                    <tr key={`${appt.id}-exp`}>
                      <td colSpan={5} style={{ padding: "10px 16px", background: "rgba(0,229,192,0.02)" }}>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          {appt.status === "pending" && (
                            <>
                              <ActionButton variant="primary" onClick={() => changeStatus(appt.id, "confirm")}>Confirm</ActionButton>
                              <ActionButton variant="danger"  onClick={() => changeStatus(appt.id, "cancel")}>Cancel</ActionButton>
                            </>
                          )}
                          <ActionButton>Reschedule →</ActionButton>
                          <ActionButton>Send reminder →</ActionButton>
                          <ActionButton>View contact →</ActionButton>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>

        <div style={{ padding: "10px 16px", borderTop: "1px solid rgba(0,229,192,0.06)" }}>
          <span style={{ fontSize: 12, color: "#7a9e9a" }}>Showing {filtered.length} appointment{filtered.length !== 1 ? "s" : ""}</span>
        </div>
      </Card>
    </DashboardShell>
  );
}
