"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Upload, X } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { TemplateCard } from "@/components/TemplatePreview";
import { TemplatePreviewModal } from "@/components/TemplatePreviewModal";
import { Button } from "@/components/ui/Button";
import { CheckboxRow, RadioRow, SelectBox } from "@/components/ui/FormBits";
import { categories, Template, templates } from "@/lib/templates";

export default function TemplatesPage() {
  const [allTemplates, setAllTemplates] = React.useState<Template[]>(templates);
  const [category, setCategory] = React.useState<(typeof categories)[number]>("All");
  const [query, setQuery] = React.useState("");
  const [schemes, setSchemes] = React.useState<string[]>([]);
  const [price, setPrice] = React.useState("All");
  const [rating, setRating] = React.useState("Any rating");
  const [sort, setSort] = React.useState("Most Popular");
  const [page, setPage] = React.useState(1);
  const [loading, setLoading] = React.useState(true);
  const [preview, setPreview] = React.useState<Template | null>(null);
  const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = React.useState({ left: 0, width: 0 });

  React.useEffect(() => {
    let alive = true;
    fetch("/api/templates")
      .then((response) => response.json())
      .then((payload) => {
        if (!alive) return;
        setAllTemplates(payload.templates ?? templates);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  React.useEffect(() => {
    const node = tabRefs.current[category];
    if (node) setIndicator({ left: node.offsetLeft, width: node.offsetWidth });
  }, [category]);

  const filtered = React.useMemo(() => {
    let result = allTemplates.filter((template) => {
      const matchesCategory = category === "All" || template.category === category;
      const matchesQuery = [template.name, template.description, template.creator, template.tags.join(" ")].join(" ").toLowerCase().includes(query.toLowerCase());
      const matchesScheme = schemes.length === 0 || schemes.includes(template.colorScheme);
      const matchesPrice = price === "All" || (price === "Free only" ? template.free : !template.free);
      const matchesRating = rating === "Any rating" || Number(template.rating) >= Number(rating[0]);
      return matchesCategory && matchesQuery && matchesScheme && matchesPrice && matchesRating;
    });
    result = [...result].sort((a, b) => {
      if (sort === "Newest") return a.slug.localeCompare(b.slug);
      if (sort === "Highest Rated") return Number(b.rating) - Number(a.rating);
      if (sort === "Most Used") return b.uses - a.uses;
      return Number(b.popular) - Number(a.popular) || b.uses - a.uses;
    });
    return result;
  }, [allTemplates, category, query, schemes, price, rating, sort]);

  const anyFilter = category !== "All" || query || schemes.length > 0 || price !== "All" || rating !== "Any rating";
  const pageItems = filtered.slice((page - 1) * 6, page * 6);
  const totalPages = Math.max(1, Math.ceil(filtered.length / 6));
  const reset = () => {
    setCategory("All");
    setQuery("");
    setSchemes([]);
    setPrice("All");
    setRating("Any rating");
    setSort("Most Popular");
    setPage(1);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)]">
        <header className="border-b border-[var(--color-border)] bg-white pt-12">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-[13px] text-[var(--color-text-muted)]">
              <Link href="/" className="hover:text-[var(--color-primary)]">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-[var(--color-text-secondary)]">Templates</span>
            </div>
            <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <h1 className="text-h1">Browse Templates</h1>
                <p className="mt-2 text-base text-[var(--color-text-muted)]">Professional portfolio templates built by our community</p>
              </div>
              <Button leftIcon={<Upload className="h-4 w-4" />} onClick={() => (window.location.href = "/creator/upload")}>Upload your template</Button>
            </div>
            <div className="scrollbar-none relative mt-8 flex overflow-x-auto">
              {categories.map((item) => (
                <button
                  key={item}
                  ref={(node) => {
                    tabRefs.current[item] = node;
                  }}
                  onClick={() => {
                    setCategory(item);
                    setPage(1);
                  }}
                  className={`shrink-0 border-b-2 px-5 py-2.5 text-sm font-medium transition ${category === item ? "border-transparent text-[var(--color-primary)]" : "border-transparent text-[var(--color-text-muted)] hover:border-[var(--color-border)] hover:text-[var(--color-text-secondary)]"}`}
                >
                  {item}
                </button>
              ))}
              <span className="absolute bottom-0 h-0.5 bg-[var(--color-primary)] transition-all duration-300" style={{ left: indicator.left, width: indicator.width }} />
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-6xl gap-7 px-6 py-10">
          <aside className="sticky top-20 hidden h-fit w-60 shrink-0 rounded-xl border border-[var(--color-border)] bg-white p-6 lg:block">
            <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">Filters</p>
            <FilterGroup title="Color Scheme">
              {["Light", "Dark", "Colorful"].map((scheme) => (
                <CheckboxRow key={scheme} label={scheme} checked={schemes.includes(scheme)} onChange={(checked) => setSchemes((state) => checked ? [...state, scheme] : state.filter((item) => item !== scheme))} />
              ))}
            </FilterGroup>
            <FilterGroup title="Price">
              {["All", "Free only", "Paid"].map((item) => <RadioRow key={item} label={item} checked={price === item} onChange={() => setPrice(item)} />)}
            </FilterGroup>
            <FilterGroup title="Rating">
              {["4★ & above", "3★ & above", "Any rating"].map((item) => <RadioRow key={item} label={item} checked={rating === item} onChange={() => setRating(item)} />)}
            </FilterGroup>
            <FilterGroup title="Sort by">
              <SelectBox value={sort} onChange={setSort} options={["Most Popular", "Newest", "Highest Rated", "Most Used"]} />
            </FilterGroup>
            <AnimatePresence>
              {anyFilter ? (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 36 }} exit={{ opacity: 0, height: 0 }} className="mt-5 overflow-hidden">
                  <Button variant="ghost" className="w-full text-[13px]" onClick={reset}>Clear all filters</Button>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </aside>

          <section className="min-w-0 flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search templates..." className="h-12 w-full rounded-full border-[1.5px] border-[var(--color-border)] bg-white pl-12 pr-12 text-[15px] outline-none transition focus:border-[var(--color-primary)] focus:shadow-focus" />
              {query ? <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] transition hover:text-[var(--color-text-primary)]"><X className="h-4 w-4" /></button> : null}
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[var(--color-text-muted)]">{filtered.length} templates</p>
              <div className="flex flex-wrap gap-2">
                {schemes.map((scheme) => <FilterPill key={scheme} label={scheme} onRemove={() => setSchemes((state) => state.filter((item) => item !== scheme))} />)}
                {category !== "All" ? <FilterPill label={category} onRemove={() => setCategory("All")} /> : null}
                {price !== "All" ? <FilterPill label={price} onRemove={() => setPrice("All")} /> : null}
              </div>
            </div>
            {loading ? <SkeletonGrid /> : pageItems.length ? (
              <div id="template-grid" className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {pageItems.map((template) => <TemplateCard key={template.slug} template={template} onPreview={() => setPreview(template)} />)}
              </div>
            ) : (
              <motion.div initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="py-20 text-center">
                <svg viewBox="0 0 120 100" className="mx-auto h-24 w-24"><path d="M18 28h33l8 10h43v42a8 8 0 0 1-8 8H26a8 8 0 0 1-8-8z" fill="#eef2ff" stroke="#c7d2fe" strokeWidth="3" /></svg>
                <h2 className="mt-4 text-h3">No templates match your filters</h2>
                <p className="mt-2 text-[var(--color-text-muted)]">Try adjusting your search or filters</p>
                <Button variant="outline" className="mt-6" onClick={reset}>Clear all filters</Button>
              </motion.div>
            )}
            <div className="mt-10 flex justify-center gap-2">
              <Button variant="outline" disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>Prev</Button>
              {Array.from({ length: totalPages }).map((_, index) => <button key={index} onClick={() => { setPage(index + 1); document.getElementById("template-grid")?.scrollIntoView({ behavior: "smooth" }); }} className={`h-10 w-10 rounded-md text-sm transition ${page === index + 1 ? "bg-[var(--color-primary)] text-white" : "hover:bg-white"}`}>{index + 1}</button>)}
              <Button variant="outline" disabled={page === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))}>Next</Button>
            </div>
          </section>
        </div>
      </main>
      <TemplatePreviewModal template={preview} onClose={() => setPreview(null)} />
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="mt-5"><p className="mb-2 text-xs font-semibold uppercase text-[var(--color-text-muted)]">{title}</p>{children}</div>;
}

function FilterPill({ label, onRemove }: { label: string; onRemove: () => void }) {
  return <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="inline-flex items-center gap-1 rounded-full border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] px-2.5 py-1 text-xs text-[var(--color-primary)]">{label}<button onClick={onRemove}><X className="h-3 w-3" /></button></motion.span>;
}

function SkeletonGrid() {
  return <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }).map((_, index) => <div key={index} className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white"><div className="skeleton h-[220px]" /><div className="space-y-3 p-5"><div className="skeleton h-4 w-2/3 rounded-full" /><div className="skeleton h-3 w-full rounded-full" /><div className="skeleton h-3 w-4/5 rounded-full" /></div></div>)}</div>;
}
