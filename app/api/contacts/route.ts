import { NextRequest } from "next/server";
import { withAuth, ok, fail, getPagination } from "../../../lib/api";
import { prisma } from "../../../lib/prisma";

// GET /api/contacts
export const GET = withAuth(async (req: NextRequest, userId: string) => {
  const { skip, limit } = getPagination(req);
  const search = new URL(req.url).searchParams.get("search");

  const where: any = { userId };
  if (search) {
    where.OR = [
      { name:        { contains: search, mode: "insensitive" } },
      { phoneNumber: { contains: search } },
      { email:       { contains: search, mode: "insensitive" } },
    ];
  }

  const [contacts, total] = await Promise.all([
    prisma.contact.findMany({
      where,
      include: { _count: { select: { calls: true, appointments: true } } },
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.contact.count({ where }),
  ]);

  return ok({
    results: contacts.map(c => ({
      id:          c.id,
      phoneNumber: c.phoneNumber,
      name:        c.name ?? "Unknown",
      email:       c.email ?? "",
      notes:       c.notes ?? "",
      totalCalls:  c._count.calls,
      totalAppts:  c._count.appointments,
      createdAt:   c.createdAt,
    })),
    total,
  });
});

// POST /api/contacts
export const POST = withAuth(async (req: NextRequest, userId: string) => {
  const body = await req.json();
  const { phoneNumber, name, email, notes } = body;

  if (!phoneNumber) return fail("phoneNumber is required");

  const contact = await prisma.contact.upsert({
    where:  { userId_phoneNumber: { userId, phoneNumber } },
    create: { userId, phoneNumber, name, email, notes },
    update: { name, email, notes },
  });

  return ok(contact, 201);
});
