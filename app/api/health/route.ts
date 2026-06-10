import { NextResponse } from "next/server";

// GET /api/health
export async function GET() {
  return NextResponse.json({
    status:  "ok",
    service: "callai-nextjs",
    time:    new Date().toISOString(),
  });
}
