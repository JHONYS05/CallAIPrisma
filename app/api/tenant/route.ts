import { NextRequest } from "next/server";
import { withAuth, ok, fail } from "../../../lib/api";
import { prisma } from "../../../lib/prisma";

// GET /api/tenant — owner gets their branding config
export const GET = withAuth(async (_req: NextRequest, userId: string) => {
  const tenant = await prisma.tenant.findUnique({ where: { userId } });
  if (!tenant) return fail("Tenant not found", 404);
  return ok(tenant);
});

// PUT /api/tenant — update branding
export const PUT = withAuth(async (req: NextRequest, userId: string) => {
  const data = await req.json();

  // Whitelist updatable fields
  const allowed = [
    "brandName","tagline","logoUrl","faviconUrl","customDomain","subdomain",
    "colorPrimary","colorAccent","colorBg","colorSurface","colorText","colorMuted",
    "fontHeading","fontBody","emailFromName","emailFromAddr",
    "emailSubjectConfirmation","emailSubjectReminder","emailSubjectMissedCall",
    "featureSmsEnabled","featureVoicemailEnabled","featureCrmSyncEnabled","featureAiSummaryEnabled",
    "privacyPolicyUrl","termsUrl",
  ];
  const update: Record<string, any> = {};
  for (const key of allowed) {
    if (key in data) update[key] = data[key];
  }

  const tenant = await prisma.tenant.update({ where: { userId }, data: update });
  return ok(tenant);
});
