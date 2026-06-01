import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { convertUploadedTemplate } from "@/lib/aiTemplateConverter";
import { TemplateCategory, templates } from "@/lib/templates";

const categoryMap: Record<TemplateCategory, "DEVELOPER" | "DESIGNER" | "FREELANCER" | "STUDENT" | "PHOTOGRAPHER" | "OTHER"> = {
  Developer: "DEVELOPER",
  Designer: "DESIGNER",
  Freelancer: "FREELANCER",
  Student: "STUDENT",
  Photographer: "PHOTOGRAPHER",
  Other: "OTHER"
};

const categoryLabel = Object.fromEntries(Object.entries(categoryMap).map(([label, value]) => [value, label])) as Record<string, TemplateCategory>;

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const category = params.get("category");
  const uploaded = await prisma.template.findMany({
    where: { status: "APPROVED" },
    include: {
      creator: { select: { username: true, displayName: true, name: true } },
      _count: { select: { reviews: true } }
    },
    orderBy: { createdAt: "desc" }
  });

  const uploadedTemplates = uploaded
    .filter((template) => !templates.some((item) => item.slug === template.slug))
    .map((template) => ({
      slug: template.slug,
      name: template.name,
      creator: template.creator.username ?? "creator",
      creatorName: template.creator.displayName ?? template.creator.name ?? "Creator",
      category: categoryLabel[template.category] ?? "Other",
      colorScheme: normalizeColorScheme(template.colorScheme),
      description: template.description,
      longDescription: template.description,
      rating: template.rating.toFixed(1),
      reviews: template._count.reviews,
      uses: template.usageCount,
      free: template.isFree,
      price: template.price,
      popular: false,
      verified: true,
      colors: colorPalette(template.colorScheme),
      previewImage: template.previewImage,
      previewImages: template.previewImages,
      source: "uploaded" as const,
      tags: template.tags,
      features: [
        { name: "Creator uploaded", description: "Submitted through the Portify creator upload flow." },
        { name: "Responsive layout", description: "Ready to preview and use in the builder." },
        { name: "Portfolio-ready", description: "Designed for personal portfolio pages." },
        { name: "Community template", description: "Made by a Portify creator." }
      ],
      sections: [
        { name: "Hero", description: "Name, role, intro, and call to action." },
        { name: "Projects", description: "Featured work and case studies." },
        { name: "Skills", description: "Skill and technology highlights." },
        { name: "Contact", description: "Email, WhatsApp, and social links." }
      ],
      changelog: [{ version: "1.0", date: template.createdAt.toLocaleDateString(), text: "Creator upload published." }]
    }));

  const data = [...uploadedTemplates, ...templates];
  const filtered = category && category !== "All" ? data.filter((template) => template.category === category) : data;
  return NextResponse.json({ templates: filtered, total: filtered.length });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body?.name || !body?.description || !body?.htmlFile || !(body?.thumbnailContent || body?.thumbnailFile)) {
    return NextResponse.json({ error: "Missing required template fields" }, { status: 400 });
  }

  const category = (body.category || "Other") as TemplateCategory;
  const slug = await uniqueTemplateSlug(slugify(String(body.name)));
  const converted = await convertUploadedTemplate({
    name: String(body.name),
    description: String(body.description),
    html: String(body.htmlContent || body.htmlFile),
    css: body.cssContent ? String(body.cssContent) : null,
    js: body.jsContent ? String(body.jsContent) : null
  });
  const template = await prisma.template.create({
    data: {
      creatorId: session.user.id,
      name: String(body.name),
      slug,
      description: String(body.description),
      previewImage: String(body.thumbnailContent || body.thumbnailFile),
      previewImages: Array.isArray(body.screenshots) ? body.screenshots.map(String).filter(Boolean) : [],
      htmlFile: converted.html,
      cssFile: null,
      jsFile: null,
      category: categoryMap[category] ?? "OTHER",
      colorScheme: String(body.colorScheme ?? "Light"),
      tags: Array.from(new Set([...(Array.isArray(body.tags) ? body.tags.map(String) : []), converted.usedAI ? "AI converted" : "Auto converted"])),
      isFree: !body.paid,
      price: Number(body.price || 0),
      status: "APPROVED"
    }
  });

  return NextResponse.json({ template }, { status: 201 });
}

function normalizeColorScheme(value: string) {
  if (value === "Dark" || value === "Colorful") return value;
  return "Light";
}

function colorPalette(value: string) {
  if (value === "Dark") return ["#18181b", "#ef4444", "#f4f4f5"];
  if (value === "Colorful") return ["#1f2937", "#ec4899", "#fdf2f8"];
  return ["#111827", "#6366f1", "#e0f2fe"];
}

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "template";
}

async function uniqueTemplateSlug(base: string) {
  let slug = base;
  let index = 2;
  while (templates.some((template) => template.slug === slug) || await prisma.template.findUnique({ where: { slug }, select: { id: true } })) {
    slug = `${base}-${index}`;
    index += 1;
  }
  return slug;
}
