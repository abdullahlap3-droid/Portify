import type { PortfolioData } from "@/lib/templateEngine";

export function renderUploadedTemplate(html: string, data: PortfolioData, css?: string | null, js?: string | null) {
  const smartData = normalizeData(data);
  const replacements: Record<string, string> = {
    NAME: smartData.name,
    JOB_TITLE: smartData.jobTitle,
    ROLE: smartData.jobTitle,
    TAGLINE: smartData.tagline,
    BIO: smartData.bio,
    LOCATION: smartData.location,
    EMAIL: smartData.email,
    WHATSAPP: smartData.whatsapp,
    SKILLS: smartData.skills.join(", "),
    LANGUAGES: smartData.languages.join(", "),
    PROJECTS: smartData.projects.map((project) => project.title).join(", ")
  };
  const rawReplacements: Record<string, string> = {
    SKILL_PILLS: smartData.skills.map((skill) => `<span class="portify-pill">${escapeHtml(skill)}</span>`).join(""),
    LANGUAGE_PILLS: smartData.languages.map((language) => `<span class="portify-pill">${escapeHtml(language)}</span>`).join(""),
    PROJECT_CARDS: smartData.projects.map((project) => `<article class="portify-project"><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p></article>`).join(""),
    CONTACT_EMAIL_LINK: smartData.email ? `<a href="mailto:${escapeHtml(smartData.email)}">${escapeHtml(smartData.email)}</a>` : "",
    WHATSAPP_LINK: smartData.whatsapp ? `<a href="https://wa.me/${escapeHtml(smartData.whatsapp.replace(/\D/g, ""))}">${escapeHtml(smartData.whatsapp)}</a>` : ""
  };

  let output = html || fallbackHtml(data);
  const hadPlaceholders = /{{\s*[A-Z_]+\s*}}/.test(output);
  for (const [key, value] of Object.entries(replacements)) {
    output = replacePlaceholder(output, key, escapeHtml(value));
  }
  for (const [key, value] of Object.entries(rawReplacements)) {
    output = replacePlaceholder(output, key, value);
  }

  if (!hadPlaceholders) {
    output = serverSideGuess(output, smartData);
  }

  if (css && !looksLikeFilename(css)) {
    output = injectBefore(output, "</head>", `<style>${css}</style>`);
  }

  output = injectBefore(output, "</head>", `<script>window.__PORTIFY_DATA__=${safeJson(smartData)};</script>`);
  output = injectBefore(output, "</body>", `<script>${smartHydrationScript()}</script>`);

  if (js && !looksLikeFilename(js)) {
    output = injectBefore(output, "</body>", `<script>${js}</script>`);
  }

  return output;
}

function replacePlaceholder(input: string, key: string, value: string) {
  return input.replace(new RegExp(`{{\\s*${key}\\s*}}`, "g"), value);
}

type SmartData = {
  name: string;
  jobTitle: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  whatsapp: string;
  skills: string[];
  languages: string[];
  projects: { title: string; description: string }[];
};

function normalizeData(data: PortfolioData): SmartData {
  return {
    name: data.name || "Your Name",
    jobTitle: data.jobTitle || data.role || "Portfolio",
    tagline: data.tagline || "",
    bio: data.bio || "",
    location: data.location || "",
    email: data.email || "",
    whatsapp: data.whatsapp || "",
    skills: data.skills ?? [],
    languages: data.languages ?? [],
    projects: (data.projects ?? []).filter((project) => project.title || project.description).map((project, index) => ({
      title: project.title || `Project ${index + 1}`,
      description: project.description || ""
    }))
  };
}

