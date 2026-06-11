"use client";
import { useState, useEffect } from "react";
import DashboardShell from "../../../components/dashboard/DashboardShell";
import { Badge, Card, CardHeader, StatCard, ActionButton } from "../../../components/ui";
import { useAuth, apiFetch } from "../../../lib/useAuth";

interface Contact {
  id: number;
  name: string;
  phone_number: string;
  email: string;
  notes: string;
  total_calls: number;
  created_at: string;
}

const MOCK: Contact[] = [
  { id:1, name:"Sarah Chen",    phone_number:"+1(415)555-0192", email:"sarah.chen@email.com",    notes:"Prefers afternoon appointments. Dental patient since 2024.", total_calls:7,  created_at:"2024-06-01T00:00:00Z" },
  { id:2, name:"Marcus Webb",   phone_number:"+1(628)555-0341", email:"m.webb@acme.com",          notes:"Enterprise prospect. Interested in multi-seat plan.",        total_calls:4,  created_at:"2025-01-12T00:00:00Z" },
  { id:3, name:"Priya Nair",    phone_number:"+1(415)555-0044", email:"priya.nair@gmail.com",     notes:"New patient. Referred by Sarah Chen.",                        total_calls:5,  created_at:"2025-11-03T00:00:00Z" },
  { id:4, name:"James Okafor",  phone_number:"+1(650)555-0213", email:"james.o@company.io",       notes:"Had a billing dispute — resolved. Handle with care.",         total_calls:3,  created_at:"2025-08-20T00:00:00Z" },
  { id:5, name:"Leila Hoffman", phone_number:"+1(415)555-0776", email:"leila.h@hospital.org",     notes:"New patient intake scheduled. Works in healthcare.",          total_calls:6,  created_at:"2026-01-07T00:00:00Z" },
  { id:6, name:"Tom Nguyen",    phone_number:"+1(415)555-0561", email:"tom.nguyen@startup.co",    notes:"Left voicemail about demo. Follow up needed.",               total_calls:2,  created_at:"2026-02-14T00:00:00Z" },
  { id:7, name:"Anna Blake",    phone_number:"+1(510)555-0234", email:"anna.blake@email.com",     notes:"Long-time patient. Very responsive to SMS reminders.",        total_calls:9,  created_at:"2024-03-22T00:00:00Z" },
  { id:8, name:"David Park",    phone_number:"+1(707)555-0891", email:"d.park@gmail.com",         notes:"First consultation today at 2:30pm.",                        total_calls:2,  created_at:"2026-03-01T00:00:00Z" },
];

const COLORS = ["#1D9E75","#185FA5","#854F0B","#993556","#3B6D11","#A32D2D","#0F6E56","#534AB7"];
const initials = (n: string) => n.split(" ").map(x => x[0]).join("").toUpperCase();

