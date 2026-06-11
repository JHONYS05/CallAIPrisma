"use client";

import { useEffect, useState } from "react";
import DashboardShell from "../../components/dashboard/DashboardShell";
import StatsRow from "../../components/dashboard/StatsRow";
import CallsTable from "../../components/dashboard/CallsTable";
import AppointmentsPanel from "../../components/dashboard/AppointmentsPanel";
import ActivityFeed from "../../components/dashboard/ActivityFeed";
import { apiFetch } from "../../lib/useAuth";

export interface DashboardStats {
  totalCalls: number;
  answered: number;
  missed: number;
  appointmentsBooked: number;
  avgDurationSeconds: number;
  answerRate: number;
}

export interface CallLog {
  id: string;
  callerNumber: string;
  contactName: string;
  durationSeconds: number;
  status: "answered" | "missed" | "voicemail";
  intent: "appointment" | "inquiry" | "support" | "general";
  aiSummary: string;
  startedAt: string;
}

export interface Appointment {
  id: string;
  contactName: string;
  contactPhone: string;
  service: string;
  scheduledAt: string;
  status: "pending" | "confirmed" | "cancelled" | "completed";
}

const MOCK_STATS: DashboardStats = {
  totalCalls: 1284, answered: 1201, missed: 83,
  appointmentsBooked: 347, avgDurationSeconds: 142, answerRate: 93.5,
};
const MOCK_CALLS: CallLog[] = [
  { id:"1", callerNumber:"+1(415)555-0192", contactName:"Sarah Chen",    durationSeconds:187, status:"answered", intent:"appointment", aiSummary:"Booked cleaning Tue 3pm",       startedAt: new Date(Date.now()-540000).toISOString() },
  { id:"2", callerNumber:"+1(628)555-0341", contactName:"Marcus Webb",   durationSeconds:64,  status:"answered", intent:"inquiry",     aiSummary:"Asked about enterprise pricing", startedAt: new Date(Date.now()-1860000).toISOString() },
  { id:"3", callerNumber:"+1(510)555-0887", contactName:"Unknown",       durationSeconds:0,   status:"missed",   intent:"general",     aiSummary:"No voicemail left",              startedAt: new Date(Date.now()-3120000).toISOString() },
  { id:"4", callerNumber:"+1(415)555-0044", contactName:"Priya Nair",    durationSeconds:223, status:"answered", intent:"appointment", aiSummary:"Rescheduled to Wed 11am",        startedAt: new Date(Date.now()-3600000).toISOString() },
  { id:"5", callerNumber:"+1(650)555-0213", contactName:"James Okafor",  durationSeconds:95,  status:"answered", intent:"support",     aiSummary:"Escalated billing issue",        startedAt: new Date(Date.now()-7200000).toISOString() },
];
const MOCK_APPOINTMENTS: Appointment[] = [
  { id:"1", contactName:"Sarah Chen",    contactPhone:"+1(415)555-0192", service:"Dental Cleaning",    scheduledAt:"2026-03-18T15:00:00Z", status:"confirmed" },
  { id:"2", contactName:"Priya Nair",    contactPhone:"+1(415)555-0044", service:"Consultation",       scheduledAt:"2026-03-19T11:00:00Z", status:"pending"   },
  { id:"3", contactName:"Leila Hoffman", contactPhone:"+1(415)555-0776", service:"New Patient Intake", scheduledAt:"2026-03-20T10:30:00Z", status:"confirmed" },
  { id:"4", contactName:"Marcus Webb",   contactPhone:"+1(628)555-0341", service:"Product Demo",       scheduledAt:"2026-03-21T14:00:00Z", status:"pending"   },
];

export default function DashboardPage() {
  const [stats, setStats]             = useState<DashboardStats>(MOCK_STATS);
  const [calls, setCalls]             = useState<CallLog[]>(MOCK_CALLS);
  const [appointments, setAppts]      = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [loading, setLoading]         = useState(false);

  useEffect(() => {
    setLoading(true);
    apiFetch<{ stats: DashboardStats; calls: CallLog[]; appointments: Appointment[] }>("/api/dashboard")
      .then(d => { setStats(d.stats); setCalls(d.calls); setAppts(d.appointments); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardShell title="Overview" subtitle={`Today · ${new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})}`} loading={loading}>
      <StatsRow stats={stats} />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:"1.25rem", marginTop:"1.25rem" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:"1.25rem" }}>
          <CallsTable calls={calls} />
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:"1.25rem" }}>
          <AppointmentsPanel appointments={appointments} />
          <ActivityFeed calls={calls.slice(0,5)} />
        </div>
      </div>
    </DashboardShell>
  );
}
