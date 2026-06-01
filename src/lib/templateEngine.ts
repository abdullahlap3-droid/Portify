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

type Variant = "northstar" | "studio-grid" | "scholar" | "lenscraft" | "freelance-pro" | "boldfolio";

export function generatePortfolioHtml(data: PortfolioData, templateId = data.templateId ?? data.template ?? "northstar") {
  const variant = pickVariant(templateId);
  const accent = data.accentColor ?? data.accent ?? variantAccent(variant);
  const name = escapeHtml(data.name || "Your Name");
  const title = escapeHtml(data.jobTitle || data.role || "Portfolio");
  const tagline = escapeHtml(data.tagline || "A focused portfolio built to present your work clearly.");
  const bio = escapeHtml(data.bio || "A concise professional bio will appear here. Add your story, experience, and the kind of work you want to be hired for.");
  const email = escapeHtml(data.email || "");
  const whatsapp = escapeHtml((data.whatsapp || "").replace(/\D/g, ""));
  const location = escapeHtml(data.location || "");
  const skills = data.skills ?? [];
  const languages = data.languages ?? [];
  const projects = (data.projects ?? []).filter((project) => project.title || project.description);
  const available = Boolean(data.availableForHire ?? data.hire);
  const showBadge = data.showBadge ?? data.badge ?? true;
  const initialsText = initials(data.name || "YN");
  const year = String(new Date().getFullYear());

  const sections = [
    `<a href="#about">About</a>`,
    skills.length ? `<a href="#skills">Skills</a>` : "",
    projects.length ? `<a href="#projects">Projects</a>` : "",
    `<a href="#contact">Contact</a>`
  ].filter(Boolean).join("");

  const projectCards = projects.length ? projects.map((project, index) => projectCard(project, index, variant)).join("") : emptyState("Projects you add in Portify will appear here.");
  const skillCards = skills.length ? skills.map((skill, index) => skillCard(skill, index, variant)).join("") : emptyState("Add skills to build this section.");
  const languagePills = languages.length ? languages.map((language) => `<span class="pill">${escapeHtml(language)}</span>`).join("") : "";
  const contactEmail = email ? `<a href="mailto:${email}">${email}</a>` : `<span>Add your email in Portify</span>`;
  const contactWhatsapp = whatsapp ? `<a href="https://wa.me/${whatsapp}" target="_blank" rel="noreferrer">${whatsapp}</a>` : `<span>Add WhatsApp in Portify</span>`;

  return minify(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${name} - ${title}</title>
  <meta name="description" content="${escapeHtml((data.bio || `${name} portfolio`).slice(0, 155))}">
  <style>${baseCss(accent, variant)}${variantCss(variant)}</style>
</head>
<body class="tpl-${variant}">
  <div class="progress" id="progress"></div>
  <nav id="navbar">
    <a class="brand" href="#hero">${name}</a>
    <div class="links">${sections}</div>
    ${available ? `<span class="status">Available</span>` : ""}
  </nav>
  ${hero({ variant, name, title, tagline, initialsText, available, location })}
  <main>
    <section id="about" class="section about reveal">
      <p class="eyebrow">About</p>
      <div class="about-grid">
        <div>
          <h2>${aboutTitle(variant)}</h2>
          <p class="bio">${bio}</p>
        </div>
        <aside class="meta-card">
          ${location ? `<div><b>Location</b><span>${location}</span></div>` : ""}
          <div><b>Email</b>${contactEmail}</div>
          ${languagePills ? `<div><b>Languages</b><div class="pills">${languagePills}</div></div>` : ""}
        </aside>
      </div>
    </section>
    ${skills.length ? `<section id="skills" class="section reveal"><p class="eyebrow">Skills</p><h2>${skillsTitle(variant)}</h2><div class="skills-grid">${skillCards}</div></section>` : ""}
    ${projects.length ? `<section id="projects" class="section projects reveal"><p class="eyebrow">Work</p><h2>${projectsTitle(variant)}</h2><div class="projects-grid">${projectCards}</div></section>` : ""}
    <section id="contact" class="section contact reveal">
      <div>
        <p class="eyebrow">Contact</p>
        <h2>${contactTitle(variant)}</h2>
        <p>${contactCopy(variant)}</p>
        <div class="contact-links">
          ${contactEmail}
          ${contactWhatsapp}
        </div>
      </div>
      <form class="contact-form" onsubmit="sendMail(event)">
        <input id="visitorName" placeholder="Your name">
        <input id="visitorEmail" placeholder="Your email">
        <textarea id="visitorMessage" placeholder="Your message"></textarea>
        <button type="submit" id="sendBtn">Send message</button>
      </form>
    </section>
  </main>
  <footer>
    <b>${name}</b>
    <span>${showBadge ? `Built with Portify · ` : ""}${year}</span>
  </footer>
  <button type="button" class="top" id="top">↑</button>
  <script>${script(email)}</script>
</body>
</html>`);
}

export function removeSection(html: string, sectionId: string) {
  return html.replace(new RegExp(`<section[^>]*id=["']${sectionId}["'][\\s\\S]*?<\\/section>`, "i"), "");
}

export function removeElement(html: string, elementId: string) {
  return html.replace(new RegExp(`<([a-z0-9]+)[^>]*id=["']${elementId}["'][\\s\\S]*?<\\/\\1>`, "i"), "");
}

function hero(input: { variant: Variant; name: string; title: string; tagline: string; initialsText: string; available: boolean; location: string }) {
  const { variant, name, title, tagline, initialsText, available, location } = input;
  if (variant === "studio-grid") {
    return `<header id="hero" class="hero studio"><div class="hero-copy"><p class="eyebrow">Selected work</p><h1>${name}</h1><p>${tagline}</p><div class="hero-actions"><a href="#projects">Explore projects</a><a href="#contact">Start a project</a></div></div><div class="mosaic"><span>${initialsText}</span><i></i><i></i><i></i></div></header>`;
  }
  if (variant === "scholar") {
    return `<header id="hero" class="hero scholar"><div><p class="eyebrow">${location || "Academic portfolio"}</p><h1>${name}</h1><p class="role">${title}</p><p>${tagline}</p><div class="hero-actions"><a href="#about">Read profile</a><a href="#projects">View work</a></div></div></header>`;
  }
  if (variant === "lenscraft") {
    return `<header id="hero" class="hero lens"><div class="frame"><span>${initialsText}</span></div><div><p class="eyebrow">Visual portfolio</p><h1>${name}</h1><p class="role">${title}</p><p>${tagline}</p><div class="hero-actions"><a href="#projects">View gallery</a><a href="#contact">Book a project</a></div></div></header>`;
  }
  if (variant === "freelance-pro") {
    return `<header id="hero" class="hero freelance"><div><p class="eyebrow">${available ? "Open for clients" : "Professional portfolio"}</p><h1>${name}</h1><p class="role">${title}</p><p>${tagline}</p><div class="hero-actions"><a href="#contact">Request quote</a><a href="#projects">See proof</a></div></div><div class="deal-card"><b>Client-ready</b><span>Portfolio, skills, contact and project proof in one page.</span></div></header>`;
  }
  if (variant === "boldfolio") {
    return `<header id="hero" class="hero bold"><div class="burst">${initialsText}</div><div><p class="eyebrow">Personal brand</p><h1>${name}</h1><p class="role">${title}</p><p>${tagline}</p><div class="hero-actions"><a href="#projects">Jump into work</a><a href="#contact">Say hello</a></div></div></header>`;
  }
  return `<header id="hero" class="hero north"><div><p class="eyebrow">${available ? "Available for hire" : "Portfolio"}</p><h1>${name}</h1><p class="role">${title}</p><p>${tagline}</p><div class="hero-actions"><a href="#projects">View my work</a><a href="#contact">Contact me</a></div></div><div class="avatar">${initialsText}</div></header>`;
}

function projectCard(project: NonNullable<PortfolioData["projects"]>[number], index: number, variant: Variant) {
  const title = escapeHtml(project.title || "Untitled project");
  const description = escapeHtml(project.description || "Project description will appear here.");
  const tech = (project.tech ?? []).map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("");
  const label = escapeHtml((project.title || `P${index + 1}`).slice(0, 2).toUpperCase());
  return `<article class="project-card"><div class="project-media">${variant === "lenscraft" ? `<span>${index + 1}</span>` : label}</div><div class="project-body"><h3>${title}</h3><p>${description}</p>${tech ? `<div class="pills">${tech}</div>` : ""}</div></article>`;
}

function skillCard(skill: string, index: number, variant: Variant) {
  const safe = escapeHtml(skill);
  return `<article class="skill-card"><span>${variant === "scholar" ? index + 1 : escapeHtml(skill[0] || "?")}</span><b>${safe}</b></article>`;
}

function emptyState(text: string) {
  return `<div class="empty">${escapeHtml(text)}</div>`;
}

function baseCss(accent: string, variant: Variant) {
  const dark = variant === "lenscraft";
  return `
:root{--accent:${accent};--accent-soft:${hexToRgba(accent,.12)};--bg:${dark ? "#0b0b0f" : "#ffffff"};--panel:${dark ? "#15151b" : "#f8fafc"};--text:${dark ? "#f8fafc" : "#111827"};--muted:${dark ? "#a1a1aa" : "#64748b"};--border:${dark ? "rgba(255,255,255,.1)" : "#e5e7eb"}}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.6}a{color:inherit;text-decoration:none}button,input,textarea{font:inherit}.progress{position:fixed;left:0;top:0;z-index:50;height:3px;width:0;background:var(--accent)}nav{position:sticky;top:0;z-index:40;display:flex;align-items:center;justify-content:space-between;gap:20px;padding:18px clamp(20px,5vw,72px);border-bottom:1px solid var(--border);background:color-mix(in srgb,var(--bg),transparent 10%);backdrop-filter:blur(16px)}.brand{font-weight:900}.links{display:flex;gap:20px;color:var(--muted);font-size:14px}.links a:hover{color:var(--accent)}.status{border:1px solid #86efac;background:#dcfce7;color:#15803d;border-radius:999px;padding:5px 10px;font-size:12px;font-weight:800}.hero{min-height:calc(100vh - 70px);display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:48px;padding:clamp(56px,8vw,112px) clamp(20px,5vw,72px);overflow:hidden}.hero h1{margin:0;font-size:clamp(48px,9vw,108px);line-height:.92;letter-spacing:-.06em}.hero p{max-width:680px;color:var(--muted);font-size:18px}.role{color:var(--accent)!important;font-weight:800}.eyebrow{margin:0 0 12px;color:var(--accent)!important;text-transform:uppercase;letter-spacing:.16em;font-size:12px!important;font-weight:900}.hero-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}.hero-actions a,.contact-form button{border:0;border-radius:999px;background:var(--accent);color:white;padding:12px 20px;font-weight:800;transition:.2s}.hero-actions a:nth-child(2){background:transparent;color:var(--text);border:1px solid var(--border)}.hero-actions a:hover,.contact-form button:hover{transform:translateY(-2px);box-shadow:0 12px 30px ${hexToRgba(accent,.22)}}.section{padding:90px clamp(20px,5vw,72px);border-top:1px solid var(--border)}.section h2{margin:0 0 18px;font-size:clamp(30px,4vw,48px);line-height:1;letter-spacing:-.04em}.about-grid{display:grid;grid-template-columns:1.4fr .8fr;gap:36px}.bio{font-size:18px;color:var(--muted)}.meta-card,.project-card,.skill-card,.contact-form{border:1px solid var(--border);background:var(--panel);border-radius:24px}.meta-card{padding:24px;display:grid;gap:18px}.meta-card div{display:grid;gap:4px}.meta-card b{font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:var(--muted)}.pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}.pill{border-radius:999px;background:var(--accent-soft);color:var(--accent);padding:6px 10px;font-size:12px;font-weight:800}.skills-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}.skill-card{padding:18px;transition:.25s}.skill-card span{display:flex;width:34px;height:34px;align-items:center;justify-content:center;border-radius:50%;background:var(--accent-soft);color:var(--accent);font-weight:900}.skill-card b{display:block;margin-top:12px}.skill-card:hover,.project-card:hover{transform:translateY(-5px);box-shadow:0 18px 45px rgba(15,23,42,.12)}.projects-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px}.project-card{overflow:hidden;transition:.25s}.project-media{min-height:180px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--accent-soft),color-mix(in srgb,var(--accent),transparent 70%));color:var(--accent);font-size:42px;font-weight:950}.project-body{padding:22px}.project-body h3{margin:0;font-size:20px}.project-body p{color:var(--muted)}.contact{display:grid;grid-template-columns:1fr 1fr;gap:36px;background:var(--panel)}.contact p{color:var(--muted)}.contact-links{display:grid;gap:8px;margin-top:22px}.contact-links a{color:var(--accent);font-weight:800}.contact-form{padding:24px}.contact-form input,.contact-form textarea{width:100%;margin-bottom:12px;border:1px solid var(--border);border-radius:14px;background:var(--bg);color:var(--text);padding:13px 14px}.contact-form textarea{min-height:120px;resize:vertical}.contact-form button{width:100%;cursor:pointer}.top{position:fixed;right:24px;bottom:24px;width:44px;height:44px;border:0;border-radius:50%;background:var(--accent);color:white;opacity:0;pointer-events:none;transition:.25s}.top.show{opacity:1;pointer-events:auto}.reveal{opacity:0;transform:translateY(28px);transition:.6s ease}.reveal.visible{opacity:1;transform:none}footer{display:flex;justify-content:space-between;gap:16px;padding:34px clamp(20px,5vw,72px);border-top:1px solid var(--border);color:var(--muted)}
@media(max-width:760px){nav{align-items:flex-start;flex-direction:column}.links{flex-wrap:wrap}.hero,.about-grid,.contact{grid-template-columns:1fr}.hero{min-height:auto}.hero h1{font-size:50px}.section{padding-block:58px}footer{flex-direction:column}}`;
}

function variantCss(variant: Variant) {
  if (variant === "studio-grid") return `.studio{grid-template-columns:.8fr 1.2fr}.mosaic{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:190px;gap:14px}.mosaic span,.mosaic i{border-radius:28px;background:var(--accent-soft)}.mosaic span{grid-row:span 2;display:flex;align-items:center;justify-content:center;font-size:72px;font-weight:950;color:var(--accent)}.mosaic i:nth-child(2){background:var(--accent)}.mosaic i:nth-child(3){background:#111827}.mosaic i:nth-child(4){background:linear-gradient(135deg,var(--accent),#f97316)}.project-card:nth-child(2n){transform:translateY(22px)}@media(max-width:760px){.project-card:nth-child(2n){transform:none}.mosaic{grid-auto-rows:120px}}`;
  if (variant === "scholar") return `.scholar{display:block;min-height:auto;padding-top:90px;padding-bottom:90px;border-bottom:1px solid var(--border)}.scholar h1{max-width:920px}.section{max-width:1080px;margin:auto}.meta-card,.project-card,.skill-card{border-radius:8px}.project-media{min-height:90px;font-size:20px}.projects-grid{grid-template-columns:1fr}.skill-card{display:flex;align-items:center;gap:14px}.skill-card b{margin:0}.skill-card span{border-radius:8px}`;
  if (variant === "lenscraft") return `.lens{background:radial-gradient(circle at 20% 20%,var(--accent-soft),transparent 30%),#0b0b0f}.frame{height:min(70vh,620px);border:1px solid var(--border);border-radius:32px;background:linear-gradient(145deg,#27272a,#09090b);display:flex;align-items:center;justify-content:center;box-shadow:0 30px 80px rgba(0,0,0,.45)}.frame span{font-size:96px;font-weight:950;color:var(--accent)}.projects-grid{grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}.project-media{min-height:280px;background:linear-gradient(140deg,#27272a,var(--accent));color:white}.project-card{border-radius:8px}`;
  if (variant === "freelance-pro") return `.freelance{background:linear-gradient(135deg,var(--accent-soft),transparent 45%)}.deal-card{border:1px solid var(--border);background:var(--panel);border-radius:28px;padding:34px;box-shadow:0 24px 80px rgba(15,23,42,.12)}.deal-card b{display:block;font-size:34px;letter-spacing:-.04em}.deal-card span{display:block;margin-top:12px;color:var(--muted)}.contact{background:var(--accent);color:white}.contact .eyebrow,.contact p,.contact a{color:white!important}.contact-form{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.25)}.contact-form input,.contact-form textarea{background:white;color:#111827}.contact-form button{background:white;color:var(--accent)}`;
  if (variant === "boldfolio") return `.bold{background:linear-gradient(135deg,#fff7ed,#fdf2f8 45%,var(--accent-soft));grid-template-columns:.7fr 1.3fr}.burst{width:min(36vw,340px);aspect-ratio:1;border-radius:36% 64% 57% 43%/42% 38% 62% 58%;background:var(--accent);display:flex;align-items:center;justify-content:center;color:white;font-size:84px;font-weight:950;animation:morph 8s ease-in-out infinite}.bold h1{font-size:clamp(54px,11vw,128px)}.project-card,.skill-card{border-radius:30px}.project-card:nth-child(3n+1) .project-media{background:#111827;color:white}.project-card:nth-child(3n+2) .project-media{background:#f59e0b;color:#111827}@keyframes morph{50%{border-radius:61% 39% 35% 65%/56% 62% 38% 44%;transform:rotate(3deg)}}`;
  return `.north{background:radial-gradient(circle at 80% 10%,var(--accent-soft),transparent 32%)}.avatar{width:min(34vw,320px);aspect-ratio:1;border-radius:50%;background:var(--accent-soft);color:var(--accent);display:flex;align-items:center;justify-content:center;font-size:86px;font-weight:950;box-shadow:inset 0 0 0 14px #fff,0 30px 80px rgba(15,23,42,.12)}`;
}

function script(email: string) {
  return `
const nav=document.getElementById('navbar'),topBtn=document.getElementById('top'),progress=document.getElementById('progress');
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');const target=document.querySelector(id);if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'});}}));
addEventListener('scroll',()=>{nav.classList.toggle('scrolled',scrollY>40);topBtn.classList.toggle('show',scrollY>300);progress.style.width=(scrollY/(document.body.scrollHeight-innerHeight))*100+'%'});
topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
function sendMail(event){event.preventDefault();const btn=document.getElementById('sendBtn');${email ? `const name=document.getElementById('visitorName').value||'Visitor';const message=document.getElementById('visitorMessage').value||'';window.location.href='mailto:${email}?subject='+encodeURIComponent('Portfolio inquiry from '+name)+'&body='+encodeURIComponent(message);btn.textContent='Opening email client';setTimeout(()=>btn.textContent='Send message',1800);` : `btn.textContent='Add an email in Portify first';setTimeout(()=>btn.textContent='Send message',1800);`}}
`;
}

function pickVariant(templateId: string): Variant {
  if (["studio-grid", "scholar", "lenscraft", "freelance-pro", "boldfolio"].includes(templateId)) return templateId as Variant;
  return "northstar";
}

function variantAccent(variant: Variant) {
  return {
    northstar: "#6366f1",
    "studio-grid": "#10b981",
    scholar: "#f59e0b",
    lenscraft: "#ef4444",
    "freelance-pro": "#3b82f6",
    boldfolio: "#ec4899"
  }[variant];
}

function aboutTitle(variant: Variant) {
  return variant === "scholar" ? "Profile" : variant === "lenscraft" ? "Behind the work" : "Who I am";
}

function skillsTitle(variant: Variant) {
  return variant === "freelance-pro" ? "Capabilities" : variant === "scholar" ? "Methods and tools" : "Skills";
}

function projectsTitle(variant: Variant) {
  return variant === "lenscraft" ? "Gallery and commissions" : variant === "studio-grid" ? "Selected case studies" : "Featured projects";
}

function contactTitle(variant: Variant) {
  return variant === "freelance-pro" ? "Ready to hire?" : variant === "lenscraft" ? "Book a shoot" : "Let us work together";
}

function contactCopy(variant: Variant) {
  return variant === "freelance-pro" ? "Tell me what you need and I will reply with next steps." : "Send a short message and I will get back to you.";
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
