"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Camera, ChevronLeft, ChevronRight, Code, ExternalLink, Eye, Github, Globe, Mail, MapPin, Monitor, Plus, Save, Smartphone, Sparkles, Trash2, User, X, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TemplateArtwork } from "@/components/TemplatePreview";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Textarea } from "@/components/ui/Textarea";
import { generatePortfolioHtml } from "@/lib/templateEngine";
import { templates } from "@/lib/templates";
import { slugifyUsername } from "@/lib/utils";

type FormState = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  whatsapp: string;
  bio: string;
  skills: string[];
  languages: string[];
  projects: { title: string; description: string; tech: string[] }[];
  slug: string;
  accent: string;
  template: string;
  hire: boolean;
  badge: boolean;
};

const initial: FormState = { name: "", role: "", tagline: "", location: "", email: "", whatsapp: "", bio: "", skills: [], languages: [], projects: [], slug: "", accent: "#6366f1", template: "northstar", hire: false, badge: true };
const steps = ["Basics", "Contact", "Bio", "Skills", "Projects", "Experience", "Education", "Style"];
const cities = ["Karachi, Pakistan", "Lahore, Pakistan", "Islamabad, Pakistan", "Faisalabad, Pakistan", "Rawalpindi, Pakistan"];
const colors = ["#6366f1", "#8b5cf6", "#3b82f6", "#06b6d4", "#10b981", "#14b8a6", "#f59e0b", "#ef4444", "#ec4899", "#1f2937"];

