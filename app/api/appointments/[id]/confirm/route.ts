import { NextRequest } from "next/server";
import { withAuth, ok, fail } from "../../../../../lib/api";
import { prisma } from "../../../../../lib/prisma";

async function setStatus(userId: string, id: string, status: "CONFIRMED" | "CANCELLED") {
  const appt = await prisma.appointment.findFirst({
    where:   { id, contact: { userId } },
    include: { contact: true },
  });
  if (!appt) return fail("Appointment not found", 404);

  await prisma.appointment.update({ where: { id }, data: { status } });

  return ok({ id, status: status.toLowerCase() });
}

// POST /api/appointments/[id]/confirm
export const POST = withAuth(async (req: NextRequest, userId: string, params: { id: string }) => {
  return setStatus(userId, params.id, "CONFIRMED");
});
