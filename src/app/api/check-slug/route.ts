import { NextResponse } from "next/server";

const taken = new Set(["admin", "portify", "test", "ali-hassan"]);

export function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!/^[a-z0-9-]{3,40}$/.test(slug)) {
    return NextResponse.json({ available: false, reason: "invalid_format", suggestions: [] }, { status: 400 });
  }
  const available = !taken.has(slug);
  return NextResponse.json({
    available,
    suggestions: available ? [] : [`${slug}-dev`, `${slug}-2`, `${slug.split("-")[0]}-portfolio`]
  });
}
