import { NextRequest, NextResponse } from "next/server";
import { buildVoiceTwiML } from "../../../../../lib/twilio";

// POST /api/webhooks/twilio/voice
// Twilio calls this on every inbound call → returns TwiML to open WebSocket stream
export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const caller   = formData.get("From")?.toString()    ?? "unknown";
  const callSid  = formData.get("CallSid")?.toString() ?? "";

  console.log(`[Twilio] Inbound call from ${caller} · SID ${callSid}`);

  const twiml = buildVoiceTwiML(caller, callSid);
  return new NextResponse(twiml, {
    headers: { "Content-Type": "application/xml" },
  });
}
