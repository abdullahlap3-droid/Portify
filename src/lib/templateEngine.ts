import { darkProTemplate } from "@/lib/templates/dark-pro";
import { minimalLightTemplate } from "@/lib/templates/minimal-light";

export type PortfolioData = {
  name?: string;
  role?: string;
  jobTitle?: string;
  tagline?: string;
  location?: string;
  email?: string;
  whatsapp?: string;
  bio?: string;
  skills?: string[];
  languages?: string[];
  projects?: { title?: string; description?: string; tech?: string[]; liveUrl?: string; githubUrl?: string }[];
  slug?: string;
  accent?: string;
  accentColor?: string;
  template?: string;
  templateId?: string;
  hire?: boolean;
  availableForHire?: boolean;
  badge?: boolean;
  showBadge?: boolean;
};

export function generatePortfolioHtml(data: PortfolioData, templateId = data.templateId ?? data.template ?? "minimal-light") {
  const accent = data.accentColor ?? data.accent ?? "#6366f1";
  const name = escapeHtml(data.name || "Your Name");
  const jobTitle = escapeHtml(data.jobTitle || data.role || "Portfolio");
  const tagline = escapeHtml(data.tagline || "");
  const projects = (data.projects ?? []).filter((project) => project.title || project.description);
  const skills = data.skills ?? [];
  const languages = data.languages ?? [];
  const available = Boolean(data.availableForHire ?? data.hire);
  const showBadge = data.showBadge ?? data.badge ?? true;
  let html = templateId === "lenscraft" || templateId === "dark-pro" ? darkProTemplate : minimalLightTemplate;

  html = replaceAll(html, {
    "{{SEO_TITLE}}": `${name} - ${jobTitle}`,
    "{{SEO_DESCRIPTION}}": escapeHtml((data.bio || `${name} portfolio`).slice(0, 155)),
    "{{ACCENT}}": accent,
    "{{ACCENT_LIGHT}}": hexToRgba(accent, 0.1),
    "{{NAME}}": name,
    "{{NAME_WORDS}}": name.split(" ").map((word, index) => `<span class="word" style="animation-delay:${index * 100}ms">${word}</span>`).join(" "),
    "{{JOB_TITLE}}": jobTitle,
    "{{TAGLINE}}": tagline,
    "{{BIO}}": escapeHtml(data.bio || "A concise professional bio will appear here."),
    "{{LOCATION}}": escapeHtml(data.location || ""),
    "{{EMAIL}}": escapeHtml(data.email || ""),
    "{{WHATSAPP}}": escapeHtml((data.whatsapp || "").replace(/\D/g, "")),
    "{{INITIALS}}": initials(data.name || "YN"),
    "{{YEAR}}": String(new Date().getFullYear()),
    "{{STATS}}": "",
    "{{RESUME_BUTTON}}": "",
    "{{SOCIAL_LINKS}}": socialLinks(data),
    "{{LANGUAGES}}": languages.map((language) => `<span class="pill">${escapeHtml(language)}</span>`).join(""),
    "{{SKILLS}}": skills.map((skill) => `<article class="skill" data-animate><div class="skill-icon">${escapeHtml(skill[0] || "?")}</div><b>${escapeHtml(skill)}</b></article>`).join(""),
    "{{PROJECTS}}": projects.map((project) => `<article class="project"><div class="thumb">${escapeHtml((project.title || "P").slice(0, 2).toUpperCase())}</div><div class="project-body"><h3>${escapeHtml(project.title || "Untitled project")}</h3><p>${escapeHtml(project.description || "")}</p><div class="pills">${(project.tech ?? []).map((tech) => `<span class="pill">${escapeHtml(tech)}</span>`).join("")}</div></div></article>`).join(""),
    "{{NAV_LINKS}}": navLinks({ skills, projects })
  });

  if (!tagline) html = removeElement(html, "hero-tagline");
  if (!skills.length) html = removeSection(html, "skills");
  if (!projects.length) html = removeSection(html, "projects");
  if (!languages.length) html = removeElement(html, "languages-section");
  if (!available) {
    html = removeElement(html, "hire-badge");
    html = removeElement(html, "hire-badge-nav");
  }
  if (!showBadge) html = removeElement(html, "portify-badge");
  return minify(html);
}

export function removeSection(html: string, sectionId: string) {
  return html.replace(new RegExp(`<section[^>]*id=["']${sectionId}["'][\\s\\S]*?<\\/section>`, "i"), "");
}

export function removeElement(html: string, elementId: string) {
  return html.replace(new RegExp(`<([a-z0-9]+)[^>]*id=["']${elementId}["'][\\s\\S]*?<\\/\\1>`, "i"), "");
}

function navLinks(data: { skills: string[]; projects: unknown[] }) {
  const links = [`<a href="#about">About</a>`];
  if (data.skills.length) links.push(`<a href="#skills">Skills</a>`);
  if (data.projects.length) links.push(`<a href="#projects">Projects</a>`);
  links.push(`<a href="#contact">Contact</a>`);
  return links.join("");
}

function socialLinks(data: PortfolioData) {
  const links = [
    data.email ? ["Email", `mailto:${data.email}`] : null
  ].filter(Boolean) as string[][];
  return links.map(([label, href]) => `<a href="${escapeHtml(href)}" aria-label="${label}">${label[0]}</a>`).join("");
}

function replaceAll(input: string, map: Record<string, string>) {
  return Object.entries(map).reduce((html, [key, value]) => html.split(key).join(value), input);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char] ?? char));
}

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

function hexToRgba(hex: string, alpha: number) {
  const clean = hex.replace("#", "");
  const bigint = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function minify(html: string) {
  return html.replace(/<!--[\s\S]*?-->/g, "").replace(/\s{2,}/g, " ").replace(/>\s+</g, "><").trim();
}
