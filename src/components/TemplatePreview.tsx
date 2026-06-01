"use client";

import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";
import { Template } from "@/lib/templates";

export function TemplateArtwork({ template, compact = false }: { template: Template; compact?: boolean }) {
  if (template.previewImage) {
    return (
      <Image
        src={template.previewImage}
        alt={`${template.name} preview`}
        width={1200}
        height={800}
        unoptimized
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div className="h-full w-full bg-white" style={{ ["--accent" as string]: template.colors[1], ["--ink" as string]: template.colors[0], ["--wash" as string]: template.colors[2] }}>
      <div className="flex h-full flex-col">
        <div className="flex h-10 items-center gap-1.5 border-b border-black/5 px-4">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </div>
        <div className="grid flex-1 grid-cols-[0.9fr_1.1fr] gap-4 p-5">
          <div>
            <div className="h-16 w-16 rounded-2xl bg-[var(--accent)]" />
            <div className="mt-5 h-4 w-32 rounded-full bg-[var(--ink)]" />
            <div className="mt-3 h-2.5 w-40 rounded-full bg-slate-200" />
            <div className="mt-2 h-2.5 w-28 rounded-full bg-slate-200" />
            {!compact ? <button className="mt-5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white">Contact</button> : null}
          </div>
          <div className="grid gap-3">
            <div className="rounded-xl bg-[var(--wash)] p-3">
              <div className="h-3 w-20 rounded-full bg-slate-300" />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="h-14 rounded-lg bg-white" />
                <div className="h-14 rounded-lg bg-white" />
              </div>
            </div>
            <div className="rounded-xl border border-slate-100 p-3">
              <div className="h-3 w-24 rounded-full bg-slate-200" />
              <div className="mt-3 h-20 rounded-lg bg-slate-100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TemplateCard({ template, onPreview }: { template: Template; onPreview: () => void }) {
  return (
    <button onClick={onPreview} className="group overflow-hidden rounded-xl border border-[var(--color-border)] bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary-border)] hover:shadow-lg">
      <div className="relative h-[220px] overflow-hidden bg-[var(--color-bg-secondary)]">
        <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
          <TemplateArtwork template={template} compact />
        </div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition group-hover:bg-black/40 group-hover:opacity-100">
          <span className="rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-primary)] hover:text-white">Preview template</span>
        </div>
        <span className={`absolute left-2.5 top-2.5 rounded-full border px-2 py-1 text-[11px] font-semibold ${template.free ? "border-emerald-200 bg-[var(--color-success-light)] text-[var(--color-success)]" : "border-[var(--color-primary-border)] bg-[var(--color-primary-light)] text-[var(--color-primary)]"}`}>
          {template.free ? "FREE" : "PRO"}
        </span>
        {template.popular ? <span className="absolute -right-7 top-4 w-[90px] rotate-45 bg-[var(--color-primary)] py-1 text-center text-[10px] font-bold text-white">POPULAR</span> : null}
      </div>
      <div className="p-[18px]">
        <h3 className="text-[15px] font-semibold text-[var(--color-text-primary)]">{template.name}</h3>
        <p className="mt-2 flex items-center gap-2 text-[13px] text-[var(--color-text-muted)]">
          <span className="h-[18px] w-[18px] rounded-full bg-[var(--color-primary-light)]" />
          by {template.creator}
        </p>
        <p className="mt-2 text-[13px] leading-5 text-[var(--color-text-muted)]">{template.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="flex items-center gap-1 text-[13px] text-[var(--color-text-muted)]">
            <Star className="h-3.5 w-3.5 fill-[var(--color-warning)] text-[var(--color-warning)]" />
            {template.rating} ({template.reviews})
          </span>
          <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--color-primary)]">
            Use template <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </button>
  );
}
