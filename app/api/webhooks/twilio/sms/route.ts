import { NextRequest, NextResponse } from "next/server";
import { buildSmsTwiML, generateSmsReply } from "../../../../../lib/twilio";
import { prisma } from "../../../../../lib/prisma";

// POST /api/webhooks/twilio/sms
export async function POST(req: NextRequest) {
  const formData    = await req.formData();
  const from        = formData.get("From")?.toString() ?? "";
  const body        = formData.get("Body")?.toString() ?? "";

  // Find tenant by phone number
  const reply = generateSmsReply(body, "CallAI");
  const twiml = buildSmsTwiML(reply);

  return new NextResponse(twiml, {
    headers: { "Content-Type": "application/xml" },
  });
}
