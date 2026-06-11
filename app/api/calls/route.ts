import { NextRequest } from "next/server";
import { withAuth, ok, getPagination } from "../../../lib/api";
import { prisma } from "../../../lib/prisma";

// GET /api/calls — paginated call log
export const GET = withAuth(async (req: NextRequest, userId: string) => {
  const { skip, limit } = getPagination(req);
  const url    = new URL(req.url);
  const status = url.searchParams.get("status");
  const intent = url.searchParams.get("intent");
  const search = url.searchParams.get("search");

  const where: any = { contact: { userId } };
  if (status) where.status = status.toUpperCase();
  if (intent) where.intent = intent.toUpperCase();
  if (search) {
    where.OR = [
      { callerNumber: { contains: search } },
      { contact:      { name: { contains: search, mode: "insensitive" } } },
    ];
  }

  const [calls, total] = await Promise.all([
    prisma.callLog.findMany({
      where,
      include: { contact: true },
      orderBy: { startedAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.callLog.count({ where }),
  ]);

  return ok({
    results: calls.map(c => ({
      id:              c.id,
      callerNumber:    c.callerNumber,
      contactName:     c.contact?.name ?? "Unknown",
      durationSeconds: c.durationSeconds,
      status:          c.status.toLowerCase(),
      intent:          c.intent.toLowerCase(),
      aiSummary:       c.aiSummary ?? "",
      transcript:      c.transcript ?? "",
      startedAt:       c.startedAt,
    })),
    total,
    skip,
    limit,
  });
});