export default function CreatePage() {
  const [step, setStep] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [form, setForm] = React.useState<FormState>(initial);
  const [saved, setSaved] = React.useState(false);
  const [previewMode, setPreviewMode] = React.useState<"desktop" | "mobile">("desktop");
  const [sheet, setSheet] = React.useState(false);
  const [errorModal, setErrorModal] = React.useState(false);
  const [activeIssues, setActiveIssues] = React.useState<string[]>([]);
  const [proModal, setProModal] = React.useState(false);
  const [aiModal, setAiModal] = React.useState(false);
  const [generatedBio, setGeneratedBio] = React.useState("");
  const [skillInput, setSkillInput] = React.useState("");
  const [langInput, setLangInput] = React.useState("");
  const selectedTemplate = templates.find((template) => template.slug === form.template) ?? templates[0];

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const templateSlug = params.get("template");
    const startNew = params.get("new") === "1";
    if (!templateSlug) {
      window.location.replace("/templates");
      return;
    }
    const savedDraft = window.localStorage.getItem("portify_create_draft");
    if (savedDraft && !startNew) setForm(JSON.parse(savedDraft));
    if (templateSlug) {
      setForm((state) => ({ ...state, template: templateSlug }));
    }
  }, []);

  React.useEffect(() => {
    if (!form.slug && form.name) setForm((state) => ({ ...state, slug: slugifyUsername(form.name).replace(/\./g, "-") }));
  }, [form.name, form.slug]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((state) => ({ ...state, [key]: value }));
  const saveDraft = () => {
    window.localStorage.setItem("portify_create_draft", JSON.stringify(form));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1500);
  };
  const next = () => {
    const stepIssues = validateStep(form, step);
    if (stepIssues.length) {
      setActiveIssues(stepIssues);
      setErrorModal(true);
      return;
    }
    if (step < 7) {
      setDirection(1);
      setStep((value) => value + 1);
    } else {
      const issues = validateAll(form);
      if (issues.length) {
        setActiveIssues(issues);
        setErrorModal(true);
      }
      else {
        const payload = {
          ...form,
          jobTitle: form.role,
          availableForHire: form.hire,
          showBadge: form.badge,
          accentColor: form.accent,
          templateId: form.template
        };
        window.localStorage.setItem("portify_form_data", JSON.stringify(payload));
        window.localStorage.setItem("portify_create_final", JSON.stringify(form));
        document.body.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-out" }).finished.finally(() => {
          window.location.href = "/generating";
        });
      }
    }
  };
  const back = () => {
    setDirection(-1);
    setStep((value) => Math.max(0, value - 1));
  };

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col bg-[var(--color-bg-secondary)]">
        <div className="sticky top-16 z-40 flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-white px-4 md:px-6">
          <Button variant="ghost" size="sm" leftIcon={<ChevronLeft className="h-4 w-4" />} onClick={() => window.history.back()}>Back</Button>
          <div className="hidden items-center gap-2 md:flex">{steps.map((name, index) => <React.Fragment key={name}><span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${index <= step ? "bg-[var(--color-primary)] text-white" : "bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]"}`}>{index + 1}</span>{index < steps.length - 1 ? <span className="h-px w-6 bg-[var(--color-border)]" /> : null}</React.Fragment>)}</div>
          <div className="font-medium md:hidden">Step {step + 1} of 8 · {steps[step]}</div>
          <Button variant="ghost" size="sm" leftIcon={<Save className="h-4 w-4" />} onClick={saveDraft}>{saved ? "Saved ✓" : "Save draft"}</Button>
        </div>
        <div className="flex flex-1 md:h-[calc(100vh-120px)]">
          <aside className="sticky top-[120px] hidden h-[calc(100vh-120px)] w-[40%] flex-col overflow-hidden border-r border-[var(--color-border)] bg-[var(--color-bg-tertiary)] md:flex">
            <div className="flex h-11 items-center justify-between border-b border-[var(--color-border)] bg-white px-4">
              <span className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-muted)]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--color-success)]" /> Live Preview</span>
              <div className="flex rounded-md bg-[var(--color-bg-secondary)] p-1"><button onClick={() => setPreviewMode("desktop")} className={`rounded-sm p-1.5 ${previewMode === "desktop" ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"}`}><Monitor className="h-4 w-4" /></button><button onClick={() => setPreviewMode("mobile")} className={`rounded-sm p-1.5 ${previewMode === "mobile" ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"}`}><Smartphone className="h-4 w-4" /></button></div>
              <button className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"><ExternalLink className="h-4 w-4" /></button>
            </div>
            <PreviewFrame form={form} mobile={previewMode === "mobile"} />
          </aside>
          <section className="w-full overflow-y-auto bg-white px-5 py-8 md:w-[60%] md:px-12">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div key={step} custom={direction} initial={{ x: direction > 0 ? 60 : -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: direction > 0 ? -60 : 60, opacity: 0 }} transition={{ duration: 0.25 }}>
                <StepHeader step={step} />
                {step === 0 ? <Basics form={form} update={update} /> : null}
                {step === 1 ? <Contact form={form} update={update} /> : null}
                {step === 2 ? <Bio form={form} update={update} onAI={() => setAiModal(true)} /> : null}
                {step === 3 ? <Skills form={form} update={update} skillInput={skillInput} setSkillInput={setSkillInput} langInput={langInput} setLangInput={setLangInput} /> : null}
                {step === 4 ? <Projects form={form} update={update} /> : null}
                {step === 5 ? <Repeater title="Your work history" button="Add experience" onSkip={next} /> : null}
                {step === 6 ? <Repeater title="Your educational background" button="Add education or certification" onSkip={next} /> : null}
                {step === 7 ? <Style form={form} update={update} selectedTemplate={selectedTemplate} onPro={() => setProModal(true)} /> : null}
              </motion.div>
            </AnimatePresence>
            <div className="mt-10 flex items-center justify-between border-t border-[var(--color-border)] pt-6">
              {step > 0 ? <Button variant="ghost" leftIcon={<ChevronLeft className="h-4 w-4" />} onClick={back}>Back</Button> : <span />}
              <div className="flex gap-1 md:hidden">{steps.map((_, i) => <span key={i} className={`h-2 w-2 rounded-full ${i === step ? "bg-[var(--color-primary)]" : "bg-[var(--color-border)]"}`} />)}</div>
              <Button onClick={next} rightIcon={step < 7 ? <ChevronRight className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />} className={step === 7 ? "bg-[linear-gradient(135deg,#6366f1_0%,#8b5cf6_100%)]" : ""}>{step === 7 ? "Generate my portfolio" : "Next"}</Button>
            </div>
          </section>
        </div>
        <button onClick={() => setSheet(true)} className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm font-semibold shadow-xl md:hidden"><Eye className="h-4 w-4 text-[var(--color-primary)]" /> Preview</button>
      </main>
      <AnimatePresence>{sheet ? <motion.div className="fixed inset-0 z-[200] bg-black/40 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheet(false)}><motion.div onClick={(e) => e.stopPropagation()} className="absolute bottom-0 left-0 right-0 h-[90vh] overflow-y-auto rounded-t-2xl bg-white" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}><div className="mx-auto my-3 h-1.5 w-10 rounded-full bg-[var(--color-border-strong)]" /><div className="flex items-center justify-between px-5 pb-3"><b>Preview</b><button onClick={() => setSheet(false)}><X /></button></div><PreviewFrame form={form} mobile /></motion.div></motion.div> : null}</AnimatePresence>
      <Modal open={errorModal} onClose={() => setErrorModal(false)} title="Almost there! Fix these to continue"><div className="grid gap-2">{(activeIssues.length ? activeIssues : validateAll(form)).map((issue) => <button key={issue} onClick={() => setErrorModal(false)} className="rounded-md p-3 text-left text-sm hover:bg-[var(--color-bg-secondary)]">{issue} - fix this step</button>)}</div></Modal>
      <Modal open={proModal} onClose={() => setProModal(false)} title="Remove the Portify badge" size="sm"><p className="text-sm text-[var(--color-text-secondary)]">This feature is part of the Pro plan. PKR 1,200 one time payment.</p><Input className="mt-4" placeholder="Email for waitlist" /><div className="mt-4 flex gap-3"><Button>Join waitlist</Button><Button variant="outline" onClick={() => setProModal(false)}>Keep badge</Button></div></Modal>
      <Modal open={aiModal} onClose={() => setAiModal(false)} title="Write my bio with AI"><Textarea placeholder="e.g. React developer, 3 years experience, freelancer..." /><Button className="mt-4 w-full" onClick={() => setGeneratedBio("I am a detail-oriented professional who builds clean, practical digital experiences with a focus on clarity, usability, and measurable outcomes.")}>Generate bio</Button>{generatedBio ? <div className="mt-4 rounded-md bg-[var(--color-bg-secondary)] p-4 text-sm leading-6">{generatedBio}</div> : null}{generatedBio ? <Button size="sm" className="mt-3" onClick={() => { update("bio", generatedBio); setAiModal(false); }}>Use this bio</Button> : null}</Modal>
    </>
  );
}

function StepHeader({ step }: { step: number }) {
  const subtitles = ["This appears at the top of your portfolio", "Only add the channels you're comfortable sharing", "Tell the world about yourself", "What are you good at?", "Show your best work", "Optional - skip if you want", "Optional - skip if you want", "Final customizations for your portfolio"];
  const titles = ["Let's start with the basics", "How can people reach you?", "Tell the world about yourself", "What are you good at?", "Show your best work", "Your work history", "Your educational background", "Make it yours"];
  return <div className="mb-8"><p className="text-xs font-semibold text-[var(--color-primary)]">Step {step + 1} of 8</p><h1 className="mt-2 font-display text-2xl font-bold">{titles[step]}</h1><p className="mt-2 text-sm text-[var(--color-text-muted)]">{subtitles[step]}</p></div>;
}

function Basics({ form, update }: { form: FormState; update: <K extends keyof FormState>(key: K, value: FormState[K]) => void }) {
  return <div className="grid gap-5"><button className="group mx-auto flex h-[120px] w-[120px] flex-col items-center justify-center rounded-full border-2 border-dashed border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"><Camera className="h-7 w-7" /><span className="mt-1 text-[13px]">Upload photo</span></button><Input floating label="Full Name" value={form.name} onChange={(e) => update("name", e.target.value)} leftIcon={<User className="h-4 w-4" />} /><Input floating label="Job Title" value={form.role} onChange={(e) => update("role", e.target.value)} leftIcon={<Briefcase className="h-4 w-4" />} placeholder="e.g. Frontend Developer" /><Input floating label="Tagline" value={form.tagline} maxLength={80} onChange={(e) => update("tagline", e.target.value)} leftIcon={<Zap className="h-4 w-4" />} /><div className="relative"><Input floating label="Location" value={form.location} onChange={(e) => update("location", e.target.value)} leftIcon={<MapPin className="h-4 w-4" />} />{form.location.length >= 2 ? <div className="absolute z-10 mt-1 w-full rounded-md border border-[var(--color-border)] bg-white shadow-lg">{cities.filter((city) => city.toLowerCase().includes(form.location.toLowerCase())).slice(0, 5).map((city) => <button key={city} onClick={() => update("location", city)} className="block h-10 w-full px-3 text-left text-sm hover:bg-[var(--color-bg-secondary)]">{city}</button>)}</div> : null}</div><Toggle label="Available for hire" sub="Shows a green badge on your portfolio" checked={form.hire} onChange={(value) => update("hire", value)} /></div>;
}

function Contact({ form, update }: { form: FormState; update: <K extends keyof FormState>(key: K, value: FormState[K]) => void }) {
  return <div className="grid gap-5"><Input floating label="Email Address" value={form.email} onChange={(e) => update("email", e.target.value)} leftIcon={<Mail className="h-4 w-4" />} /><div className="flex"><button className="h-11 rounded-l-md border-[1.5px] border-r-0 border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-sm">PK +92</button><input value={form.whatsapp} onChange={(e) => update("whatsapp", e.target.value)} placeholder="300 1234567" className="h-11 min-w-0 flex-1 rounded-r-md border-[1.5px] border-[var(--color-border)] px-3 outline-none focus:border-[var(--color-primary)]" /></div>{["LinkedIn URL", "GitHub URL", "Upwork Profile", "Fiverr Profile", "Twitter / X"].map((label) => <Input key={label} floating label={label} leftIcon={label.includes("GitHub") ? <Github className="h-4 w-4" /> : <Globe className="h-4 w-4" />} />)}<Button variant="ghost" size="sm" className="w-fit text-[var(--color-primary)]" leftIcon={<Plus className="h-4 w-4" />}>Add another link</Button></div>;
}

function Bio({ form, update, onAI }: { form: FormState; update: <K extends keyof FormState>(key: K, value: FormState[K]) => void; onAI: () => void }) {
  return <div className="grid gap-6"><div><div className="mb-2 flex items-center justify-between"><label className="text-label">Bio / About Me</label><button onClick={onAI} className="rounded-full bg-[linear-gradient(135deg,#6366f1,#8b5cf6)] px-3 py-1.5 text-xs font-semibold text-white">✦ Write with AI</button></div><Textarea value={form.bio} onChange={(e) => update("bio", e.target.value)} maxLength={500} className="min-h-[140px]" />{form.bio.length < 50 ? <p className="mt-2 text-xs text-[var(--color-error)]">Add at least 50 characters</p> : null}</div><div className="grid gap-3 sm:grid-cols-3">{["Years Experience", "Projects Done", "Clients Served"].map((item) => <div key={item} className="rounded-lg border border-[var(--color-border)] p-4 text-center"><p className="text-xs text-[var(--color-text-muted)]">{item}</p><div className="mt-2 font-display text-2xl font-bold">0</div><div className="mt-3 flex justify-center gap-2"><Button size="sm" variant="outline">-</Button><Button size="sm">+</Button></div></div>)}</div><div className="rounded-lg border border-dashed border-[var(--color-border)] p-5 text-sm text-[var(--color-text-muted)]">Upload your resume (PDF, max 10MB)</div></div>;
}

function Skills({ form, update, skillInput, setSkillInput, langInput, setLangInput }: { form: FormState; update: <K extends keyof FormState>(key: K, value: FormState[K]) => void; skillInput: string; setSkillInput: (v: string) => void; langInput: string; setLangInput: (v: string) => void }) {
  const add = (key: "skills" | "languages", value: string) => { if (value && !form[key].includes(value)) update(key, [...form[key], value] as FormState[typeof key]); };
  return <div className="grid gap-8"><PillEditor title="Skills & Technologies" value={skillInput} setValue={setSkillInput} items={form.skills} onAdd={(value) => add("skills", value)} onRemove={(value) => update("skills", form.skills.filter((item) => item !== value))} suggestions={["React", "JavaScript", "Python", "Figma", "Node.js", "TypeScript", "UI/UX Design", "WordPress", "Next.js", "PHP", "CSS", "Flutter", "SQL", "AWS"]} /><PillEditor title="Languages Spoken" value={langInput} setValue={setLangInput} items={form.languages} onAdd={(value) => add("languages", value)} onRemove={(value) => update("languages", form.languages.filter((item) => item !== value))} suggestions={["English", "Urdu", "Arabic", "French", "German", "Spanish"]} /></div>;
}

function Projects({ form, update }: { form: FormState; update: <K extends keyof FormState>(key: K, value: FormState[K]) => void }) {
  const addProject = () => update("projects", [...form.projects, { title: "", description: "", tech: [] }]);
  return <div>{form.projects.length === 0 ? <div className="rounded-xl border-[1.5px] border-dashed border-[var(--color-primary-border)] bg-[linear-gradient(135deg,var(--color-primary-light),#f0f9ff)] p-10 text-center"><h2 className="text-h3">Add your first project</h2><p className="mt-2 text-[var(--color-text-muted)]">Projects are the #1 thing clients look at.</p><Button className="mt-5" onClick={addProject}>Add a project</Button></div> : null}<div className="grid gap-4">{form.projects.map((project, index) => <div key={index} className="overflow-hidden rounded-xl border border-[var(--color-border)]"><div className="flex h-13 items-center justify-between bg-[var(--color-bg-secondary)] px-4 py-3"><b>{project.title || `Project ${index + 1}`}</b><button onClick={() => update("projects", form.projects.filter((_, i) => i !== index))}><Trash2 className="h-4 w-4 text-[var(--color-error)]" /></button></div><div className="grid gap-4 p-5"><Input floating label="Project Title" value={project.title} onChange={(e) => update("projects", form.projects.map((p, i) => i === index ? { ...p, title: e.target.value } : p))} /><Textarea floating label="Short Description" value={project.description} onChange={(e) => update("projects", form.projects.map((p, i) => i === index ? { ...p, description: e.target.value } : p))} maxLength={300} /><Input floating label="Live URL" leftIcon={<Globe className="h-4 w-4" />} /></div></div>)}</div><Button variant="outline" className="mt-5 w-full border-dashed" onClick={addProject}><Plus className="h-4 w-4" /> Add another project</Button></div>;
}

function Repeater({ title, button, onSkip }: { title: string; button: string; onSkip: () => void }) {
  return <div><Button type="button" variant="ghost" className="float-right" onClick={onSkip}>Skip this step</Button><div className="clear-both rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-10 text-center"><h2 className="font-display text-xl font-bold">{title}</h2><p className="mt-2 text-sm text-[var(--color-text-muted)]">Optional details can be added later from your profile.</p><Button type="button" variant="outline" className="mt-5"><Plus className="h-4 w-4" /> {button}</Button></div></div>;
}

function Style({ form, update, selectedTemplate, onPro }: { form: FormState; update: <K extends keyof FormState>(key: K, value: FormState[K]) => void; selectedTemplate: typeof templates[number]; onPro: () => void }) {
  return <div className="grid gap-7"><div className="grid gap-4 sm:grid-cols-2">{templates.slice(0, 4).map((template) => <button key={template.slug} onClick={() => update("template", template.slug)} className={`relative rounded-xl border-2 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${form.template === template.slug ? "border-[var(--color-primary)] shadow-[0_0_0_4px_rgba(99,102,241,0.15)]" : "border-[var(--color-border)]"}`}><div className="h-36 overflow-hidden rounded-lg"><TemplateArtwork template={template} compact /></div><b className="mt-3 block">{template.name}</b><p className="text-[13px] text-[var(--color-text-muted)]">{template.description}</p></button>)}</div><div><p className="mb-3 text-sm font-semibold">Accent Color</p><div className="flex flex-wrap gap-3">{colors.map((color) => <button key={color} onClick={() => update("accent", color)} className="flex h-8 w-8 items-center justify-center rounded-full text-white transition hover:scale-110" style={{ background: color }}>{form.accent === color ? "✓" : ""}</button>)}</div></div><div><label className="mb-2 block text-sm font-semibold">Your Portfolio URL</label><div className="flex h-11 overflow-hidden rounded-md border-[1.5px] border-[var(--color-border)]"><span className="flex items-center border-r border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-3 text-sm text-[var(--color-text-muted)]">portify.pk/</span><input value={form.slug} onChange={(e) => update("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))} className="min-w-0 flex-1 px-3 outline-none" /></div><p className="mt-2 text-xs font-medium text-[var(--color-success)]">portify.pk/{form.slug || "your-name"} is available</p></div><details className="rounded-lg border border-[var(--color-border)] p-4"><summary className="cursor-pointer font-semibold">SEO Settings</summary><Input className="mt-4" label="SEO Title" defaultValue={`${form.name || "Your Name"} - ${form.role || "Portfolio"}`} maxLength={60} /><Textarea className="mt-4" label="SEO Description" defaultValue={form.bio.slice(0, 155)} maxLength={155} /></details><Toggle label="Show 'Built with Portify' in footer" sub={form.badge ? "Built with Portify" : "Upgrade to Pro to remove"} checked={form.badge} onChange={(value) => value ? update("badge", true) : onPro()} /><div className="hidden">{selectedTemplate.name}</div></div>;
}

function PillEditor({ title, value, setValue, items, onAdd, onRemove, suggestions }: { title: string; value: string; setValue: (v: string) => void; items: string[]; onAdd: (v: string) => void; onRemove: (v: string) => void; suggestions: string[] }) {
  return <div><h2 className="font-semibold">{title}</h2><div className="mt-3 flex gap-2"><Input value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onAdd(value); setValue(""); } }} leftIcon={<Code className="h-4 w-4" />} placeholder="Type and press Enter..." /><Button size="sm" onClick={() => { onAdd(value); setValue(""); }}>Add</Button></div><div className="mt-3 flex flex-wrap gap-2">{items.map((item) => <span key={item} className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] px-3 py-1 text-sm text-[var(--color-primary)]">{item}<button onClick={() => onRemove(item)}>×</button></span>)}</div><p className="mt-5 text-sm text-[var(--color-text-muted)]">Popular skills - click to add</p><div className="mt-2 flex flex-wrap gap-2">{suggestions.map((item) => <button key={item} disabled={items.includes(item)} onClick={() => onAdd(item)} className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm disabled:opacity-40 hover:border-[var(--color-primary-border)] hover:bg-[var(--color-primary-light)]">{item}</button>)}</div></div>;
}

function Toggle({ label, sub, checked, onChange }: { label: string; sub: string; checked: boolean; onChange: (value: boolean) => void }) {
  return <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4"><div className="flex items-center justify-between gap-4"><div><b className="text-sm">{label}</b><p className="text-xs text-[var(--color-text-muted)]">{sub}</p></div><button onClick={() => onChange(!checked)} className={`relative h-6 w-11 rounded-full transition ${checked ? "bg-[var(--color-primary)]" : "bg-[var(--color-border-strong)]"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${checked ? "left-[23px]" : "left-1"}`} /></button></div>{checked && label.includes("Available") ? <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-[var(--color-success-light)] px-3 py-1 text-[13px] font-medium text-[var(--color-success)]"><span className="h-1.5 w-1.5 rounded-full bg-[var(--color-success)]" /> Available for hire</div> : null}</div>;
}

function PreviewFrame({ form, mobile }: { form: FormState; mobile?: boolean }) {
  const html = React.useMemo(() => generatePortfolioHtml({
    ...form,
    jobTitle: form.role,
    availableForHire: form.hire,
    showBadge: form.badge,
    accentColor: form.accent,
    templateId: form.template
  }), [form]);

  return (
    <div className="flex flex-1 justify-center overflow-hidden bg-[#e5e7eb] p-5">
      <iframe
        title="Live portfolio preview"
        srcDoc={html}
        className={`${mobile ? "h-[812px] w-[375px] rounded-[28px]" : "h-[1200px] w-[1440px]"} origin-top border-0 bg-white shadow-xl`}
        style={{ transform: `scale(${mobile ? 0.48 : 0.5})` }}
      />
    </div>
  );
}

function validateStep(form: FormState, step: number) {
  if (step === 0) return [!form.name && "Step 1 - Full Name is required", !form.role && "Step 1 - Job Title is required", !form.location && "Step 1 - Location is required"].filter(Boolean) as string[];
  if (step === 1) return [!form.email.includes("@") && "Step 2 - Email must be valid", !form.whatsapp && "Step 2 - WhatsApp number is required"].filter(Boolean) as string[];
  if (step === 2) return [form.bio.length < 50 && "Step 3 - Bio must be at least 50 characters"].filter(Boolean) as string[];
  if (step === 4) return [!form.projects.some((project) => project.title && project.description) && "Step 5 - Add at least one project title and description"].filter(Boolean) as string[];
  if (step === 7) return [!form.slug && "Step 8 - Choose your portfolio URL"].filter(Boolean) as string[];
  return [];
}

function validateAll(form: FormState) {
  const issues: string[] = [];
  if (!form.name) issues.push("Step 1 - Full Name: Please enter your name");
  if (!form.role) issues.push("Step 1 - Job Title: Please enter your job title");
  if (!form.location) issues.push("Step 1 - Location: Please enter your location");
  if (!form.email.includes("@")) issues.push("Step 2 - Email: Please enter a valid email");
  if (!form.whatsapp) issues.push("Step 2 - WhatsApp: Please enter your number");
  if (form.bio.length < 50) issues.push("Step 3 - Bio: Add at least 50 characters");
  if (!form.projects.some((project) => project.title && project.description)) issues.push("Step 5 - Projects: Add at least one project title and description");
  if (!form.slug) issues.push("Step 8 - Slug: Choose your portfolio URL");
  return issues;
}
