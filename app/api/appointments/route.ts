import { NextRequest } from "next/server";
import { withAuth, ok, fail, getPagination } from "../../../lib/api";
import { prisma } from "../../../lib/prisma";
import { sendSms } from "../../../lib/twilio";

// GET /api/appointments
export const GET = withAuth(async (req: NextRequest, userId: string) => {
  const { skip, limit } = getPagination(req);
  const url    = new URL(req.url);
  const status = url.searchParams.get("status");
  const upcoming = url.searchParams.get("upcoming") === "true";

  const where: any = { contact: { userId } };
  if (status)   where.status = status.toUpperCase();
  if (upcoming) where.scheduledAt = { gte: new Date() };

  const [appointments, total] = await Promise.all([
    prisma.appointment.findMany({
      where,
      include: { contact: true },
      orderBy: { scheduledAt: "asc" },
      skip,
      take: limit,
    }),
    prisma.appointment.count({ where }),
  ]);

  return ok({
    results: appointments.map(a => ({
      id:           a.id,
      contactName:  a.contact.name ?? "Unknown",
      contactPhone: a.contact.phoneNumber,
      service:      a.service,
      scheduledAt:  a.scheduledAt,
      status:       a.status.toLowerCase(),
      notes:        a.notes ?? "",
      confirmationSent: a.confirmationSent,
    })),
    total,
  });
});

// POST /api/appointments
export const POST = withAuth(async (req: NextRequest, userId: string) => {
  const { contactId, service, scheduledAt, notes } = await req.json();
  if (!contactId || !service || !scheduledAt) return fail("contactId, service, scheduledAt required");

  // Verify contact belongs to this user
  const contact = await prisma.contact.findFirst({ where: { id: contactId, userId } });
  if (!contact) return fail("Contact not found", 404);

  const appt = await prisma.appointment.create({
    data: { contactId, service, scheduledAt: new Date(scheduledAt), notes },
    include: { contact: true },
  });

  // Send confirmation SMS
  if (contact.phoneNumber && process.env.TWILIO_PHONE_NUMBER) {
    const dt = new Date(scheduledAt).toLocaleDateString("en-US", {
      weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
    });
    await sendSms(contact.phoneNumber, `✓ ${service} confirmed for ${dt}. Reply CANCEL to cancel.`)
      .catch(() => {});
    await prisma.appointment.update({ where: { id: appt.id }, data: { confirmationSent: true } });
  }

  return ok(appt, 201);
});
