export { auth as middleware } from "@/lib/auth";

export const config = {
  matcher: ["/create", "/generating", "/dashboard/:path*", "/settings/:path*", "/creator/:path*"]
};
