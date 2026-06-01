import { notFound } from "next/navigation";
import { getTemplate } from "@/lib/templates";
import { generatePortfolioHtml } from "@/lib/templateEngine";
import { prisma } from "@/lib/prisma";
import { renderUploadedTemplate } from "@/lib/customTemplate";

export default async function TemplateLivePreviewPage({ params }: { params: { slug: string } }) {
  const builtIn = getTemplate(params.slug);
  const uploaded = builtIn ? null : await prisma.template.findUnique({ where: { slug: params.slug } });
  if (!builtIn && !uploaded) notFound();

  const name = builtIn?.name ?? uploaded?.name ?? "Template";
  const category = builtIn?.category ?? uploaded?.category ?? "Developer";
  const accent = builtIn?.colors[1] ?? (uploaded?.colorScheme === "Dark" ? "#ef4444" : uploaded?.colorScheme === "Colorful" ? "#ec4899" : "#6366f1");

  const sampleData = {
    name: "Ayesha Khan",
    jobTitle: category === "DESIGNER" || category === "Designer" ? "Product Designer" : category === "PHOTOGRAPHER" || category === "Photographer" ? "Photographer" : "Frontend Developer",
    tagline: "I build clean digital work that is easy to understand, fast to use, and ready for real clients.",
    location: "Karachi, Pakistan",
    email: "hello@example.com",
    whatsapp: "923001234567",
    bio: "I am a detail-oriented professional focused on useful, polished web experiences. This preview shows how the template looks with realistic portfolio content, sections, skills, and projects.",
    skills: ["React", "Next.js", "TypeScript", "UI Design", "Client Communication"],
    languages: ["English", "Urdu"],
    projects: [
      {
        title: "SaaS Dashboard",
        description: "A responsive dashboard for tracking clients, payments, tasks, and portfolio performance.",
        tech: ["Next.js", "Prisma", "Tailwind"]
      },
      {
        title: "Personal Brand Website",
        description: "A fast portfolio website with project case studies, contact forms, and clear hiring calls to action.",
        tech: ["React", "Design Systems"]
      }
    ],
    slug: "ayesha-khan",
    accentColor: accent,
    templateId: builtIn?.slug ?? "northstar",
    availableForHire: true,
    showBadge: true
  };

  const html = uploaded && !looksLikeFilename(uploaded.htmlFile)
    ? renderUploadedTemplate(uploaded.htmlFile, sampleData, uploaded.cssFile, uploaded.jsFile)
    : generatePortfolioHtml(sampleData, builtIn?.slug ?? "northstar");

  return <iframe title={`${name} live preview`} className="h-screen w-screen border-0" srcDoc={html} />;
}

function looksLikeFilename(value: string) {
  return !value.includes("\n") && /\.(html?|css|js)$/i.test(value.trim());
}
