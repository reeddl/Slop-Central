import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { authConfigured } from "@/lib/admin";

// Everything is public to read. The kitchen and recommending a bowl need an
// account, so signed-out visitors are sent to the profile page to sign in.
// The pages and actions check roles again on the server.
const guarded = auth((request) => {
  if (!request.auth?.user) {
    return NextResponse.redirect(new URL("/profile", request.nextUrl.origin));
  }
  return NextResponse.next();
});

export function proxy(...args: Parameters<typeof guarded>) {
  const [request] = args;
  if (!authConfigured()) {
    return NextResponse.redirect(new URL("/profile", request.nextUrl.origin));
  }
  return guarded(...args);
}

export const config = {
  matcher: ["/kitchen/:path*", "/recommend/:path+"],
};
