import { NextRequest } from "next/server";
import { withInternalKey, ok, fail } from "../../../../lib/api";
import { prisma } from "../../../../lib/prisma";
import { generateCallSummary } from "../../../../lib/openai";
import { sendSms } from "../../../../lib/twilio";

// POST /api/internal/calls/log
// Called by the WebSocket streaming server after a call ends
export const POST = withInternalKey(async (req: NextRequest) => {
  const { callerNumber, transcript, intent, userId } = await req.json();

  if (!callerNumber) return fail("callerNumber required");

  // Find a user to own this contact
  const user = userId
    ? await prisma.user.findUnique({ where: { id: userId } })
    : await prisma.user.findFirst();

  if (!user) return fail("No user found", 400);

  // Upsert contact
  const contact = await prisma.contact.upsert({
    where:  { userId_phoneNumber: { userId: user.id, phoneNumber: callerNumber } },
    create: { userId: user.id, phoneNumber: callerNumber },
    update: {},
  });

  // Create call log
  const call = await prisma.callLog.create({
    data: {
      contactId:    contact.id,
      callerNumber,
      transcript:   transcript ?? "",
      intent:       (intent?.toUpperCase() ?? "GENERAL") as any,
      status:       "ANSWERED",
    },
  });

  // Generate AI summary async (fire and forget)
  if (transcript && process.env.OPENAI_API_KEY) {
    generateCallSummary(transcript)
      .then(({ summary, followUpRequired, callerName }) => {
        prisma.callLog.update({
          where: { id: call.id },
          data:  { aiSummary: summary },
        }).catch(() => {});

        // Backfill caller name if unknown
        if (callerName && !contact.name) {
          prisma.contact.update({
            where: { id: contact.id },
            data:  { name: callerName },
          }).catch(() => {});
        }
      })
      .catch(() => {});
  }

  // Send missed-call SMS if status becomes missed later (handled by status webhook)
  // But if intent is appointment, create a pending appointment
  if (intent?.toLowerCase() === "appointment") {
    await prisma.appointment.create({
      data: {
        contactId:   contact.id,
        callLogId:   call.id,
        service:     "General Appointment",
        scheduledAt: new Date(Date.now() + 86400000), // placeholder: tomorrow
        status:      "PENDING",
        notes:       transcript ?? "",
      },
    }).catch(() => {});
  }

  return ok({ callId: call.id, contactId: contact.id }, 201);
});
