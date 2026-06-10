import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID!,
  process.env.TWILIO_AUTH_TOKEN!
);

// ─── TwiML builders ───────────────────────────────────────────────────────────

export function buildVoiceTwiML(caller: string, callSid: string): string {
  const wsUrl = process.env.WS_BASE_URL ?? "wss://your-domain.vercel.app";
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna">Please hold while our AI assistant connects.</Say>
  <Connect>
    <Stream url="${wsUrl}/api/stream">
      <Parameter name="From" value="${caller}"/>
      <Parameter name="CallSid" value="${callSid}"/>
    </Stream>
  </Connect>
</Response>`;
}

export function buildSmsTwiML(reply: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response><Message>${reply}</Message></Response>`;
}

export function buildSayTwiML(text: string, wsUrl: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna">${text}</Say>
  <Connect><Stream url="${wsUrl}/api/stream"/></Connect>
</Response>`;
}

export function buildTransferTwiML(toNumber: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna">Connecting you to a specialist now. Please hold.</Say>
  <Dial>${toNumber}</Dial>
</Response>`;
}

// ─── Mid-call actions ─────────────────────────────────────────────────────────

export async function sayToCall(callSid: string, text: string) {
  const wsUrl = process.env.WS_BASE_URL ?? "wss://your-domain.vercel.app";
  await client.calls(callSid).update({ twiml: buildSayTwiML(text, wsUrl) });
}

export async function transferCall(callSid: string, toNumber: string) {
  await client.calls(callSid).update({ twiml: buildTransferTwiML(toNumber) });
}

// ─── SMS ──────────────────────────────────────────────────────────────────────

export async function sendSms(to: string, body: string) {
  return client.messages.create({
    body,
    from: process.env.TWILIO_PHONE_NUMBER!,
    to,
  });
}

// ─── Signature validation ─────────────────────────────────────────────────────

export function validateTwilioSignature(
  url: string,
  params: Record<string, string>,
  signature: string
): boolean {
  if (process.env.TWILIO_SKIP_VALIDATION === "true") return true;
  const validator = new twilio.validateRequest(
    process.env.TWILIO_AUTH_TOKEN!
  );
  // @ts-ignore
  return twilio.validateRequest(process.env.TWILIO_AUTH_TOKEN!, signature, url, params);
}

// ─── SMS reply logic ──────────────────────────────────────────────────────────

export function generateSmsReply(body: string, brandName = "CallAI"): string {
  const b = body.toLowerCase();
  if (/confirm|yes|ok/.test(b))     return `✓ Your appointment is confirmed! — ${brandName}`;
  if (/cancel|no|stop/.test(b))     return `Cancelled. Reply BOOK to reschedule. — ${brandName}`;
  if (/reschedule|change/.test(b))  return `To reschedule, call us and our AI will assist. — ${brandName}`;
  if (/book|schedule/.test(b))      return `Call us and our AI receptionist will book instantly! — ${brandName}`;
  return `Thanks for your message! We'll follow up shortly. — ${brandName}`;
}
