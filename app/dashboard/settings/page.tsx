"use client";
import { useState } from "react";
import DashboardShell from "../../../components/dashboard/DashboardShell";
import { Card, FieldRow, Toggle, StyledInput, StyledSelect, SaveButton, ActionButton } from "../../../components/ui/index";
import { useAuth } from "../../../lib/useAuth";

const SECTIONS = ["Profile", "Billing", "Team", "AI behaviour", "Notifications", "Branding", "Domain", "Integrations", "Danger zone"] as const;
type Section = typeof SECTIONS[number];

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  const [active, setActive] = useState<Section>("Profile");

  return (
    <DashboardShell title="Settings" subtitle="Manage your account and preferences">
      <div style={{ display: "flex", gap: 0, background: "#0c1515", border: "1px solid rgba(0,229,192,0.1)", borderRadius: 10, overflow: "hidden", minHeight: 500 }}>
        {/* Settings sidebar */}
        <div style={{ width: 180, flexShrink: 0, borderRight: "1px solid rgba(0,229,192,0.08)", padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 }}>
          {(["Profile", "Billing", "Team"] as const).map(s => <SNavItem key={s} label={s} active={active === s} onClick={() => setActive(s)} />)}
          <p style={{ fontSize: 10, color: "#7a9e9a", textTransform: "uppercase", letterSpacing: ".06em", padding: "10px 10px 4px", marginTop: 4 }}>AI & Calls</p>
          {(["AI behaviour", "Notifications"] as const).map(s => <SNavItem key={s} label={s} active={active === s} onClick={() => setActive(s)} />)}
          <p style={{ fontSize: 10, color: "#7a9e9a", textTransform: "uppercase", letterSpacing: ".06em", padding: "10px 10px 4px", marginTop: 4 }}>White-label</p>
          {(["Branding", "Domain"] as const).map(s => <SNavItem key={s} label={s} active={active === s} onClick={() => setActive(s)} />)}
          <p style={{ fontSize: 10, color: "#7a9e9a", textTransform: "uppercase", letterSpacing: ".06em", padding: "10px 10px 4px", marginTop: 4 }}>More</p>
          {(["Integrations"] as const).map(s => <SNavItem key={s} label={s} active={active === s} onClick={() => setActive(s)} />)}
          <SNavItem label="Danger zone" active={active === "Danger zone"} onClick={() => setActive("Danger zone")} danger />
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: 24, overflowY: "auto", display: "flex", flexDirection: "column", gap: 16 }}>
          {active === "Profile"       && <ProfileSection user={user} />}
          {active === "Billing"       && <BillingSection />}
          {active === "Team"          && <TeamSection />}
          {active === "AI behaviour"  && <AISection />}
          {active === "Notifications" && <NotificationsSection />}
          {active === "Branding"      && <BrandingSection />}
          {active === "Domain"        && <DomainSection />}
          {active === "Integrations"  && <IntegrationsSection />}
          {active === "Danger zone"   && <DangerSection signOut={signOut} />}
        </div>
      </div>
    </DashboardShell>
  );
}

function SNavItem({ label, active, onClick, danger }: { label: string; active: boolean; onClick: () => void; danger?: boolean }) {
  return (
    <div onClick={onClick} style={{
      padding: "7px 10px", borderRadius: 8, fontSize: 13, cursor: "pointer",
      color: active ? "#f0faf8" : danger ? "#f87171" : "#7a9e9a",
      background: active ? "rgba(0,229,192,0.08)" : "transparent",
      fontWeight: active ? 500 : 400, transition: "background .15s",
    }}>
      {label}
    </div>
  );
}

function SectionHeader({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ marginBottom: 4 }}>
      <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: "#f0faf8" }}>{title}</h2>
      {sub && <p style={{ fontSize: 12, color: "#7a9e9a", marginTop: 4 }}>{sub}</p>}
    </div>
  );
}

function CardTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ padding: "12px 18px", borderBottom: "1px solid rgba(0,229,192,0.08)" }}>
      <p style={{ fontSize: 14, fontWeight: 500, color: "#f0faf8" }}>{title}</p>
      {sub && <p style={{ fontSize: 12, color: "#7a9e9a", marginTop: 2 }}>{sub}</p>}
    </div>
  );
}

