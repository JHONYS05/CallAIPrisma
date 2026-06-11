import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function proxy(req: Request) {
  const url = new URL(req.url);
  const pathname = url.pathname;

  const token = await getToken({
    req: req as any,
    secret: process.env.NEXTAUTH_SECRET,
  });

  const isSignedIn = !!token;

  if (pathname.startsWith("/dashboard") && !isSignedIn) {
    const redirectUrl = new URL("/auth/login", req.url);
    redirectUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  if (pathname === "/auth/login" && isSignedIn) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}