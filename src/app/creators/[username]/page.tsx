"use client";

import * as React from "react";
import { Share2, CheckCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TemplateCard } from "@/components/TemplatePreview";
import { TemplatePreviewModal } from "@/components/TemplatePreviewModal";
import { Button } from "@/components/ui/Button";
import { Template, templates } from "@/lib/templates";

export default function CreatorProfilePage({ params }: { params: { username: string } }) {
  const creatorTemplates = templates.filter((template) => template.creator === params.username);
  const first = creatorTemplates[0] ?? templates[0];
  const [tab, setTab] = React.useState("Templates");
  const [following, setFollowing] = React.useState(false);
  const [preview, setPreview] = React.useState<Template | null>(null);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)]">
        <header className="border-b border-[var(--color-border)] bg-white">
          <div className="h-[200px] bg-[linear-gradient(135deg,#eef2ff_0%,#e0e7ff_100%)]" />
          <div className="mx-auto max-w-5xl px-6 pb-8">
            <div className="-mt-[52px] flex flex-col gap-5 md:flex-row md:items-end">
              <span className="h-[104px] w-[104px] rounded-full border-4 border-white bg-[var(--color-primary-light)] shadow-md" />
              <div className="flex-1 md:pt-[60px]">
                <h1 className="font-display text-2xl font-bold">{first.creatorName}</h1>
                <p className="text-[15px] text-[var(--color-text-muted)]">@{params.username}</p>
                <p className="mt-2 max-w-xl text-sm text-[var(--color-text-secondary)]">Creator of clean, production-minded Portify templates for professionals and students.</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-blue-600"><CheckCircle className="h-3 w-3" /> Verified</span>
                  <span className="rounded-full bg-[var(--color-primary-light)] px-2 py-1 text-[var(--color-primary)]">Creator</span>
                  <span className="px-2 py-1 text-[var(--color-text-muted)]">Since Jan 2024</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant={following ? "primary" : "outline"} onClick={() => setFollowing((value) => !value)}>{following ? "Following" : "Follow"}</Button>
                <Button variant="ghost" leftIcon={<Share2 className="h-4 w-4" />}>Share profile</Button>
              </div>
            </div>
            <div className="mt-6 flex divide-x divide-[var(--color-border)]">
              {[[creatorTemplates.length, "Templates"], [creatorTemplates.reduce((sum, item) => sum + item.uses, 0).toLocaleString(), "Total downloads"], [first.rating, "Avg rating"]].map(([value, label]) => <div key={label} className="pr-7 first:pl-0 not-first:pl-7"><div className="font-display text-xl font-bold">{value}</div><div className="text-[13px] text-[var(--color-text-muted)]">{label}</div></div>)}
            </div>
            <div className="mt-8 flex gap-6 border-b border-[var(--color-border)]">
              {["Templates", "About"].map((item) => <button key={item} onClick={() => setTab(item)} className={`border-b-2 px-1 py-3 text-sm font-medium ${tab === item ? "border-[var(--color-primary)] text-[var(--color-primary)]" : "border-transparent text-[var(--color-text-muted)]"}`}>{item}{item === "Templates" ? ` (${creatorTemplates.length})` : ""}</button>)}
            </div>
          </div>
        </header>
        <section className="mx-auto max-w-5xl px-6 py-10">
          {tab === "Templates" ? creatorTemplates.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{creatorTemplates.map((template) => <TemplateCard key={template.slug} template={template} onPreview={() => setPreview(template)} />)}</div> : <div className="rounded-xl border border-[var(--color-border)] bg-white p-10 text-center">This creator hasn&apos;t uploaded any templates yet</div> : <div className="rounded-xl border border-[var(--color-border)] bg-white p-8 text-[var(--color-text-secondary)]">Long-form bio, social links, skills, and portfolio links will live here as creator profiles become editable.</div>}
        </section>
      </main>
      <TemplatePreviewModal template={preview} onClose={() => setPreview(null)} />
    </>
  );
}