// ─── Section components ─────────────────────────────────────────────────────

function ProfileSection({ user }: { user: any }) {
  return <>
    <SectionHeader title="Profile" sub="Your account details and preferences" />
    <Card>
      <CardTitle title="Personal info" />
      <FieldRow label="Full name" desc="Shown in the dashboard and emails"><StyledInput defaultValue={user?.name || "Jane Doe"} /></FieldRow>
      <FieldRow label="Email" desc="Your Google account email"><StyledInput defaultValue={user?.email || "jane@example.com"} disabled style={{ opacity: .5, cursor: "not-allowed" }} /></FieldRow>
      <FieldRow label="Timezone" desc="Used for scheduling and reminders">
        <StyledSelect defaultValue="America/Los_Angeles">
          <option>America/Los_Angeles (PST)</option>
          <option>America/New_York (EST)</option>
          <option>Europe/London (GMT)</option>
          <option>Asia/Tokyo (JST)</option>
        </StyledSelect>
      </FieldRow>
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><SaveButton /></div>
    </Card>
    <Card>
      <CardTitle title="Business hours" sub="AI only answers calls during these hours" />
      <FieldRow label="Weekdays"><div style={{ display: "flex", gap: 8, alignItems: "center" }}><StyledInput defaultValue="9:00 AM" style={{ minWidth: 90 }} /><span style={{ fontSize: 12, color: "#7a9e9a" }}>to</span><StyledInput defaultValue="6:00 PM" style={{ minWidth: 90 }} /></div></FieldRow>
      <FieldRow label="Weekends"><Toggle defaultOn={false} /></FieldRow>
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><SaveButton /></div>
    </Card>
  </>;
}

function AISection() {
  return <>
    <SectionHeader title="AI behaviour" sub="Configure how your AI receptionist handles calls" />
    <Card>
      <CardTitle title="Voice & greeting" />
      <FieldRow label="AI voice" desc="Voice used when speaking to callers">
        <StyledSelect><option>Polly.Joanna (Female, US)</option><option>Polly.Matthew (Male, US)</option><option>Polly.Amy (Female, UK)</option></StyledSelect>
      </FieldRow>
      <FieldRow label="Greeting message" desc="What the AI says when it picks up">
        <StyledInput defaultValue="Thanks for calling. Our AI assistant will help you now." style={{ minWidth: 280 }} />
      </FieldRow>
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><SaveButton /></div>
    </Card>
    <Card>
      <CardTitle title="Features" />
      {[["AI call summaries","Generate GPT-4o summary after every call",true],["Auto-book appointments","Let AI book without human approval",true],["CRM sync","Push contacts to HubSpot after every call",false],["Emergency escalation","Detect urgent calls and alert on-call staff",true],["Voicemail transcription","Transcribe voicemails to text automatically",true]].map(([l, d, on]) => (
        <FieldRow key={String(l)} label={String(l)} desc={String(d)}><Toggle defaultOn={Boolean(on)} /></FieldRow>
      ))}
    </Card>
  </>;
}

function NotificationsSection() {
  return <>
    <SectionHeader title="Notifications" sub="Control when and how you get alerted" />
    <Card>
      <CardTitle title="Email notifications" />
      {[["Missed call alert","Email when a call is missed",true],["New appointment","Email when AI books an appointment",true],["Daily summary","End-of-day call and booking digest",false],["Weekly report","Weekly performance report",true]].map(([l,d,on]) => (
        <FieldRow key={String(l)} label={String(l)} desc={String(d)}><Toggle defaultOn={Boolean(on)} /></FieldRow>
      ))}
    </Card>
    <Card>
      <CardTitle title="SMS alerts" />
      <FieldRow label="Alert phone number" desc="Receive urgent alerts via SMS"><StyledInput defaultValue="+1 (415) 555-0100" /></FieldRow>
      <FieldRow label="Emergency escalation" desc="SMS when AI detects an urgent call"><Toggle defaultOn={true} /></FieldRow>
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><SaveButton /></div>
    </Card>
  </>;
}

