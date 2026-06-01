import Link from "next/link";
import { Download, Eye, Plus, Upload } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await auth();
  const portfolios = session?.user?.id
    ? await prisma.portfolio.findMany({
        where: { userId: session.user.id },
        orderBy: { updatedAt: "desc" },
        select: { id: true, slug: true, views: true, isPublished: true, updatedAt: true, data: true }
      })
    : [];

  const totalViews = portfolios.reduce((sum, portfolio) => sum + portfolio.views, 0);
  const creatorTemplates = session?.user?.id
    ? await prisma.template.findMany({
        where: { creatorId: session.user.id },
        select: { status: true, usageCount: true }
      })
    : [];
  const isCreator = session?.user?.role === "CREATOR";

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)] px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <p className="text-[13px] text-[var(--color-text-muted)]">Home / Dashboard</p>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <h1 className="text-h1">My Portfolios</h1>
            <Link href="/templates" className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[var(--color-primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-hover)]">
              <Plus className="h-4 w-4" />
              Choose template
            </Link>
          </div>

          <section className="mt-8 rounded-xl border border-[var(--color-border)] bg-white p-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-primary)]">{isCreator ? "Creator tools" : "Seller access"}</p>
                <h2 className="mt-2 text-h3">{isCreator ? "Template seller dashboard" : "Want to upload templates?"}</h2>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                  {isCreator ? "Track your uploaded templates from the same account UI." : "Apply once with your background and creator details. After approval you keep the same dashboard plus seller stats."}
                </p>
              </div>
              <Link href={isCreator ? "/creator/upload" : "/become-creator"} className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[var(--color-border-strong)] px-5 text-sm font-semibold hover:bg-[var(--color-bg-secondary)]">
                <Upload className="h-4 w-4" />
                {isCreator ? "Upload template" : "Apply as creator"}
              </Link>
            </div>
            {isCreator ? (
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <MiniStat label="Templates" value={creatorTemplates.length} />
                <MiniStat label="Downloads" value={creatorTemplates.reduce((sum, template) => sum + template.usageCount, 0)} />
                <MiniStat label="Approved" value={creatorTemplates.filter((template) => template.status === "APPROVED").length} />
              </div>
            ) : null}
          </section>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Total Portfolios", portfolios.length],
              ["Total Views", totalViews],
              ["Published", portfolios.filter((portfolio) => portfolio.isPublished).length]
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-[var(--color-border)] bg-white p-6">
                <div className="font-display text-3xl font-bold">{value}</div>
                <p className="text-sm text-[var(--color-text-muted)]">{label}</p>
              </div>
            ))}
          </div>

          {portfolios.length ? (
            <div className="mt-8 overflow-hidden rounded-xl border border-[var(--color-border)] bg-white">
              <div className="grid grid-cols-[1fr_120px_130px_170px] gap-4 bg-[var(--color-bg-secondary)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.05em] text-[var(--color-text-muted)] max-md:hidden">
                <span>Portfolio</span>
                <span>Status</span>
                <span>Views</span>
                <span>Actions</span>
              </div>
              {portfolios.map((portfolio) => {
                const data = portfolio.data as { name?: string; role?: string };
                return (
                  <article key={portfolio.id} className="grid gap-4 border-t border-[var(--color-border)] px-5 py-4 md:grid-cols-[1fr_120px_130px_170px] md:items-center">
                    <div>
                      <h2 className="font-semibold">{data.name || portfolio.slug}</h2>
                      <p className="mt-1 text-sm text-[var(--color-text-muted)]">portify.pk/{portfolio.slug}</p>
                      <p className="mt-1 text-xs text-[var(--color-text-subtle)]">Updated {portfolio.updatedAt.toLocaleDateString()}</p>
                    </div>
                    <span className="w-fit rounded-full bg-[var(--color-success-light)] px-2 py-1 text-xs font-medium text-[var(--color-success)]">
                      {portfolio.isPublished ? "Published" : "Draft"}
                    </span>
                    <span className="text-sm text-[var(--color-text-secondary)]">{portfolio.views}</span>
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/preview/${portfolio.id}`} className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--color-border-strong)] px-3 text-sm font-medium hover:bg-[var(--color-bg-secondary)]">
                        <Eye className="h-3.5 w-3.5" />
                        Preview
                      </Link>
                      <a href={`/api/portfolios/${portfolio.id}?download=1`} className="inline-flex h-9 items-center gap-2 rounded-md bg-[var(--color-primary)] px-3 text-sm font-medium text-white hover:bg-[var(--color-primary-hover)]">
                        <Download className="h-3.5 w-3.5" />
                        HTML
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-[var(--color-border)] bg-white p-12 text-center">
              <h2 className="text-h3">You have not created a portfolio yet</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-text-muted)]">Create your first portfolio and it will appear here. No fake stats, no demo cards.</p>
              <Button className="mt-5" leftIcon={<Plus className="h-4 w-4" />}>
                <Link href="/templates">Choose a template</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
      <div className="font-display text-2xl font-bold">{value}</div>
      <p className="text-xs text-[var(--color-text-muted)]">{label}</p>
    </div>
  );
}
