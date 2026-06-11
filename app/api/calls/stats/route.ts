import { NextRequest } from "next/server";
import { withAuth, ok } from "../../../../lib/api";
import { prisma } from "../../../../lib/prisma";

// GET /api/calls/stats
export const GET = withAuth(async (_req: NextRequest, userId: string) => {
  const total = await prisma.callLog.count({ where: { contact: { userId } } });
  const answered = await prisma.callLog.count({ where: { contact: { userId }, status: "ANSWERED" } });
  const missed   = await prisma.callLog.count({ where: { contact: { userId }, status: "MISSED"   } });
  const appts    = await prisma.callLog.count({ where: { contact: { userId }, intent: "APPOINTMENT" } });
  const avg      = await prisma.callLog.aggregate({
    where: { contact: { userId }, status: "ANSWERED" },
    _avg:  { durationSeconds: true },
  });

  return ok({
    totalCalls:         total,
    answered,
    missed,
    appointmentsBooked: appts,
    avgDurationSeconds: Math.round(avg._avg.durationSeconds ?? 0),
    answerRate:         total ? Math.round((answered / total) * 100 * 10) / 10 : 0,
  });
});
