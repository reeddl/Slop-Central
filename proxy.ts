import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { authConfigured, isAdminEmail } from "@/lib/admin";

// Everything is public except the kitchen, where bowls are added and edited.
// The kitchen's pages and actions check again on the server; this just sends
// signed-out visitors to the sign-in page instead of an error.
const guarded = auth((request) => {
  if (!isAdminEmail(request.auth?.user?.email)) {
    return NextResponse.redirect(new URL("/login", request.nextUrl.origin));
  }
  return NextResponse.next();
});

export function proxy(...args: Parameters<typeof guarded>) {
  const [request] = args;
  // Before sign-in is set up there's no secret to read a session with.
  if (!authConfigured()) {
    return NextResponse.redirect(new URL("/login", request.nextUrl.origin));
  }
  return guarded(...args);
}

export const config = {
  matcher: ["/kitchen/:path*"],
};
