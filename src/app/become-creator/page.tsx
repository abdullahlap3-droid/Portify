"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ShieldCheck, Upload } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export default function BecomeCreatorPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [returnUrl, setReturnUrl] = React.useState("/creator/dashboard");
  const [form, setForm] = React.useState({
    displayName: "",
    creatorType: "",
    experience: "",
    portfolioUrl: "",
    background: ""
  });
  const canSubmit = Boolean(form.displayName && form.creatorType && form.experience && form.background.length >= 40);

  React.useEffect(() => {
    setReturnUrl(new URLSearchParams(window.location.search).get("returnUrl") || "/creator/dashboard");
  }, []);

  async function becomeCreator() {
    setLoading(true);
    setError("");
    const response = await fetch("/api/creator/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    if (!response.ok) {
      setError("We could not enable creator access. Please log in and try again.");
      setLoading(false);
      return;
    }
    router.refresh();
    router.push(returnUrl);
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)] px-6 py-12">
        <section className="mx-auto max-w-3xl rounded-xl border border-[var(--color-border)] bg-white p-8 shadow-sm">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[var(--color-primary-light)] text-[var(--color-primary)]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <h1 className="mt-5 text-h1">Creator access</h1>
          <p className="mt-3 max-w-2xl text-[var(--color-text-secondary)]">Tell us a little about your seller background. You only do this once, then creator tools stay unlocked on your same account.</p>
          <div className="mt-7 grid gap-3 text-sm text-[var(--color-text-secondary)]">
            {["Upload templates for review", "Manage your template listings", "Keep portfolio-building tools separate from creator tools"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4">
            <Input label="Creator / seller name" value={form.displayName} onChange={(event) => setForm((state) => ({ ...state, displayName: event.target.value }))} />
            <Input label="What do you create?" placeholder="Portfolio templates, UI kits, web sections..." value={form.creatorType} onChange={(event) => setForm((state) => ({ ...state, creatorType: event.target.value }))} />
            <Input label="Experience" placeholder="e.g. 2 years frontend design experience" value={form.experience} onChange={(event) => setForm((state) => ({ ...state, experience: event.target.value }))} />
            <Input label="Portfolio or social link" placeholder="https://..." value={form.portfolioUrl} onChange={(event) => setForm((state) => ({ ...state, portfolioUrl: event.target.value }))} />
            <Textarea label="Creator background" placeholder="Tell buyers why your templates are useful and what quality standard you follow." value={form.background} onChange={(event) => setForm((state) => ({ ...state, background: event.target.value }))} className="min-h-[130px]" />
          </div>
          {error ? <p className="mt-5 text-sm font-medium text-[var(--color-error)]">{error}</p> : null}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button loading={loading} disabled={!canSubmit} leftIcon={<Upload className="h-4 w-4" />} onClick={becomeCreator}>
              Confirm creator access
            </Button>
            <Button variant="outline" onClick={() => router.push("/dashboard")}>
              Stay as portfolio builder
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}
