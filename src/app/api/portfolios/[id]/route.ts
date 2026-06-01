import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getTemplate } from "@/lib/templates";
import { generatePortfolioHtml } from "@/lib/templateEngine";
import { renderUploadedTemplate } from "@/lib/customTemplate";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  const portfolio = await prisma.portfolio.findUnique({
    where: { id: params.id },
    include: { template: true }
  });

  if (!portfolio) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (portfolio.userId !== session?.user?.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const data = portfolio.data as Record<string, unknown>;
  const html = !getTemplate(portfolio.template.slug) && !looksLikeFilename(portfolio.template.htmlFile)
    ? renderUploadedTemplate(portfolio.template.htmlFile, data, portfolio.template.cssFile, portfolio.template.jsFile)
    : generatePortfolioHtml(data, portfolio.template.slug);
  const download = new URL(request.url).searchParams.get("download");

  if (download) {
    return new NextResponse(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Disposition": `attachment; filename="${portfolio.slug}-portfolio.html"`
      }
    });
  }

  return NextResponse.json({ id: portfolio.id, slug: portfolio.slug, html });
}

function looksLikeFilename(value: string) {
  return !value.includes("\n") && /\.(html?|css|js)$/i.test(value.trim());
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  const portfolio = await prisma.portfolio.findUnique({ where: { id: params.id }, select: { userId: true } });

  if (!portfolio) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (portfolio.userId !== session?.user?.id) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await prisma.portfolio.delete({ where: { id: params.id } });
  return NextResponse.json({ deleted: true });
}
