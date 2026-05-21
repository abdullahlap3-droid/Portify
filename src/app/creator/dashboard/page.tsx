"use client";

import * as React from "react";
import { ArrowUp, MoreHorizontal, Star, Upload } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TemplateArtwork } from "@/components/TemplatePreview";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { templates } from "@/lib/templates";

export default function CreatorDashboardPage() {
  const [menu, setMenu] = React.useState<string | null>(null);
  const [deleteSlug, setDeleteSlug] = React.useState<string | null>(null);
  const mine = templates.slice(0, 4);
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)] px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <h1 className="text-h1">My Templates</h1>
            <Button leftIcon={<Upload className="h-4 w-4" />} onClick={() => (window.location.href = "/creator/upload")}>Upload new template</Button>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {["Total templates", "Total downloads", "Avg rating", "This month's downloads"].map((label, index) => <div key={label} className="rounded-xl border border-[var(--color-border)] bg-white p-6"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]"><ArrowUp className="h-5 w-5" /></span><div className="mt-4 font-display text-3xl font-bold">{[mine.length, "3.2k", "4.8", "412"][index]}</div><div className="text-sm text-[var(--color-text-muted)]">{label}</div><p className="mt-2 text-xs text-[var(--color-success)]">+12% this month</p></div>)}
          </div>
          <div className="mt-8 overflow-hidden rounded-xl border border-[var(--color-border)] bg-white">
            <div className="grid grid-cols-[110px_1fr_110px_110px_90px_70px] bg-[var(--color-bg-secondary)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-text-muted)]">
              <span>Thumbnail</span><span>Name</span><span>Status</span><span>Downloads</span><span>Rating</span><span>Actions</span>
            </div>
            {mine.map((template, index) => <div key={template.slug} className="grid h-[72px] grid-cols-[110px_1fr_110px_110px_90px_70px] items-center border-t border-[var(--color-border)] px-5 text-sm transition hover:bg-[var(--color-bg-secondary)]"><div className="h-12 w-20 overflow-hidden rounded-md"><TemplateArtwork template={template} compact /></div><b className="truncate">{template.name}</b><span className={`w-fit rounded-full px-2 py-1 text-xs ${index === 0 ? "bg-[var(--color-success-light)] text-[var(--color-success)]" : index === 1 ? "bg-[var(--color-warning-light)] text-[var(--color-warning)]" : "bg-[var(--color-error-light)] text-[var(--color-error)]"}`}>{index === 0 ? "APPROVED" : index === 1 ? "PENDING" : "REJECTED"}</span><span>{template.uses}</span><span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-[var(--color-warning)] text-[var(--color-warning)]" />{template.rating}</span><div className="relative"><button onClick={() => setMenu(menu === template.slug ? null : template.slug)} className="rounded-md p-2 hover:bg-white"><MoreHorizontal className="h-5 w-5" /></button>{menu === template.slug ? <div className="absolute right-0 top-9 z-10 w-40 rounded-lg border border-[var(--color-border)] bg-white py-2 shadow-xl"><button className="block w-full px-4 py-2 text-left text-sm hover:bg-[var(--color-bg-secondary)]">Edit details</button><button className="block w-full px-4 py-2 text-left text-sm hover:bg-[var(--color-bg-secondary)]">View public page</button><button onClick={() => setDeleteSlug(template.slug)} className="block w-full px-4 py-2 text-left text-sm text-[var(--color-error)] hover:bg-[var(--color-error-light)]">Delete template</button></div> : null}</div></div>)}
          </div>
        </div>
      </main>
      <Modal open={Boolean(deleteSlug)} onClose={() => setDeleteSlug(null)} title="Delete template?" size="sm">
        <p className="text-sm text-[var(--color-text-secondary)]">This action is permanent in a real dashboard. For now this mock confirms the flow.</p>
        <div className="mt-6 flex gap-3"><Button variant="danger" onClick={() => setDeleteSlug(null)}>Delete</Button><Button variant="outline" onClick={() => setDeleteSlug(null)}>Cancel</Button></div>
      </Modal>
    </>
  );
}
