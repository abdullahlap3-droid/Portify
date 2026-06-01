import Link from "next/link";
import { ArrowUp, Star, Upload } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function CreatorDashboardPage() {
  const session = await auth();
  const templates = session?.user?.id
    ? await prisma.template.findMany({
        where: { creatorId: session.user.id },
        orderBy: { updatedAt: "desc" },
        select: { id: true, name: true, slug: true, status: true, usageCount: true, rating: true, updatedAt: true }
      })
    : [];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)] px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h1 className="text-h1">My Templates</h1>
            <Link href="/creator/upload" className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-hover)]">
              <Upload className="h-4 w-4" />
              Upload new template
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {[
              ["Total templates", templates.length],
              ["Total downloads", templates.reduce((sum, template) => sum + template.usageCount, 0)],
              ["Approved", templates.filter((template) => template.status === "APPROVED").length],
              ["Pending review", templates.filter((template) => template.status === "PENDING").length]
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-[var(--color-border)] bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]"><ArrowUp className="h-5 w-5" /></span>
                <div className="mt-4 font-display text-3xl font-bold">{value}</div>
                <div className="text-sm text-[var(--color-text-muted)]">{label}</div>
              </div>
            ))}
          </div>

          {templates.length ? (
            <div className="mt-8 overflow-hidden rounded-xl border border-[var(--color-border)] bg-white">
              <div className="grid grid-cols-[1fr_120px_120px_100px] bg-[var(--color-bg-secondary)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-text-muted)] max-md:hidden">
                <span>Name</span><span>Status</span><span>Downloads</span><span>Rating</span>
              </div>
              {templates.map((template) => (
                <div key={template.id} className="grid gap-3 border-t border-[var(--color-border)] px-5 py-4 text-sm md:grid-cols-[1fr_120px_120px_100px] md:items-center">
                  <div>
                    <b>{template.name}</b>
                    <p className="mt-1 text-xs text-[var(--color-text-muted)]">/{template.slug}</p>
                  </div>
                  <span className="w-fit rounded-full bg-[var(--color-primary-light)] px-2 py-1 text-xs text-[var(--color-primary)]">{template.status}</span>
                  <span>{template.usageCount}</span>
                  <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-[var(--color-warning)] text-[var(--color-warning)]" />{template.rating.toFixed(1)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-[var(--color-border)] bg-white p-12 text-center">
              <h2 className="text-h3">No templates uploaded yet</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-text-muted)]">Creator stats will appear after you upload templates. This page no longer shows demo downloads or fake ratings.</p>
              <Link href="/creator/upload" className="mt-5 inline-flex h-11 items-center justify-center rounded-md bg-[var(--color-primary)] px-5 text-sm font-semibold text-white">Upload your first template</Link>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
