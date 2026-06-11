import { NextRequest } from "next/server";
import { withAuth, ok } from "../../../lib/api";
import { prisma } from "../../../lib/prisma";

// GET /api/dashboard — aggregated stats + calls + appointments
export const GET = withAuth(async (req: NextRequest, userId: string) => {
  const now   = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const [calls, appointments, totalCalls] = await Promise.all([
    prisma.callLog.findMany({
      where:   { contact: { userId } },
      include: { contact: true },
      orderBy: { startedAt: "desc" },
      take:    20,
    }),
    prisma.appointment.findMany({
      where: {
        contact:     { userId },
        scheduledAt: { gte: now },
        status:      { in: ["PENDING", "CONFIRMED"] },
      },
      include: { contact: true },
      orderBy: { scheduledAt: "asc" },
      take:    10,
    }),
    prisma.callLog.count({ where: { contact: { userId } } }),
  ]);

  const answered      = calls.filter(c => c.status === "ANSWERED").length;
  const missed        = calls.filter(c => c.status === "MISSED").length;
  const apptBooked    = calls.filter(c => c.intent === "APPOINTMENT").length;
  const totalAnswered = await prisma.callLog.count({ where: { contact: { userId }, status: "ANSWERED" } });
  const avgDur        = await prisma.callLog.aggregate({
    where: { contact: { userId }, status: "ANSWERED" },
    _avg:  { durationSeconds: true },
  });

  const todayCalls = await prisma.callLog.count({
    where: { contact: { userId }, startedAt: { gte: today } },
  });

  return ok({
    stats: {
      totalCalls,
      answered:          totalAnswered,
      missed:            totalCalls - totalAnswered,
      appointmentsBooked: apptBooked,
      avgDurationSeconds: Math.round(avgDur._avg.durationSeconds ?? 0),
      answerRate:        totalCalls ? Math.round((totalAnswered / totalCalls) * 100 * 10) / 10 : 0,
    },
    today: { callsToday: todayCalls },
    calls: calls.map(formatCall),
    appointments: appointments.map(formatAppt),
  });
});

function formatCall(c: any) {
  return {
    id:              c.id,
    callerNumber:    c.callerNumber,
    contactName:     c.contact?.name ?? "Unknown",
    durationSeconds: c.durationSeconds,
    status:          c.status.toLowerCase(),
    intent:          c.intent.toLowerCase(),
    aiSummary:       c.aiSummary ?? "",
    startedAt:       c.startedAt,
  };
}

function formatAppt(a: any) {
  return {
    id:           a.id,
    contactName:  a.contact?.name ?? "Unknown",
    contactPhone: a.contact?.phoneNumber,
    service:      a.service,
    scheduledAt:  a.scheduledAt,
    status:       a.status.toLowerCase(),
  };
}
