import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { ok, fail } from "../../../../lib/api";

// GET /api/tenant/theme?domain=x OR ?subdomain=x OR ?slug=x
// Public — no auth. Used by TenantThemeProvider on the frontend.
export async function GET(req: NextRequest) {
  const url       = new URL(req.url);
  const domain    = url.searchParams.get("domain");
  const subdomain = url.searchParams.get("subdomain");
  const slug      = url.searchParams.get("slug");

  let tenant = null;

  if (domain)    tenant = await prisma.tenant.findUnique({ where: { customDomain: domain } });
  else if (subdomain) tenant = await prisma.tenant.findUnique({ where: { subdomain } });
  else if (slug) tenant = await prisma.tenant.findUnique({ where: { slug } });
  else {
    // Default: first tenant (platform itself)
    tenant = await prisma.tenant.findFirst({ orderBy: { createdAt: "asc" } });
  }

  if (!tenant) return fail("Tenant not found", 404);

  const fonts = [tenant.fontHeading, tenant.fontBody].join("+").replace(/ /g, "+");

  return ok({
    brandName:     tenant.brandName,
    tagline:       tenant.tagline,
    logoUrl:       tenant.logoUrl,
    faviconUrl:    tenant.faviconUrl,
    colorPrimary:  tenant.colorPrimary,
    colorAccent:   tenant.colorAccent,
    colorBg:       tenant.colorBg,
    colorSurface:  tenant.colorSurface,
    colorText:     tenant.colorText,
    colorMuted:    tenant.colorMuted,
    fontHeading:   tenant.fontHeading,
    fontBody:      tenant.fontBody,
    privacyPolicyUrl: tenant.privacyPolicyUrl,
    termsUrl:         tenant.termsUrl,
    cssVariables: {
      "--teal":         tenant.colorPrimary,
      "--amber":        tenant.colorAccent,
      "--bg-primary":   tenant.colorBg,
      "--bg-secondary": tenant.colorSurface,
      "--text-primary": tenant.colorText,
      "--text-muted":   tenant.colorMuted,
    },
    googleFontsUrl: `https://fonts.googleapis.com/css2?family=${fonts}:wght@400;500;700;800&display=swap`,
  });
}
