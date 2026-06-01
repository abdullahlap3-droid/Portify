import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const summary = [
    body?.creatorType ? `Creator type: ${body.creatorType}` : "",
    body?.experience ? `Experience: ${body.experience}` : "",
    body?.portfolioUrl ? `Portfolio: ${body.portfolioUrl}` : "",
    body?.background ? `Background: ${body.background}` : ""
  ].filter(Boolean).join("\n");

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      role: "CREATOR",
      displayName: body?.displayName ? String(body.displayName) : undefined,
      bio: summary || undefined
    }
  });

  return NextResponse.json({ ok: true });
}
