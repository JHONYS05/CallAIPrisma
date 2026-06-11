//import { auth } from "../lib/auth";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/auth";

// ─── Response helpers ─────────────────────────────────────────────────────────

export const ok   = (data: unknown, status = 200) => NextResponse.json(data, { status });
export const fail = (msg: string,  status = 400) => NextResponse.json({ detail: msg }, { status });

// ─── Auth guard ───────────────────────────────────────────────────────────────

/**
 * Wraps a route handler and injects the authenticated userId.
 * Returns 401 if not signed in.
 */
export function withAuth(
  handler: (req: NextRequest, userId: string, params?: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context?: { params?: any }) => {
    //const session = await auth();
    const session = await getServerSession(authOptions);
    if (!session?.user) return fail("Unauthorized", 401);
    const userId = (session.user as any).id as string;
    return handler(req, userId, context?.params);
  };
}

// ─── Internal key guard ───────────────────────────────────────────────────────

/**
 * Verifies X-Internal-Key header for server-to-server calls.
 */
export function verifyInternalKey(req: NextRequest): boolean {
  return req.headers.get("X-Internal-Key") === process.env.INTERNAL_API_KEY;
}

export function withInternalKey(
  handler: (req: NextRequest) => Promise<NextResponse>
) {
  return async (req: NextRequest) => {
    if (!verifyInternalKey(req)) return fail("Forbidden", 403);
    return handler(req);
  };
}

// ─── Pagination helper ────────────────────────────────────────────────────────

export function getPagination(req: NextRequest) {
  const url    = new URL(req.url);
  const page   = Math.max(1, parseInt(url.searchParams.get("page")   || "1"));
  const limit  = Math.min(100, parseInt(url.searchParams.get("limit") || "20"));
  const skip   = (page - 1) * limit;
  return { page, limit, skip };
}

// ─── Get or create contact ────────────────────────────────────────────────────

export async function getOrCreateContact(userId: string, phoneNumber: string) {
  return prisma.contact.upsert({
    where:  { userId_phoneNumber: { userId, phoneNumber } },
    create: { userId, phoneNumber },
    update: {},
  });
}
