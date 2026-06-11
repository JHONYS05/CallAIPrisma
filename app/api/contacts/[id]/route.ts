import { NextRequest } from "next/server";
import { withAuth, ok, fail } from "../../../../lib/api";
import { prisma } from "../../../../lib/prisma";

// GET /api/contacts/[id]
export const GET = withAuth(async (req: NextRequest, userId: string, params: { id: string }) => {
  const contact = await prisma.contact.findFirst({
    where:   { id: params.id, userId },
    include: {
      calls: { orderBy: { startedAt: "desc" }, take: 10 },
      appointments: { orderBy: { scheduledAt: "desc" }, take: 5 },
    },
  });
  if (!contact) return fail("Contact not found", 404);
  return ok(contact);
});

// PUT /api/contacts/[id]
export const PUT = withAuth(async (req: NextRequest, userId: string, params: { id: string }) => {
  const { name, email, notes } = await req.json();
  const contact = await prisma.contact.updateMany({
    where: { id: params.id, userId },
    data:  { name, email, notes },
  });
  if (!contact.count) return fail("Contact not found", 404);
  return ok({ id: params.id, name, email, notes });
});

// DELETE /api/contacts/[id]
export const DELETE = withAuth(async (req: NextRequest, userId: string, params: { id: string }) => {
  await prisma.contact.deleteMany({ where: { id: params.id, userId } });
  return ok({ deleted: true });
});
