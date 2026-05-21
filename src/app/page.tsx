"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, FileText, Layout as LayoutIcon } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TemplateArtwork, TemplateCard } from "@/components/TemplatePreview";
import { TemplatePreviewModal } from "@/components/TemplatePreviewModal";
import { Button } from "@/components/ui/Button";
import { templates } from "@/lib/templates";

const words = ["Your", "portfolio.", "Built", "in", "60", "seconds."];
const steps = [
  { number: "01", icon: FileText, title: "Fill the form", description: "Answer a few simple questions about yourself, your work, and your contact info. Takes about 3 minutes.", tag: "~3 minutes" },
  { number: "02", icon: LayoutIcon, title: "Pick your style", description: "Browse professional templates. Preview any template full-screen before choosing.", tag: "8 templates" },
  { number: "03", icon: Download, title: "Download & launch", description: "Get a single HTML file with everything embedded. Host it free in minutes.", tag: "Free hosting options" }
];

export default function HomePage() {
  const [preview, setPreview] = React.useState<(typeof templates)[number] | null>(null);

  return (
    <>
      <Navbar />
      <main>
        <section className="relative flex min-h-[calc(100vh-64px)] items-center justify-center overflow-hidden bg-white">
          <div className="portify-grid absolute inset-0 opacity-70" />
          <div className="absolute inset-x-0 top-0 h-64 bg-[linear-gradient(180deg,#eef2ff_0%,rgba(255,255,255,0)_100%)] opacity-70" />
          <div className="relative mx-auto max-w-[760px] px-6 text-center">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1, duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }} className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--color-primary)]">
              <span>+</span>
              Free to use - no account needed for preview
              <span className="relative h-2 w-2 rounded-full bg-[var(--color-primary)]">
                <span className="absolute inset-0 animate-[ping-dot_1.5s_infinite] rounded-full border border-[var(--color-primary)]" />
              </span>
            </motion.div>
            <h1 className="mt-7 text-display text-[var(--color-text-primary)]">
              <span className="block">
                {words.slice(0, 2).map((word, index) => (
                  <motion.span key={word} className="mr-3 inline-block" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.25 + index * 0.1, duration: 0.45, ease: "easeOut" }}>
                    {word}
                  </motion.span>
                ))}
              </span>
              <span className="block">
                {words.slice(2).map((word, index) => (
                  <motion.span key={word} className={`mr-3 inline-block ${index >= 2 ? "relative text-[var(--color-primary)]" : ""}`} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.45 + index * 0.1, duration: 0.45, ease: "easeOut" }}>
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>
            <motion.p initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.95, duration: 0.4 }} className="mx-auto mt-6 max-w-[540px] text-body-lg text-[var(--color-text-muted)]">
              Fill a simple form. Pick a template. Download your complete portfolio website - ready to host anywhere.
            </motion.p>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 1.18, duration: 0.3 }} className="mt-8 flex flex-wrap justify-center gap-3">
              <Button size="lg" pill rightIcon={<ArrowRight className="h-[18px] w-[18px] transition group-hover:translate-x-1" />} onClick={() => (window.location.href = "/auth/signup")} className="group">
                Build my portfolio
              </Button>
              <Button size="lg" pill variant="outline" onClick={() => document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" })}>
                See templates {">"}
              </Button>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.45 }} className="mt-10 flex flex-wrap items-center justify-center">
              {[["2,400+", "portfolios generated"], ["8", "templates available"], ["100% free", "to start"]].map(([value, label], index) => (
                <React.Fragment key={value}>
                  {index > 0 ? <span className="mx-6 hidden h-8 w-px bg-[var(--color-border)] sm:block" /> : null}
                  <div className="px-4 py-2">
                    <div className="font-display text-xl font-bold text-[var(--color-text-primary)]">{value}</div>
                    <div className="text-[13px] text-[var(--color-text-muted)]">{label}</div>
                  </div>
                </React.Fragment>
              ))}
            </motion.div>
            <div className="mt-9 text-[11px] text-[var(--color-text-subtle)]">Trusted by professionals from</div>
            <div className="mt-3 flex flex-wrap justify-center gap-6 text-sm font-semibold text-slate-400 grayscale transition hover:grayscale-0">
              <span>Systems Ltd</span>
              <span>Devsinc</span>
              <span>NETSOL</span>
              <span>10Pearls</span>
              <span>VentureDive</span>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="bg-[var(--color-bg-secondary)] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-[520px] text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)]">Simple process</p>
              <h2 className="mt-3 text-h2">How it works</h2>
              <p className="mt-3 text-lg text-[var(--color-text-muted)]">Three steps to your professional online presence</p>
            </div>
            <div className="relative mt-14 grid gap-6 md:grid-cols-3">
              <div className="absolute left-[17%] right-[17%] top-16 hidden border-t-2 border-dashed border-[var(--color-primary-border)] md:block" />
              {steps.map(({ number, icon: Icon, title, description, tag }, index) => (
                <motion.article key={title} initial={{ y: 40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.15, duration: 0.5 }} className="group relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-white px-7 py-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary-border)] hover:shadow-lg">
                  <span className="absolute left-5 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[13px] font-bold text-[var(--color-primary)]">{number}</span>
                  <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-[14px] bg-[var(--color-primary-light)] text-[var(--color-primary)] transition group-hover:bg-[var(--color-primary)] group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">{description}</p>
                  <span className="mt-5 inline-flex rounded-full bg-[var(--color-bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--color-text-muted)]">{tag}</span>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="templates" className="bg-white py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)]">Templates</p>
                <h2 className="mt-3 text-h2">Choose your style</h2>
                <p className="mt-3 text-lg text-[var(--color-text-muted)]">Professional designs built by our creator community</p>
              </div>
              <Link href="/templates" className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-primary)]">
                Browse all templates <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {templates.map((template) => (
                <TemplateCard key={template.name} template={template} onPreview={() => setPreview(template)} />
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Button variant="outline" size="lg" onClick={() => (window.location.href = "/templates")}>
                Browse all 8+ templates {">"}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <TemplatePreviewModal template={preview} onClose={() => setPreview(null)} />
    </>
  );
}