function BrandingSection() {
  return <>
    <SectionHeader title="Branding" sub="White-label your CallAI experience" />
    <Card>
      <CardTitle title="Brand identity" />
      <FieldRow label="Brand name" desc="Shown in nav, emails, and SMS"><StyledInput defaultValue="CallAI" /></FieldRow>
      <FieldRow label="Tagline" desc="Shown on the landing page"><StyledInput defaultValue="Never Miss a Call. AI Answers Instantly." style={{ minWidth: 280 }} /></FieldRow>
      <FieldRow label="Logo URL" desc="Hosted image URL (SVG or PNG)"><StyledInput placeholder="https://your-domain.com/logo.svg" style={{ minWidth: 260 }} /></FieldRow>
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><SaveButton /></div>
    </Card>
    <Card>
      <CardTitle title="Colors" />
      {[["Primary color","Main accent (buttons, links)","#00e5c0"],["Accent color","Secondary highlight","#f59e0b"],["Background","Page background","#0a0f0f"],["Surface","Card background","#0c1515"]].map(([l,d,val]) => (
        <FieldRow key={String(l)} label={String(l)} desc={String(d)}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: String(val), border: "1px solid rgba(0,229,192,0.15)", flexShrink: 0 }} />
            <StyledInput defaultValue={String(val)} style={{ minWidth: 110, fontFamily: "monospace", fontSize: 12 }} />
          </div>
        </FieldRow>
      ))}
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><SaveButton /></div>
    </Card>
  </>;
}

function DomainSection() {
  return <>
    <SectionHeader title="Domain" sub="Set up your custom domain or subdomain" />
    <Card>
      <CardTitle title="Subdomain" sub="Free — available immediately" />
      <FieldRow label="Your subdomain" desc="yourname.callai.app">
        <div style={{ display: "flex", alignItems: "center" }}>
          <StyledInput defaultValue="janedoe" style={{ borderRadius: "8px 0 0 8px", borderRight: "none", minWidth: 120 }} />
          <span style={{ padding: "6px 10px", background: "rgba(0,229,192,0.04)", border: "1px solid rgba(0,229,192,0.15)", borderRadius: "0 8px 8px 0", fontSize: 12, color: "#7a9e9a", whiteSpace: "nowrap" }}>.callai.app</span>
        </div>
      </FieldRow>
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><SaveButton /></div>
    </Card>
    <Card>
      <CardTitle title="Custom domain" sub="Pro plan required" />
      <FieldRow label="Custom domain" desc="e.g. calls.yourbusiness.com"><StyledInput placeholder="calls.yourbusiness.com" /></FieldRow>
      <FieldRow label="DNS record" desc="Add this CNAME to your DNS provider">
        <code style={{ fontSize: 12, background: "rgba(0,229,192,0.06)", padding: "3px 8px", borderRadius: 6, color: "#00e5c0", fontFamily: "monospace" }}>CNAME → callai.app</code>
      </FieldRow>
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><SaveButton onSave={() => {}} /></div>
    </Card>
  </>;
}

function BillingSection() {
  return <>
    <SectionHeader title="Billing" sub="Manage your plan and payment details" />
    <Card>
      <CardTitle title="Current plan" sub="Renews April 14, 2026" />
      <FieldRow label="Plan"><span style={{ fontSize: 13, fontWeight: 500, color: "#f0faf8" }}>Pro — $79/mo</span></FieldRow>
      <FieldRow label="Calls this month"><span style={{ fontSize: 13, color: "#f0faf8" }}>284 / unlimited</span></FieldRow>
      <FieldRow label="Team seats"><span style={{ fontSize: 13, color: "#f0faf8" }}>3 / 5 used</span></FieldRow>
      <div style={{ padding: "12px 18px", display: "flex", justifyContent: "flex-end" }}><ActionButton variant="primary">Upgrade plan →</ActionButton></div>
    </Card>
    <Card>
      <CardTitle title="Payment method" />
      <FieldRow label="Card">
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#f0faf8" }}>
          <span style={{ padding: "1px 6px", border: "1px solid rgba(0,229,192,0.15)", borderRadius: 4, fontSize: 11 }}>VISA</span>
          •••• •••• •••• 4242
        </div>
      </FieldRow>
      <FieldRow label="Billing email"><span style={{ fontSize: 13, color: "#f0faf8" }}>jane@example.com</span></FieldRow>
    </Card>
  </>;
}

