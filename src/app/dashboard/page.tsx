"use client";

import { Download, Edit, Eye, Plus, Trash2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TemplateArtwork } from "@/components/TemplatePreview";
import { Button } from "@/components/ui/Button";
import { templates } from "@/lib/templates";

export default function DashboardPage() {
  const portfolios = templates.slice(0, 3);
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)] px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-[13px] text-[var(--color-text-muted)]">Home / Dashboard</p>
          <div className="mt-4 flex items-center justify-between"><h1 className="text-h1">My Portfolios</h1><Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => (window.location.href = "/create")}>Create new portfolio</Button></div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">{[["Total Portfolios", portfolios.length], ["Total Views", "1,248"], ["Downloads", "86"]].map(([label, value]) => <div key={label} className="rounded-xl border border-[var(--color-border)] bg-white p-6"><div className="font-display text-3xl font-bold">{value}</div><p className="text-sm text-[var(--color-text-muted)]">{label}</p></div>)}</div>
          {portfolios.length ? <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{portfolios.map((template) => <article key={template.slug} className="group overflow-hidden rounded-xl border border-[var(--color-border)] bg-white"><div className="relative h-40"><TemplateArtwork template={template} compact /><div className="absolute inset-0 hidden items-center justify-center gap-2 bg-black/45 group-hover:flex"><Button size="sm" variant="outline" leftIcon={<Edit className="h-3.5 w-3.5" />}>Edit</Button><Button size="sm" leftIcon={<Download className="h-3.5 w-3.5" />}>Download</Button><Button size="sm" variant="outline" leftIcon={<Eye className="h-3.5 w-3.5" />}>Preview</Button><Button size="sm" variant="danger" leftIcon={<Trash2 className="h-3.5 w-3.5" />}>Delete</Button></div></div><div className="p-4"><h2 className="text-[15px] font-semibold">portify.pk/{template.slug}</h2><span className="mt-2 inline-flex rounded-full bg-[var(--color-primary-light)] px-2 py-1 text-xs text-[var(--color-primary)]">{template.name}</span><p className="mt-3 text-xs text-[var(--color-text-muted)]">Last updated today · <Eye className="inline h-3 w-3" /> {template.uses}</p></div></article>)}</div> : <div className="mt-10 rounded-xl border border-[var(--color-border)] bg-white p-12 text-center"><h2 className="text-h3">You haven&apos;t created a portfolio yet</h2><Button className="mt-5">Create your first portfolio</Button></div>}
        </div>
      </main>
    </>
  );
}