function serverSideGuess(html: string, data: SmartData) {
  let output = html;
  output = replaceTagText(output, "title", `${data.name} - ${data.jobTitle}`, 0);
  output = replaceTagText(output, "h1", data.name, 0);
  output = replaceTagText(output, "h2", data.jobTitle, 0, /developer|designer|engineer|freelancer|student|photographer|portfolio|resume|about me|hello|hi|based|specialist|consultant/i);
  output = replaceByAttributeHints(output, data);
  output = replaceTextPatterns(output, data);
  if (data.email) {
    output = output.replace(/mailto:[^"'\s<>]+/gi, `mailto:${data.email}`);
    output = output.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, data.email);
  }
  if (data.whatsapp) {
    output = output.replace(/https:\/\/wa\.me\/[0-9+()-]+/gi, `https://wa.me/${data.whatsapp.replace(/\D/g, "")}`);
  }
  return output;
}

function replaceTextPatterns(html: string, data: SmartData) {
  const patterns: Array<[RegExp, string]> = [
    [/\b(John Doe|Jane Doe|Your Name|Full Name|Alex Morgan|Sarah Johnson|Michael Smith|David Wilson|Emily Davis|Chris Evans|Ayesha Khan|Ali Hassan|Muhammad Ali|Abdullah Khan)\b/gi, data.name],
    [/\b(Frontend Developer|Front-End Developer|Full Stack Developer|Full-Stack Developer|Web Developer|Product Designer|UI Designer|UX Designer|UI\/UX Designer|Photographer|Freelancer|Software Engineer|Creative Developer|Graphic Designer|Digital Marketer|Content Creator|Student|Consultant)\b/gi, data.jobTitle],
    [/\b(Karachi, Pakistan|Lahore, Pakistan|Islamabad, Pakistan|New York, USA|London, UK|San Francisco, CA|Your Location|Based in [A-Za-z,\s]+)\b/gi, data.location],
    [/Lorem ipsum dolor sit amet[^<]{20,700}/gi, data.bio],
    [/\bI am a passionate [^<.]{20,260}\./gi, data.bio],
    [/\bI'?m a passionate [^<.]{20,260}\./gi, data.bio],
    [/\bA passionate [^<.]{20,220}\./gi, data.bio],
    [/\bWelcome to my portfolio[^<.]{0,220}\./gi, data.tagline || data.bio],
    [/\bCreating beautiful[^<.]{15,220}\./gi, data.tagline || data.bio],
    [/\bDesigning and building[^<.]{15,220}\./gi, data.tagline || data.bio]
  ];

  return patterns.reduce((output, [pattern, value]) => value ? output.replace(pattern, escapeHtml(value)) : output, html);
}

function replaceByAttributeHints(html: string, data: SmartData) {
  const hints: Array<[RegExp, string]> = [
    [/(<[^>]+(?:class|id|data-field)=["'][^"']*(?:name|fullname|full-name|profile-name|hero-name|author)[^"']*["'][^>]*>)([\s\S]*?)(<\/[^>]+>)/gi, data.name],
    [/(<[^>]+(?:class|id|data-field)=["'][^"']*(?:role|job|title|profession|designation|position)[^"']*["'][^>]*>)([\s\S]*?)(<\/[^>]+>)/gi, data.jobTitle],
    [/(<[^>]+(?:class|id|data-field)=["'][^"']*(?:tagline|headline|subtitle|intro)[^"']*["'][^>]*>)([\s\S]*?)(<\/[^>]+>)/gi, data.tagline || data.jobTitle],
    [/(<[^>]+(?:class|id|data-field)=["'][^"']*(?:bio|about|summary|overview|description)[^"']*["'][^>]*>)([\s\S]*?)(<\/[^>]+>)/gi, data.bio],
    [/(<[^>]+(?:class|id|data-field)=["'][^"']*(?:location|address|city)[^"']*["'][^>]*>)([\s\S]*?)(<\/[^>]+>)/gi, data.location],
    [/(<[^>]+(?:class|id|data-field)=["'][^"']*(?:email|mail)[^"']*["'][^>]*>)([\s\S]*?)(<\/[^>]+>)/gi, data.email],
    [/(<[^>]+(?:class|id|data-field)=["'][^"']*(?:phone|whatsapp|mobile|tel)[^"']*["'][^>]*>)([\s\S]*?)(<\/[^>]+>)/gi, data.whatsapp]
  ];

  return hints.reduce((output, [pattern, value]) => value ? output.replace(pattern, (_full, open, _old, close) => `${open}${escapeHtml(value)}${close}`) : output, html);
}

function replaceTagText(html: string, tag: string, value: string, index: number, matcher?: RegExp) {
  if (!value) return html;
  let current = 0;
  return html.replace(new RegExp(`<${tag}([^>]*)>([\\s\\S]*?)<\\/${tag}>`, "i"), (full, attrs: string, text: string) => {
    const plain = stripTags(text).trim();
    const matches = matcher ? matcher.test(plain) : current === index;
    current += 1;
    return matches ? `<${tag}${attrs}>${escapeHtml(value)}</${tag}>` : full;
  });
}

function stripTags(value: string) {
  return value.replace(/<[^>]*>/g, " ");
}

function safeJson(value: SmartData) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function smartHydrationScript() {
  return `
(function(){
  var data = window.__PORTIFY_DATA__ || {};
  function text(el,value){ if(el && value) el.textContent = value; }
  function visible(el){ return el && el.offsetParent !== null; }
  var h1 = document.querySelector('h1');
  text(h1, data.name);
  document.title = data.name && data.jobTitle ? data.name + ' - ' + data.jobTitle : document.title;

  var all = Array.prototype.slice.call(document.querySelectorAll('h2,h3,p,span,li,a,small,div')).filter(visible);
  var headings = Array.prototype.slice.call(document.querySelectorAll('h1,h2,h3,h4')).filter(visible);
  function byHint(words){
    return all.find(function(el){
      var key = ((el.id || '') + ' ' + (el.className || '') + ' ' + (el.getAttribute('data-field') || '')).toLowerCase();
      return words.some(function(word){ return key.indexOf(word) !== -1; });
    });
  }
  text(byHint(['role','job','title','profession','designation']), data.jobTitle);
  text(byHint(['tagline','headline','subtitle','intro','hero-text','lead']), data.tagline || data.jobTitle);
  text(byHint(['bio','about','summary','description']), data.bio);
  text(byHint(['location','address','city']), data.location);
  text(byHint(['email','mail']), data.email);
  text(byHint(['phone','whatsapp','mobile']), data.whatsapp);

  if(!byHint(['role','job','profession','designation']) && headings[1] && data.jobTitle) text(headings[1], data.jobTitle);
  if(!byHint(['tagline','headline','subtitle','intro']) && data.tagline){
    var heroParagraph = all.find(function(el){ var v=(el.textContent||'').trim(); return el.tagName === 'P' && v.length > 20 && v.length < 180; });
    text(heroParagraph, data.tagline);
  }
  if(!byHint(['bio','about','summary']) && data.bio){
    var aboutHeading = headings.find(function(el){ return /about|profile|summary|who/i.test(el.textContent || ''); });
    var aboutContainer = aboutHeading && (aboutHeading.closest('section') || aboutHeading.parentElement);
    var aboutParagraph = aboutContainer && aboutContainer.querySelector('p');
    text(aboutParagraph, data.bio);
  }

  all.forEach(function(el){
    var value = (el.textContent || '').trim();
    if (/^(john doe|jane doe|your name|full name|alex morgan|sarah johnson|michael smith|david wilson|emily davis|chris evans|ali hassan|ayesha khan|muhammad ali|abdullah khan)$/i.test(value)) text(el,data.name);
    if (/^(frontend developer|front-end developer|full stack developer|full-stack developer|web developer|product designer|ui designer|ux designer|ui\\/ux designer|software engineer|freelancer|photographer|creative developer|graphic designer|digital marketer|student|consultant)$/i.test(value)) text(el,data.jobTitle);
    if (/lorem ipsum/i.test(value) && value.length > 35) text(el,data.bio);
    if (/^(karachi, pakistan|lahore, pakistan|islamabad, pakistan|new york, usa|london, uk|san francisco, ca|your location)$/i.test(value)) text(el,data.location);
    if (/^(i am|i'm|a passionate|welcome to my portfolio|creating beautiful|designing and building)/i.test(value) && value.length > 35 && value.length < 320) text(el,data.bio || data.tagline);
    if (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value) && data.email) text(el,data.email);
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){ if(data.email){ a.href = 'mailto:' + data.email; if(!a.textContent.trim() || /@/.test(a.textContent)) a.textContent = data.email; } });
  document.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]').forEach(function(a){ if(data.whatsapp){ a.href = 'https://wa.me/' + String(data.whatsapp).replace(/\\D/g,''); } });

  var skillHost = byHint(['skills','skill-list','technologies','tech-stack']);
  if(!skillHost){
    var skillHeading = headings.find(function(el){ return /skills|technologies|tools|stack/i.test(el.textContent || ''); });
    skillHost = skillHeading && (skillHeading.closest('section') || skillHeading.parentElement);
  }
  if(skillHost && data.skills && data.skills.length){
    skillHost.innerHTML = data.skills.map(function(skill){ return '<span style="display:inline-block;margin:4px;padding:6px 10px;border-radius:999px;background:rgba(99,102,241,.12);color:#4f46e5;font-weight:700">' + escapeHtml(skill) + '</span>'; }).join('');
  }

  var projectHost = byHint(['projects','portfolio-grid','work-grid','case-studies']);
  if(!projectHost){
    var projectHeading = headings.find(function(el){ return /projects|portfolio|work|case studies/i.test(el.textContent || ''); });
    projectHost = projectHeading && (projectHeading.closest('section') || projectHeading.parentElement);
  }
  if(projectHost && data.projects && data.projects.length){
    projectHost.innerHTML = data.projects.map(function(project){ return '<article style="margin:12px 0;padding:16px;border:1px solid rgba(148,163,184,.35);border-radius:14px"><h3 style="margin:0 0 8px">' + escapeHtml(project.title) + '</h3><p style="margin:0">' + escapeHtml(project.description || '') + '</p></article>'; }).join('');
  }

  function escapeHtml(value){ return String(value || '').replace(/[&<>"']/g,function(char){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char] || char; }); }
})();
`;
}

function injectBefore(html: string, marker: string, content: string) {
  if (html.toLowerCase().includes(marker)) {
    return html.replace(new RegExp(marker, "i"), `${content}${marker}`);
  }
  return `${content}${html}`;
}

function looksLikeFilename(value: string) {
  return !value.includes("\n") && /\.(css|js|html?)$/i.test(value.trim());
}

function fallbackHtml(data: PortfolioData) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(data.name || "Portfolio")}</title></head><body><h1>${escapeHtml(data.name || "Your Name")}</h1><p>${escapeHtml(data.jobTitle || data.role || "Portfolio")}</p><p>${escapeHtml(data.bio || "")}</p></body></html>`;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char] ?? char));
}
