import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";

// POST /api/webhooks/twilio/status
// Twilio fires this when a call's status changes (completed, no-answer, busy, failed)
export async function POST(req: NextRequest) {
  const formData   = await req.formData();
  const callSid    = formData.get("CallSid")?.toString()    ?? "";
  const callStatus = formData.get("CallStatus")?.toString() ?? "";
  const from       = formData.get("From")?.toString()       ?? "";
  const duration   = parseInt(formData.get("CallDuration")?.toString() ?? "0");

  const statusMap: Record<string, string> = {
    completed:  "ANSWERED",
    "no-answer": "MISSED",
    busy:        "MISSED",
    failed:      "MISSED",
  };
  const dbStatus = statusMap[callStatus];
  if (!dbStatus) return new NextResponse(null, { status: 204 });

  // Find most recent call log for this caller and update it
  const call = await prisma.callLog.findFirst({
    where:   { callerNumber: from },
    orderBy: { startedAt: "desc" },
  });

  if (call) {
    await prisma.callLog.update({
      where: { id: call.id },
      data:  { status: dbStatus as any, durationSeconds: duration },
    });
  } else if (dbStatus === "MISSED") {
    // Pure missed call — FastAPI stream never opened, create a log entry
    // Find any user to assign it to (in production, match by Twilio number)
    const anyUser = await prisma.user.findFirst();
    if (anyUser) {
      const contact = await prisma.contact.upsert({
        where:  { userId_phoneNumber: { userId: anyUser.id, phoneNumber: from } },
        create: { userId: anyUser.id, phoneNumber: from },
        update: {},
      });
      await prisma.callLog.create({
        data: {
          contactId:   contact.id,
          callerNumber: from,
          status:       "MISSED",
          durationSeconds: 0,
        },
      });
    }
  }

  return new NextResponse(null, { status: 204 });
}
