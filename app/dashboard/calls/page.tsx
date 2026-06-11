"use client";
import { useState, useEffect } from "react";
import DashboardShell from "../../../components/dashboard/DashboardShell";
import { Badge, Card, CardHeader, StatCard } from "../../../components/ui";
import { apiFetch } from "../../../lib/useAuth";

interface CallLog {
  id: string; callerNumber: string; contactName: string;
  durationSeconds: number; status: string; intent: string;
  aiSummary: string; transcript: string; startedAt: string;
}

const MOCK: CallLog[] = [
  { id:"1", callerNumber:"+1(415)555-0192", contactName:"Sarah Chen",    durationSeconds:187, status:"answered",  intent:"appointment", aiSummary:"Booked dental cleaning for Tue 3pm.", transcript:"Hi, I'd like to book a cleaning appointment for Tuesday afternoon.", startedAt:new Date(Date.now()-540000).toISOString() },
  { id:"2", callerNumber:"+1(628)555-0341", contactName:"Marcus Webb",   durationSeconds:64,  status:"answered",  intent:"inquiry",     aiSummary:"Asked about enterprise pricing.",    transcript:"Can you tell me about your enterprise pricing options?",           startedAt:new Date(Date.now()-1860000).toISOString() },
  { id:"3", callerNumber:"+1(510)555-0887", contactName:"Unknown",       durationSeconds:0,   status:"missed",    intent:"general",     aiSummary:"No voicemail. Missed call SMS sent.", transcript:"",                                                                startedAt:new Date(Date.now()-3120000).toISOString() },
  { id:"4", callerNumber:"+1(415)555-0044", contactName:"Priya Nair",    durationSeconds:223, status:"answered",  intent:"appointment", aiSummary:"Rescheduled to Wed 11am.",            transcript:"I need to reschedule my appointment to Wednesday morning.",        startedAt:new Date(Date.now()-3600000).toISOString() },
  { id:"5", callerNumber:"+1(650)555-0213", contactName:"James Okafor",  durationSeconds:95,  status:"answered",  intent:"support",     aiSummary:"Billing dispute escalated.",          transcript:"I was charged twice this month and need help.",                    startedAt:new Date(Date.now()-7200000).toISOString() },
  { id:"6", callerNumber:"+1(415)555-0776", contactName:"Leila Hoffman", durationSeconds:152, status:"answered",  intent:"appointment", aiSummary:"New patient intake booked Mar 20.",   transcript:"I'm a new patient and would like to schedule an intake.",          startedAt:new Date(Date.now()-9000000).toISOString() },
  { id:"7", callerNumber:"+1(707)555-0019", contactName:"Unknown",       durationSeconds:0,   status:"missed",    intent:"general",     aiSummary:"Called outside business hours.",      transcript:"",                                                                startedAt:new Date(Date.now()-10800000).toISOString() },
  { id:"8", callerNumber:"+1(415)555-0561", contactName:"Tom Nguyen",    durationSeconds:78,  status:"voicemail", intent:"inquiry",     aiSummary:"Voicemail requesting a product demo.", transcript:"Hi, I'd love to see a demo. Please call me back.",                 startedAt:new Date(Date.now()-86400000).toISOString() },
];

function fmt(s: number) { if(!s) return "—"; const m=Math.floor(s/60),r=s%60; return m?`${m}m ${r}s`:`${r}s`; }
function timeAgo(iso: string) {
  const d=Date.now()-new Date(iso).getTime();
  if(d<3600000) return `${Math.floor(d/60000)}m ago`;
  if(d<86400000) return new Date(iso).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
  return new Date(iso).toLocaleDateString("en-US",{month:"short",day:"numeric"});
}