function TeamSection() {
  const MEMBERS = [["Jane Doe","jane@example.com","JD","#1D9E75","Owner"],["Alex Kim","alex@example.com","AK","#185FA5","Admin"],["Sam Rivera","sam@example.com","SR","#854F0B","Member"]];
  return <>
    <SectionHeader title="Team" sub="Manage who has access to your account" />
    <Card>
      <div style={{ padding: "12px 18px", borderBottom: "1px solid rgba(0,229,192,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><p style={{ fontSize: 14, fontWeight: 500, color: "#f0faf8" }}>Members</p><p style={{ fontSize: 12, color: "#7a9e9a", marginTop: 2 }}>3 of 5 seats used</p></div>
        <ActionButton variant="primary">Invite member →</ActionButton>
      </div>
      {MEMBERS.map(([n, e, i, c, r]) => (
        <div key={String(e)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 18px", borderBottom: "1px solid rgba(0,229,192,0.06)" }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: `${c}22`, color: String(c), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 500, flexShrink: 0 }}>{i}</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: "#f0faf8" }}>{n}</p>
            <p style={{ fontSize: 11, color: "#7a9e9a" }}>{e}</p>
          </div>
          <StyledSelect defaultValue={String(r)} disabled={r === "Owner"} style={{ opacity: r === "Owner" ? .5 : 1 }}>
            <option>Owner</option><option>Admin</option><option>Member</option>
          </StyledSelect>
          {r !== "Owner" && <ActionButton variant="danger">Remove</ActionButton>}
        </div>
      ))}
    </Card>
  </>;
}

function IntegrationsSection() {
  const INTEG = [["Twilio","Phone number and voice streaming","Connected · +1(415)555-0100",true],["OpenAI","Whisper + GPT-4o","Connected · gpt-4o",true],["HubSpot","CRM contact sync","Not connected",false],["Stripe","Billing and subscriptions","Connected · Pro plan",true],["Google Calendar","Appointment availability sync","Not connected",false],["Slack","Team alerts","Not connected",false]];
  return <>
    <SectionHeader title="Integrations" sub="Connect your external tools" />
    {INTEG.map(([n,d,status,connected]) => (
      <Card key={String(n)} style={{ marginBottom: 0 }}>
        <FieldRow label={String(n)} desc={String(d)}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ borderRadius: "999px", padding: "2px 8px", fontSize: 11, fontWeight: 500, background: connected ? "rgba(29,158,117,0.12)" : "rgba(186,117,23,0.12)", color: connected ? "#1D9E75" : "#BA7517" }}>{status}</span>
            <ActionButton variant={connected ? "danger" : "primary"}>{connected ? "Disconnect" : "Connect"}</ActionButton>
          </div>
        </FieldRow>
      </Card>
    ))}
  </>;
}

function DangerSection({ signOut }: { signOut: () => void }) {
  return <>
    <SectionHeader title="Danger zone" sub="Irreversible actions — proceed with caution" />
    <Card style={{ border: "1px solid rgba(239,68,68,0.25)" }}>
      <FieldRow label="Export all data" desc="Download a CSV of all calls, contacts, and appointments"><ActionButton>Export CSV →</ActionButton></FieldRow>
      <FieldRow label="Pause AI answering" desc="Temporarily stop the AI from picking up calls"><Toggle defaultOn={false} /></FieldRow>
      <FieldRow label="Sign out" desc="Sign out of your CallAI account"><ActionButton variant="danger" onClick={signOut}>Sign out</ActionButton></FieldRow>
      <FieldRow label="Delete all call logs" desc="Permanently delete all call transcripts and summaries"><ActionButton variant="danger">Delete logs</ActionButton></FieldRow>
      <FieldRow label="Delete account" desc="Permanently delete your account and all data. Cannot be undone."><ActionButton variant="danger">Delete account</ActionButton></FieldRow>
    </Card>
  </>;
}