export default function ContactsPage() {
  const { } = useAuth();
  const [contacts, setContacts] = useState<Contact[]>(MOCK);
  const [selected, setSelected]  = useState<number | null>(null);
  const [search, setSearch]       = useState("");
  const [sort, setSort]           = useState("name");

  /*seEffect(() => {
    
    apiFetch<{ results: Contact[] }>("/api/contacts/?limit=100")
      .then(d => setContacts(d.results))
      .catch(() => {});
  }, [token]); */
  useEffect(() => {
  fetch("/api/contacts")
    .then(r => r.json())
    .then(d => setContacts(d.results ?? []))
    .catch(() => {});
  }, []);

  const filtered = contacts
    .filter(c => !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.phone_number.includes(search))
    .sort((a, b) => sort === "calls" ? b.total_calls - a.total_calls : a.name.localeCompare(b.name));

  const selectedContact = selected !== null ? contacts.find(c => c.id === selected) : null;
  const selectedIdx     = selected !== null ? contacts.findIndex(c => c.id === selected) : -1;

  return (
    <DashboardShell title="Contacts" subtitle="Your CRM — synced from call history">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
        <StatCard label="Total contacts"     value={contacts.length} sub="+8 this week" subColor="#1D9E75" />
        <StatCard label="Active"             value={Math.round(contacts.length * 0.83)} sub="Called in last 90 days" />
        <StatCard label="With appointments"  value={Math.round(contacts.length * 0.47)} sub="Booked at least once" />
        <StatCard label="CRM synced"         value={Math.round(contacts.length * 0.63)} sub="HubSpot · up to date" subColor="#1D9E75" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 12 }}>
        {/* Contact list */}
        <Card>
          <CardHeader>
            <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: "#f0faf8" }}>All contacts</span>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Search name or number…"
                style={{ padding: "5px 10px", fontSize: 12, borderRadius: 8, border: "1px solid rgba(0,229,192,0.15)", background: "rgba(0,229,192,0.04)", color: "#f0faf8", fontFamily: "'DM Sans',sans-serif", width: 180, outline: "none" }}
              />
              <select value={sort} onChange={e => setSort(e.target.value)}
                style={{ padding: "5px 8px", fontSize: 12, borderRadius: 8, border: "1px solid rgba(0,229,192,0.15)", background: "#0c1515", color: "#f0faf8", fontFamily: "'DM Sans',sans-serif" }}>
                <option value="name">Sort: Name</option>
                <option value="calls">Sort: Most calls</option>
              </select>
            </div>
          </CardHeader>

          <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(0,229,192,0.06)" }}>
                {["Name", "Phone", "Calls", "Last call"].map(h => (
                  <th key={h} style={{ padding: "7px 14px", textAlign: "left", fontSize: 11, color: "#7a9e9a", fontWeight: 500, textTransform: "uppercase", letterSpacing: ".04em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => {
                const idx = contacts.findIndex(x => x.id === c.id);
                const isSel = selected === c.id;
                return (
                  <tr key={c.id}
                    onClick={() => setSelected(isSel ? null : c.id)}
                    style={{ borderBottom: "1px solid rgba(0,229,192,0.05)", cursor: "pointer", background: isSel ? "rgba(0,229,192,0.06)" : "transparent", transition: "background .12s" }}
                    onMouseEnter={e => { if (!isSel) e.currentTarget.style.background = "rgba(0,229,192,0.03)"; }}
                    onMouseLeave={e => { if (!isSel) e.currentTarget.style.background = "transparent"; }}
                  >
                    <td style={{ padding: "9px 14px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${COLORS[idx % COLORS.length]}22`, color: COLORS[idx % COLORS.length], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 500, flexShrink: 0 }}>
                          {initials(c.name)}
                        </div>
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 500, color: "#f0faf8" }}>{c.name}</p>
                          <p style={{ fontSize: 11, color: "#7a9e9a" }}>{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "9px 14px", fontSize: 12, color: "#7a9e9a" }}>{c.phone_number}</td>
                    <td style={{ padding: "9px 14px", fontSize: 13, color: "#f0faf8", textAlign: "center" }}>{c.total_calls}</td>
                    <td style={{ padding: "9px 14px", fontSize: 11, color: "#7a9e9a" }}>Recently</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div style={{ padding: "10px 16px", borderTop: "1px solid rgba(0,229,192,0.06)" }}>
            <span style={{ fontSize: 12, color: "#7a9e9a" }}>Showing {filtered.length} of {contacts.length} contacts</span>
          </div>
        </Card>

        {/* Detail panel */}
        {selectedContact ? (
          <Card style={{ height: "fit-content" }}>
            {/* Header */}
            <div style={{ padding: "14px 16px", borderBottom: "1px solid rgba(0,229,192,0.08)", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: `${COLORS[selectedIdx % COLORS.length]}22`, color: COLORS[selectedIdx % COLORS.length], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 500, flexShrink: 0 }}>
                {initials(selectedContact.name)}
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 500, color: "#f0faf8" }}>{selectedContact.name}</p>
                <p style={{ fontSize: 12, color: "#7a9e9a" }}>{selectedContact.phone_number}</p>
              </div>
            </div>

            {/* Info */}
            <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(0,229,192,0.08)" }}>
              <p style={{ fontSize: 11, color: "#7a9e9a", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 8 }}>Contact info</p>
              {[["Email", selectedContact.email], ["Total calls", selectedContact.total_calls], ["Since", new Date(selectedContact.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })]].map(([k, v]) => (
                <div key={String(k)} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12 }}>
                  <span style={{ color: "#7a9e9a" }}>{k}</span>
                  <span style={{ color: k === "Email" ? "#00e5c0" : "#f0faf8" }}>{v}</span>
                </div>
              ))}
            </div>

            {/* Notes */}
            <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(0,229,192,0.08)" }}>
              <p style={{ fontSize: 11, color: "#7a9e9a", textTransform: "uppercase", letterSpacing: ".04em", marginBottom: 8 }}>Notes</p>
              <p style={{ fontSize: 12, color: "#7a9e9a", lineHeight: 1.6, borderLeft: "2px solid rgba(0,229,192,0.2)", paddingLeft: 8 }}>{selectedContact.notes}</p>
            </div>

            {/* Actions */}
            <div style={{ padding: "12px 16px", display: "flex", gap: 6, flexWrap: "wrap" }}>
              <ActionButton>Book appt →</ActionButton>
              <ActionButton>Send SMS →</ActionButton>
              <ActionButton>Sync CRM →</ActionButton>
            </div>
          </Card>
        ) : (
          <Card style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <p style={{ fontSize: 13, color: "#7a9e9a" }}>Select a contact to view details</p>
          </Card>
        )}
      </div>
    </DashboardShell>
  );
}
