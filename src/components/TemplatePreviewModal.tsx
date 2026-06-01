"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle, ChevronLeft, ChevronRight, ExternalLink, Star, ThumbsUp, X } from "lucide-react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { TemplateArtwork, TemplateCard } from "@/components/TemplatePreview";
import { Template, templates } from "@/lib/templates";

const tabs = ["Features", "Screenshots", "Sections included", "Changelog"];

export function TemplatePreviewModal({ template, onClose }: { template: Template | null; onClose: () => void }) {
  const { status } = useSession();
  const [image, setImage] = React.useState(0);
  const [tab, setTab] = React.useState("Features");
  const [showTitle, setShowTitle] = React.useState(false);
  const [authPrompt, setAuthPrompt] = React.useState(false);
  const [reusePrompt, setReusePrompt] = React.useState(false);
  const [previousInfo, setPreviousInfo] = React.useState<Record<string, unknown> | null>(null);
  const [helpful, setHelpful] = React.useState<Record<number, boolean>>({});
  const suggested = templates.filter((item) => item.slug !== template?.slug).slice(0, 6);

  React.useEffect(() => {
    if (!template) return;
    setImage(0);
    setTab("Features");
    const originalPath = window.location.pathname;
    if (!window.location.pathname.endsWith(template.slug)) window.history.pushState({ template: template.slug }, "", `/templates/${template.slug}`);
    const onPop = () => onClose();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
      if (window.location.pathname === `/templates/${template.slug}`) window.history.replaceState({}, "", originalPath === `/templates/${template.slug}` ? "/templates" : originalPath);
    };
  }, [template, onClose]);

  if (!template) return null;

  const uploadedScreenshots: string[] = template.previewImages?.length ? template.previewImages : template.previewImage ? [template.previewImage] : [];
  const screenshots: Array<string | number> = uploadedScreenshots.length ? uploadedScreenshots : [0, 1, 2, 3, 4];
  const useTemplate = () => {
    if (status === "authenticated") {
      const saved = readPreviousInfo();
      if (saved) {
        setPreviousInfo(saved);
        setReusePrompt(true);
        return;
      }
      window.location.href = `/create?template=${template.slug}`;
      return;
    }
    setAuthPrompt(true);
  };

  const usePreviousInfo = () => {
    if (!previousInfo) return;
    const payload = normalizePreviousInfo(previousInfo, template.slug);
    window.localStorage.setItem("portify_form_data", JSON.stringify(payload));
    window.localStorage.setItem("portify_create_final", JSON.stringify({ ...previousInfo, template: template.slug }));
    window.location.href = "/generating";
  };

  const editPreviousInfo = () => {
    if (previousInfo) window.localStorage.setItem("portify_create_draft", JSON.stringify({ ...previousInfo, template: template.slug }));
    window.location.href = `/create?template=${template.slug}`;
  };

  const addNewInfo = () => {
    window.localStorage.removeItem("portify_create_draft");
    window.location.href = `/create?template=${template.slug}&new=1`;
  };

  return (
    <AnimatePresence>
      <motion.div className="fixed inset-0 z-[300] overflow-y-auto overflow-x-hidden bg-white" initial={{ y: "100vh" }} animate={{ y: 0 }} exit={{ y: "100vh" }} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }} onScroll={(event) => setShowTitle(event.currentTarget.scrollTop > 100)}>
        <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-[var(--color-border)] bg-white/90 px-4 backdrop-blur md:px-6">
          <button onClick={onClose} className="flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]">
            <X className="h-5 w-5" /> Close
          </button>
          <div className={`font-display text-base font-semibold transition-opacity ${showTitle ? "opacity-100" : "opacity-0"}`}>{template.name}</div>
          <Button size="sm" loading={status === "loading"} onClick={useTemplate}>Use this template</Button>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mx-auto grid max-w-6xl gap-12 px-6 pt-12 md:grid-cols-[55%_45%]">
          <section>
            <span className="inline-flex rounded-full bg-[var(--color-primary-light)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-primary)]">{template.category}</span>
            <h1 className="mt-5 font-display text-4xl font-bold">{template.name}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <span className="h-7 w-7 rounded-full bg-[var(--color-primary-light)]" />
              by {template.creator}
              {template.verified ? <CheckCircle className="h-4 w-4 text-blue-500" /> : null}
              <a href={`/creators/${template.creator}`} className="text-[var(--color-primary)] hover:underline">View profile</a>
            </div>
            <button onClick={() => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth" })} className="mt-5 flex items-center gap-2 text-left">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className={`h-4 w-4 ${index < Math.round(Number(template.rating)) ? "fill-[var(--color-warning)] text-[var(--color-warning)]" : "text-[var(--color-border)]"}`} />
              ))}
              <b>{template.rating}</b>
              <span className="text-sm text-[var(--color-text-muted)] hover:underline">({template.reviews} reviews)</span>
            </button>
            <p className="mt-5 max-w-[620px] text-base leading-7 text-[var(--color-text-secondary)]">{template.longDescription}</p>
            <div className="scrollbar-none mt-5 flex gap-2 overflow-x-auto">
              {template.tags.map((tag) => (
                <span key={tag} className="shrink-0 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)] transition hover:border-[var(--color-primary-border)] hover:bg-[var(--color-primary-light)]">{tag}</span>
              ))}
            </div>
            <div className="mt-6 flex max-w-md divide-x divide-[var(--color-border)] rounded-lg border border-[var(--color-border)]">
              {[[template.uses.toLocaleString(), "uses"], [template.free ? "Free" : `PKR ${template.price}`, "price"], [template.category, "category"]].map(([value, label]) => (
                <div key={label} className="flex-1 p-3 text-center">
                  <div className="text-sm font-semibold">{value}</div>
                  <div className="text-xs text-[var(--color-text-muted)]">{label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 max-w-md">
              <Button size="xl" pill className="w-full" loading={status === "loading"} onClick={useTemplate}>Use this template</Button>
              <a href={`/templates/${template.slug}/live`} target="_blank" className="mt-4 flex items-center justify-center gap-1 text-sm font-medium text-[var(--color-primary)] hover:underline">
                Preview live <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>

          <section>
            <div className="group relative h-[320px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
              <TemplateShot template={template} shot={screenshots[image]} />
              <button disabled={image === 0} onClick={() => setImage((value) => Math.max(0, value - 1))} className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white opacity-0 shadow-md transition group-hover:opacity-100 disabled:cursor-default disabled:opacity-40">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button disabled={image === screenshots.length - 1} onClick={() => setImage((value) => Math.min(screenshots.length - 1, value + 1))} className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white opacity-0 shadow-md transition group-hover:opacity-100 disabled:cursor-default disabled:opacity-40">
                <ChevronRight className="h-5 w-5" />
              </button>
              <span className="absolute bottom-2 right-3 rounded-full bg-black/55 px-2 py-1 text-[11px] font-medium text-white">{image + 1} / {screenshots.length}</span>
            </div>
            <div className="mt-2.5 flex gap-2">
              {screenshots.map((shot, index) => (
                <button key={String(shot)} onClick={() => setImage(index)} className={`h-12 w-16 overflow-hidden rounded-md border-2 transition hover:scale-[1.03] ${image === index ? "border-[var(--color-primary)]" : "border-transparent hover:border-[var(--color-border-strong)]"}`}>
                  <TemplateShot template={template} shot={shot} compact />
                </button>
              ))}
            </div>
          </section>
        </motion.div>

        <section className="mx-auto mt-16 max-w-6xl px-6">
          <div className="scrollbar-none relative flex gap-6 overflow-x-auto border-b border-[var(--color-border)]">
            {tabs.map((item) => (
              <button key={item} onClick={() => setTab(item)} className={`shrink-0 border-b-2 px-1 py-3 text-sm font-medium transition ${tab === item ? "border-[var(--color-primary)] text-[var(--color-primary)]" : "border-transparent text-[var(--color-text-muted)] hover:border-[var(--color-border)] hover:text-[var(--color-text-secondary)]"}`}>{item}</button>
            ))}
          </div>
          <div className="py-8">
            {tab === "Features" ? <div className="grid gap-x-8 md:grid-cols-2">{template.features.map((feature) => <FeatureItem key={feature.name} {...feature} />)}</div> : null}
            {tab === "Screenshots" ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{screenshots.map((shot) => <div key={String(shot)} className="h-64 overflow-hidden rounded-lg border border-[var(--color-border)] transition hover:scale-[1.02] hover:shadow-md"><TemplateShot template={template} shot={shot} /></div>)}</div> : null}
            {tab === "Sections included" ? <div>{template.sections.map((section) => <div key={section.name} className="flex items-center justify-between border-b border-[var(--color-border)] py-4"><div><b className="text-sm">{section.name}</b><p className="text-[13px] text-[var(--color-text-muted)]">{section.description}</p></div><span className={`rounded-full px-2 py-1 text-xs ${section.premium ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]" : "bg-[var(--color-success-light)] text-[var(--color-success)]"}`}>{section.premium ? "Premium" : "Included"}</span></div>)}</div> : null}
            {tab === "Changelog" ? <div className="grid gap-3">{template.changelog.map((entry) => <p key={entry.version} className="text-sm text-[var(--color-text-secondary)]"><b>v{entry.version}</b> - {entry.date} - {entry.text}</p>)}</div> : null}
          </div>
        </section>

        <section className="mt-10 bg-[var(--color-bg-secondary)] py-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center">
            <span className="h-[72px] w-[72px] rounded-full border-[3px] border-white bg-[var(--color-primary-light)] shadow-md" />
            <div className="flex-1">
              <p className="text-xs text-[var(--color-text-muted)]">Template by</p>
              <h2 className="font-display text-xl font-bold">{template.creatorName}</h2>
              <p className="text-[13px] text-[var(--color-text-muted)]">@{template.creator}</p>
              <p className="mt-2 max-w-2xl text-sm text-[var(--color-text-secondary)]">Creator focused on polished, practical portfolio templates for the Portify community.</p>
            </div>
            <Button variant="outline" onClick={() => (window.location.href = `/creators/${template.creator}`)}>View profile</Button>
          </div>
        </section>

        <section id="reviews" className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex items-center justify-between">
            <h2 className="text-h2">Reviews <span className="text-[var(--color-text-muted)]">({template.reviews})</span></h2>
            <Button variant="outline">Write a review</Button>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-[260px_1fr]">
            <div>
              <div className="font-display text-[56px] font-extrabold leading-none">{template.rating}</div>
              <div className="mt-2 flex text-[var(--color-warning)]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">Based on {template.reviews} reviews</p>
            </div>
            <div className="grid gap-2">{[18, 10, 3, 1, 0].map((count, index) => <div key={index} className="grid grid-cols-[42px_1fr_28px] items-center gap-3 text-sm text-[var(--color-text-muted)]"><span>{5 - index} ★</span><span className="h-2 rounded-full bg-[var(--color-bg-tertiary)]"><motion.span initial={{ width: 0 }} whileInView={{ width: `${Math.max(4, (count / 18) * 100)}%` }} className="block h-2 rounded-full bg-[var(--color-warning)]" /></span><span>{count}</span></div>)}</div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2">{Array.from({ length: 6 }).map((_, index) => <motion.article key={index} initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: index * 0.05 }} className="rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-xs"><div className="flex justify-between gap-4"><div><b className="text-sm">Reviewer {index + 1}</b><p className="text-[13px] text-[var(--color-text-muted)]">@portify_user</p></div><span className="text-xs text-[var(--color-text-muted)]">May 2026</span></div><p className="mt-4 text-sm leading-6 text-[var(--color-text-secondary)]">Clean design, easy to adapt, and the preview felt very close to the downloaded output.</p><button onClick={() => setHelpful((state) => ({ ...state, [index]: !state[index] }))} className={`mt-4 flex items-center gap-2 text-xs transition ${helpful[index] ? "text-[var(--color-primary)]" : "text-[var(--color-text-muted)]"}`}><ThumbsUp className="h-3.5 w-3.5" /> Helpful? {helpful[index] ? 13 : 12}</button></motion.article>)}</div>
          <div className="mt-8 flex justify-center"><Button variant="outline">Load more reviews</Button></div>
        </section>

        <section className="bg-[var(--color-bg-secondary)] py-14">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-h2">You might also like</h2>
            <p className="mt-2 text-[var(--color-text-muted)]">Templates from the same category</p>
            <div className="scrollbar-none mt-6 flex snap-x gap-4 overflow-x-auto">{suggested.map((item) => <div key={item.slug} className="w-[280px] shrink-0 snap-start"><TemplateCard template={item} onPreview={() => window.history.pushState({}, "", `/templates/${item.slug}`)} /></div>)}</div>
            <Button variant="outline" className="mt-8 w-full" onClick={() => (window.location.href = "/templates")}>Browse all templates <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </section>

        <section className="bg-[linear-gradient(135deg,var(--color-primary-light)_0%,#f0f9ff_100%)] px-6 py-20 text-center">
          <h2 className="text-h2">Ready to use this template?</h2>
          <p className="mt-3 text-[var(--color-text-muted)]">Create your portfolio in minutes - free to start</p>
          <Button size="xl" pill className="mt-7" loading={status === "loading"} onClick={useTemplate}>Use {template.name} <ArrowRight className="h-4 w-4" /></Button>
          <p className="mt-4 text-[13px] text-[var(--color-text-muted)]">No credit card required · Download HTML · Host anywhere</p>
        </section>

        <Modal open={authPrompt} onClose={() => setAuthPrompt(false)} title="Create your free account" size="sm">
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">Sign up to save this template and start building your portfolio.</p>
          <div className="mt-6 flex gap-3">
            <Button onClick={() => (window.location.href = `/auth/signup?template=${template.slug}`)}>Sign up free</Button>
            <Button variant="outline" onClick={() => setAuthPrompt(false)}>Keep browsing</Button>
          </div>
        </Modal>

        <Modal open={reusePrompt} onClose={() => setReusePrompt(false)} title="Use saved portfolio info?" size="sm">
          <p className="text-sm leading-6 text-[var(--color-text-secondary)]">You already added your portfolio information before. Use it with this template, edit it first, or start fresh.</p>
          <div className="mt-6 grid gap-3">
            <Button onClick={usePreviousInfo}>Use previous info</Button>
            <Button variant="outline" onClick={editPreviousInfo}>Edit previous info</Button>
            <Button variant="ghost" onClick={addNewInfo}>Add new info</Button>
          </div>
        </Modal>
      </motion.div>
    </AnimatePresence>
  );
}

function TemplateShot({ template, shot, compact }: { template: Template; shot: string | number; compact?: boolean }) {
  if (typeof shot === "string") {
    return <Image src={shot} alt={`${template.name} screenshot`} width={1200} height={800} unoptimized className="h-full w-full object-cover" />;
  }
  return <TemplateArtwork template={template} compact={compact} />;
}

function readPreviousInfo() {
  for (const key of ["portify_create_final", "portify_form_data"]) {
    const raw = window.localStorage.getItem(key);
    if (!raw) continue;
    try {
      const data = JSON.parse(raw);
      if (data && typeof data === "object" && (data.name || data.email || data.bio)) return data as Record<string, unknown>;
    } catch {
      continue;
    }
  }
  return null;
}

function normalizePreviousInfo(info: Record<string, unknown>, templateSlug: string) {
  const role = String(info.role || info.jobTitle || "");
  const accent = String(info.accent || info.accentColor || "#6366f1");
  const hire = Boolean(info.hire ?? info.availableForHire);
  const badge = Boolean(info.badge ?? info.showBadge ?? true);
  return {
    ...info,
    role,
    jobTitle: role,
    accent,
    accentColor: accent,
    hire,
    availableForHire: hire,
    badge,
    showBadge: badge,
    template: templateSlug,
    templateId: templateSlug
  };
}

function FeatureItem({ name, description }: { name: string; description: string }) {
  return (
    <div className="group flex gap-3 border-b border-[var(--color-border)] py-4 transition hover:bg-[var(--color-bg-secondary)] hover:pl-3">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[var(--color-primary)] text-white"><CheckCircle className="h-4 w-4" /></span>
      <div><h3 className="text-sm font-semibold">{name}</h3><p className="mt-1 text-[13px] text-[var(--color-text-muted)]">{description}</p></div>
    </div>
  );
}
