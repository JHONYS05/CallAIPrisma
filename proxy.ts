import { auth } from "./lib/auth";
import { NextResponse } from "next/server";

export async function proxy(req: Request) {
  const url = new URL(req.url);
  const pathname = url.pathname;

  const session = await auth();

  const isSignedIn = !!session?.user;

  // protect dashboard
  if (pathname.startsWith("/dashboard") && !isSignedIn) {
    const redirectUrl = new URL("/auth/login", req.url);
    redirectUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(redirectUrl);
  }

  // redirect logged-in users away from login
  if (pathname === "/auth/login" && isSignedIn) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}