export default function CallsPage() {
  const [calls, setCalls]     = useState<CallLog[]>(MOCK);
  const [expanded, setExp]    = useState<string|null>(null);
  const [filter, setFilter]   = useState("all");
  const [search, setSearch]   = useState("");
  const [intent, setIntent]   = useState("all");

  useEffect(() => {
    apiFetch<{results:CallLog[]}>("/api/calls?limit=50")
      .then(d => setCalls(d.results)).catch(()=>{});
  }, []);

  const filtered = calls.filter(c => {
    const stOk = filter==="all" || c.status===filter;
    const inOk = intent==="all" || c.intent===intent;
    const srOk = !search || c.contactName.toLowerCase().includes(search.toLowerCase()) || c.callerNumber.includes(search);
    return stOk && inOk && srOk;
  });

  const answered = calls.filter(c=>c.status==="answered").length;
  const rate = calls.length ? Math.round((answered/calls.length)*100) : 0;
  const avgDur = answered ? Math.round(calls.filter(c=>c.durationSeconds>0).reduce((a,b)=>a+b.durationSeconds,0)/Math.max(answered,1)) : 0;

  return (
    <DashboardShell title="Calls" subtitle="All inbound call history">
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16}}>
        <StatCard label="Total calls"  value={calls.length.toLocaleString()} sub="All time" />
        <StatCard label="Answer rate"  value={`${rate}%`} sub={`${answered} answered · ${calls.filter(c=>c.status==="missed").length} missed`} />
        <StatCard label="Avg duration" value={`${Math.floor(avgDur/60)}m ${avgDur%60}s`} sub="Per answered call" />
        <StatCard label="This week"    value="48" sub="+12% vs last week" subColor="#1D9E75" />
      </div>
      <Card>
        <CardHeader>
          <span style={{fontFamily:"Syne,sans-serif",fontWeight:700,fontSize:14,color:"#f0faf8"}}>Call log</span>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}}>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search caller, number…"
              style={{padding:"5px 10px",fontSize:12,borderRadius:8,border:"1px solid rgba(0,229,192,0.15)",background:"rgba(0,229,192,0.04)",color:"#f0faf8",fontFamily:"'DM Sans',sans-serif",width:180,outline:"none"}} />
            <select value={filter} onChange={e=>setFilter(e.target.value)}
              style={{padding:"5px 8px",fontSize:12,borderRadius:8,border:"1px solid rgba(0,229,192,0.15)",background:"#0c1515",color:"#f0faf8",fontFamily:"'DM Sans',sans-serif"}}>
              <option value="all">All statuses</option><option value="answered">Answered</option>
              <option value="missed">Missed</option><option value="voicemail">Voicemail</option>
            </select>
            <select value={intent} onChange={e=>setIntent(e.target.value)}
              style={{padding:"5px 8px",fontSize:12,borderRadius:8,border:"1px solid rgba(0,229,192,0.15)",background:"#0c1515",color:"#f0faf8",fontFamily:"'DM Sans',sans-serif"}}>
              <option value="all">All intents</option><option value="appointment">Booking</option>
              <option value="inquiry">Inquiry</option><option value="support">Support</option><option value="general">General</option>
            </select>
          </div>
        </CardHeader>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",tableLayout:"fixed"}}>
            <thead><tr style={{borderBottom:"1px solid rgba(0,229,192,0.06)"}}>
              {["Caller","Intent","Duration","Status","Time",""].map(h=>(
                <th key={h} style={{padding:"7px 14px",textAlign:"left",fontSize:11,color:"#7a9e9a",fontWeight:500,textTransform:"uppercase",letterSpacing:".04em",whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map(call=>(
                <>
                  <tr key={call.id} onClick={()=>setExp(expanded===call.id?null:call.id)}
                    style={{borderBottom:"1px solid rgba(0,229,192,0.05)",cursor:"pointer"}}
                    onMouseEnter={e=>(e.currentTarget.style.background="rgba(0,229,192,0.03)")}
                    onMouseLeave={e=>(e.currentTarget.style.background="transparent")}>
                    <td style={{padding:"10px 14px"}}>
                      <p style={{fontWeight:500,fontSize:13,color:call.contactName==="Unknown"?"#7a9e9a":"#f0faf8"}}>{call.contactName}</p>
                      <p style={{fontSize:11,color:"#7a9e9a"}}>{call.callerNumber}</p>
                    </td>
                    <td style={{padding:"10px 14px",fontSize:12,color:"#a0c0bc"}}>{call.intent}</td>
                    <td style={{padding:"10px 14px",fontSize:12,color:"#f0faf8"}}>{fmt(call.durationSeconds)}</td>
                    <td style={{padding:"10px 14px"}}><Badge status={call.status} /></td>
                    <td style={{padding:"10px 14px",fontSize:11,color:"#7a9e9a",whiteSpace:"nowrap"}}>{timeAgo(call.startedAt)}</td>
                    <td style={{padding:"10px 14px",textAlign:"right",fontSize:12,color:"#7a9e9a"}}>{expanded===call.id?"▾":"›"}</td>
                  </tr>
                  {expanded===call.id&&(
                    <tr key={`${call.id}-exp`}>
                      <td colSpan={6} style={{padding:0,background:"rgba(0,229,192,0.02)"}}>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,padding:"12px 16px"}}>
                          <div>
                            <p style={{fontSize:11,color:"#7a9e9a",textTransform:"uppercase",letterSpacing:".04em",marginBottom:6}}>AI Summary</p>
                            <p style={{fontSize:12,color:"#a0c0bc",borderLeft:"2px solid rgba(0,229,192,0.25)",paddingLeft:8,lineHeight:1.6}}>{call.aiSummary||"No summary."}</p>
                          </div>
                          <div>
                            <p style={{fontSize:11,color:"#7a9e9a",textTransform:"uppercase",letterSpacing:".04em",marginBottom:6}}>Transcript</p>
                            <p style={{fontSize:12,color:"#7a9e9a",lineHeight:1.6}}>{call.transcript||"No transcript available."}</p>
                          </div>
                          <div>
                            <p style={{fontSize:11,color:"#7a9e9a",textTransform:"uppercase",letterSpacing:".04em",marginBottom:6}}>Actions</p>
                            <div style={{display:"flex",flexDirection:"column",gap:6}}>
                              {["View contact →","Book appointment →","Send follow-up SMS →"].map(a=>(
                                <button key={a} style={{padding:"5px 10px",fontSize:11,borderRadius:8,border:"1px solid rgba(0,229,192,0.15)",background:"transparent",color:"#7a9e9a",cursor:"pointer",textAlign:"left",fontFamily:"'DM Sans',sans-serif"}}>{a}</button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{padding:"10px 16px",borderTop:"1px solid rgba(0,229,192,0.06)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <span style={{fontSize:12,color:"#7a9e9a"}}>Showing {filtered.length} of {calls.length} calls</span>
        </div>
      </Card>
    </DashboardShell>
  );
}
