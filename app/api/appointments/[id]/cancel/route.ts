import { NextRequest } from "next/server";
import { withAuth, ok, fail } from "../../../../../lib/api";
import { prisma } from "../../../../../lib/prisma";

// POST /api/appointments/[id]/cancel
export const POST = withAuth(async (req: NextRequest, userId: string, params: { id: string }) => {
  const appt = await prisma.appointment.findFirst({
    where: { id: params.id, contact: { userId } },
  });
  if (!appt) return fail("Appointment not found", 404);
  await prisma.appointment.update({ where: { id: params.id }, data: { status: "CANCELLED" } });
  return ok({ id: params.id, status: "cancelled" });
});
