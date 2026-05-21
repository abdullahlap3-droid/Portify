"use client";

import * as React from "react";
import { Navbar } from "@/components/Navbar";
import { TemplatePreviewModal } from "@/components/TemplatePreviewModal";
import { getTemplate } from "@/lib/templates";

export default function TemplateSlugPage({ params }: { params: { slug: string } }) {
  const template = getTemplate(params.slug) ?? null;
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)]" />
      <TemplatePreviewModal template={template} onClose={() => (window.location.href = "/templates")} />
    </>
  );
}
