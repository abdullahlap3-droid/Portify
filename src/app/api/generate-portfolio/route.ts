import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getTemplate } from "@/lib/templates";
import { generatePortfolioHtml } from "@/lib/templateEngine";
import { renderUploadedTemplate } from "@/lib/customTemplate";

export async function POST(request: Request) {
  try {
    const session = await auth();
    const body = await request.json().catch(() => null);
    const portfolioData = body?.portfolioData ?? body;
    if (!portfolioData?.name || !(portfolioData?.jobTitle || portfolioData?.role)) {
      return NextResponse.json({ error: "Missing required portfolio fields" }, { status: 400 });
    }

    const templateSlug = String(body?.templateId ?? portfolioData.templateId ?? portfolioData.template ?? "northstar");
    const uploadedTemplate = await prisma.template.findUnique({ where: { slug: templateSlug } });
    const html = uploadedTemplate && !getTemplate(templateSlug) && !looksLikeFilename(uploadedTemplate.htmlFile)
      ? renderUploadedTemplate(uploadedTemplate.htmlFile, portfolioData, uploadedTemplate.cssFile, uploadedTemplate.jsFile)
      : generatePortfolioHtml(portfolioData, templateSlug);
    let portfolioId = `local_${Date.now()}`;

    if (session?.user?.id) {
      const template = uploadedTemplate ?? await ensureTemplate(templateSlug);
      const baseSlug = cleanSlug(String(portfolioData.slug || portfolioData.name));
      const existing = await prisma.portfolio.findUnique({ where: { slug: baseSlug }, select: { id: true, userId: true } });

      if (existing?.userId === session.user.id) {
        const portfolio = await prisma.portfolio.update({
          where: { id: existing.id },
          data: {
            templateId: template.id,
            data: { ...portfolioData, slug: baseSlug, templateId: templateSlug, template: templateSlug },
            isPublished: true
          },
          select: { id: true, slug: true }
        });
        portfolioId = portfolio.id;
        portfolioData.slug = portfolio.slug;
      } else {
        const slug = await uniqueSlug(baseSlug);
        const portfolio = await prisma.portfolio.create({
          data: {
            userId: session.user.id,
            templateId: template.id,
            slug,
            data: { ...portfolioData, slug, templateId: templateSlug, template: templateSlug },
            isPublished: true
          },
          select: { id: true, slug: true }
        });
        portfolioId = portfolio.id;
        portfolioData.slug = portfolio.slug;
      }
    }

    return NextResponse.json({ html, portfolioId });
  } catch (error) {
    console.error("Portfolio generation failed", error);
    return NextResponse.json({ error: "Portfolio generation failed" }, { status: 500 });
  }
}

function looksLikeFilename(value: string) {
  return !value.includes("\n") && /\.(html?|css|js)$/i.test(value.trim());
}

async function ensureTemplate(slug: string) {
  const existing = await prisma.template.findUnique({ where: { slug } });
  if (existing) return existing;

  const local = getTemplate(slug) ?? getTemplate("northstar");
  const creator = await prisma.user.upsert({
    where: { email: "system@portify.local" },
    update: {},
    create: {
      email: "system@portify.local",
      username: "portify",
      displayName: "Portify",
      name: "Portify",
      role: "CREATOR"
    }
  });

  return prisma.template.create({
    data: {
      creatorId: creator.id,
      name: local?.name ?? "Northstar",
      slug: local?.slug ?? "northstar",
      description: local?.description ?? "Default portfolio template.",
      previewImage: "",
      previewImages: [],
      htmlFile: "generated",
      category: (local?.category ?? "Developer").toUpperCase() as "DEVELOPER",
      colorScheme: local?.colorScheme ?? "Light",
      tags: local?.tags ?? [],
      isFree: local?.free ?? true,
      price: local?.price ?? 0,
      status: "APPROVED",
      usageCount: 0,
      rating: Number(local?.rating ?? 0)
    }
  });
}

function cleanSlug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/^-+|-+$/g, "") || "portfolio";
}

async function uniqueSlug(base: string) {
  const fallback = cleanSlug(base);
  let slug = fallback;
  let index = 2;

  while (true) {
    const existing = await prisma.portfolio.findUnique({ where: { slug }, select: { id: true } });
    if (!existing) return slug;
    slug = `${fallback}-${index}`;
    index += 1;
  }
}
