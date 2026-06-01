import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const taken = new Set(["admin", "portify", "test", "ali-hassan"]);

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!/^[a-z0-9-]{3,40}$/.test(slug)) {
    return NextResponse.json({ available: false, reason: "invalid_format", suggestions: [] }, { status: 400 });
  }
  const existing = await prisma.portfolio.findUnique({ where: { slug }, select: { id: true } });
  const available = !taken.has(slug) && !existing;
  return NextResponse.json({
    available,
    suggestions: available ? [] : [`${slug}-dev`, `${slug}-2`, `${slug.split("-")[0]}-portfolio`]
  });
}
