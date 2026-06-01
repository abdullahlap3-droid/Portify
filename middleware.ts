import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export default auth((request) => {
  const { pathname } = request.nextUrl;

  if (!request.auth?.user) {
    const signInUrl = new URL("/auth/login", request.url);
    signInUrl.searchParams.set("returnUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  if (pathname.startsWith("/creator")) {
    const role = request.auth.user.role;
    if (role !== "CREATOR" && role !== "ADMIN") {
      const creatorUrl = new URL("/become-creator", request.url);
      creatorUrl.searchParams.set("returnUrl", pathname);
      return NextResponse.redirect(creatorUrl);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/create", "/generating", "/dashboard/:path*", "/settings/:path*", "/creator/:path*"]
};
