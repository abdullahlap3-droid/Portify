"use client";

import * as React from "react";
import Link from "next/link";
import { Check, CheckCircle, FileCode, ImagePlus, Info, Plus, UploadCloud, XCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { CheckboxRow, RadioRow, SelectBox } from "@/components/ui/FormBits";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

const suggestions = ["Animated", "Dark Mode", "Mobile-first", "Minimal", "Bold", "Colorful", "Interactive", "Scroll effects"];

export default function CreatorUploadPage() {
  const [tags, setTags] = React.useState<string[]>(["Mobile-first"]);
  const [paid, setPaid] = React.useState(false);
  const [terms, setTerms] = React.useState([false, false]);
  const [submitted, setSubmitted] = React.useState(false);
  const [files, setFiles] = React.useState<Record<string, string>>({});
  const canSubmit = terms.every(Boolean) && files.html && files.thumbnail;

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen items-center justify-center bg-[var(--color-bg-secondary)] px-6">
          <div className="max-w-xl rounded-xl border border-[var(--color-border)] bg-white p-10 text-center shadow-sm">
            <svg viewBox="0 0 80 80" className="mx-auto h-20 w-20"><circle cx="40" cy="40" r="34" fill="#ecfdf5" /><path d="M24 40.5 35 51.5 58 28" fill="none" stroke="#10b981" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <h1 className="mt-6 text-h2">Template submitted!</h1>
            <p className="mt-3 text-[var(--color-text-secondary)]">Our team will review your template within 1-2 business days. We&apos;ll email you when it&apos;s approved.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3"><Button onClick={() => (window.location.href = "/creator/dashboard")}>View my templates</Button><Button variant="outline" onClick={() => setSubmitted(false)}>Submit another</Button></div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--color-bg-secondary)] px-6 py-10">
        <div className="mx-auto max-w-[800px]">
          <p className="text-[13px] text-[var(--color-text-muted)]"><Link href="/" className="hover:text-[var(--color-primary)]">Home</Link> / Creator Dashboard / Upload Template</p>
          <h1 className="mt-5 text-h1">Upload a Template</h1>
          <p className="mt-2 text-[var(--color-text-muted)]">Share your work with the Portify community</p>
          <div className="mt-6 flex gap-2 rounded-lg border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] p-4 text-sm text-[var(--color-text-secondary)]"><Info className="h-4 w-4 shrink-0 text-[var(--color-primary)]" /> Templates are reviewed by our team before going live. Review usually takes 1-2 business days.</div>

          <form className="mt-8 grid gap-6" onSubmit={(event) => { event.preventDefault(); if (canSubmit) setSubmitted(true); }}>
            <Card title="Template Details">
              <div className="grid gap-5">
                <Input label="Template Name" placeholder="e.g. Minimal Portfolio Pro" maxLength={60} />
                <Input label="Short Description" placeholder="A clean, animated portfolio template for developers" maxLength={120} />
                <div>
                  <div className="mb-2 flex items-center gap-2"><button type="button" className="h-7 w-7 rounded-sm font-bold hover:bg-[var(--color-bg-tertiary)]">B</button><button type="button" className="h-7 w-7 rounded-sm italic hover:bg-[var(--color-bg-tertiary)]">I</button><button type="button" className="h-7 w-7 rounded-sm hover:bg-[var(--color-bg-tertiary)]">•</button><button type="button" className="h-7 w-7 rounded-sm hover:bg-[var(--color-bg-tertiary)]">1.</button></div>
                  <Textarea label="Long Description" placeholder="Describe the template, who it is for, and what sections it includes..." className="min-h-[200px]" />
                </div>
                <SelectBox value="Developer" onChange={() => undefined} options={["Developer", "Designer", "Freelancer", "Student", "Photographer", "Other"]} />
                <div>
                  <p className="mb-3 text-sm font-semibold">Color Scheme</p>
                  <div className="grid gap-3 sm:grid-cols-3">{["Light", "Dark", "Colorful"].map((item, index) => <button type="button" key={item} className={`relative rounded-md border-[1.5px] p-4 text-left text-sm transition hover:bg-[var(--color-bg-secondary)] ${index === 0 ? "border-[var(--color-primary)] bg-[var(--color-primary-light)]" : "border-[var(--color-border)]"}`}>{item}{index === 0 ? <Check className="absolute right-3 top-3 h-4 w-4 text-[var(--color-primary)]" /> : null}</button>)}</div>
                </div>
                <div>
                  <p className="mb-3 text-sm font-semibold">Tags</p>
                  <div className="flex flex-wrap gap-2">{tags.map((tag) => <span key={tag} className="inline-flex items-center gap-1 rounded-full border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] px-3 py-1 text-sm text-[var(--color-primary)]">{tag}<button type="button" onClick={() => setTags((state) => state.filter((item) => item !== tag))}>×</button></span>)}{suggestions.filter((item) => !tags.includes(item)).slice(0, 5).map((item) => <button key={item} type="button" onClick={() => setTags((state) => state.length < 10 ? [...state, item] : state)} className="rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-sm hover:border-[var(--color-primary-border)] hover:bg-[var(--color-primary-light)]">{item}</button>)}</div>
                </div>
                <div><RadioRow label="Free" checked={!paid} onChange={() => setPaid(false)} /><RadioRow label="Paid (set price)" checked={paid} onChange={() => setPaid(true)} />{paid ? <div className="mt-3 flex h-11 overflow-hidden rounded-md border-[1.5px] border-[var(--color-border)]"><span className="flex items-center bg-[var(--color-bg-secondary)] px-3 text-sm text-[var(--color-text-muted)]">PKR</span><input type="number" min={100} max={9999} placeholder="1200" className="min-w-0 flex-1 px-3 outline-none" /></div> : null}</div>
              </div>
            </Card>

            <Card title="Upload Files">
              <div className="grid gap-4">
                <UploadBox id="html" title="Upload your HTML file" subtitle="Single .html file, max 5MB" icon={<FileCode className="h-12 w-12" />} files={files} setFiles={setFiles} />
                <UploadBox id="css" title="CSS File" subtitle=".css file, optional, max 2MB" small files={files} setFiles={setFiles} />
                <UploadBox id="js" title="JS File" subtitle=".js file, optional, max 2MB" small files={files} setFiles={setFiles} />
              </div>
            </Card>

            <Card title="Images">
              <UploadBox id="thumbnail" title="Upload thumbnail (1200x800px recommended)" subtitle="This is what users see in the template browser" icon={<ImagePlus className="h-12 w-12" />} files={files} setFiles={setFiles} />
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{[0, 1, 2].map((item) => <div key={item} className="flex h-[120px] items-center justify-center rounded-md border border-dashed border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-sm text-[var(--color-text-muted)]">Screenshot</div>)}<button type="button" className="flex h-[120px] items-center justify-center rounded-md border border-dashed border-[var(--color-border)] bg-white text-[var(--color-primary)]"><Plus /></button></div>
            </Card>

            <Card title="Demo Content"><Input label="Demo URL" placeholder="https://yourname.github.io/template-demo" /></Card>
            <Card title="Terms & Submission">
              <CheckboxRow label="I confirm this template is my original work and I have the right to distribute it" checked={terms[0]} onChange={(value) => setTerms([value, terms[1]])} />
              <CheckboxRow label="I agree to Portify's Template Creator Terms of Service" checked={terms[1]} onChange={(value) => setTerms([terms[0], value])} />
              <Button size="xl" className="mt-6 w-full" disabled={!canSubmit}>Submit for review →</Button>
            </Card>
          </form>
        </div>
      </main>
    </>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-xl border border-[var(--color-border)] bg-white p-7"><h2 className="mb-5 font-display text-xl font-bold">{title}</h2>{children}</section>;
}

function UploadBox({ id, title, subtitle, icon, small, files, setFiles }: { id: string; title: string; subtitle: string; icon?: React.ReactNode; small?: boolean; files: Record<string, string>; setFiles: React.Dispatch<React.SetStateAction<Record<string, string>>> }) {
  const hasFile = files[id];
  return (
    <div className={`relative flex ${small ? "h-[120px]" : "h-[200px]"} items-center justify-center rounded-xl border-2 border-dashed ${hasFile ? "border-[var(--color-success)] bg-[var(--color-success-light)]" : "border-[var(--color-border)] bg-white"} text-center transition hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-light)]`}>
      {hasFile ? <div><CheckCircle className="mx-auto h-7 w-7 text-[var(--color-success)]" /><p className="mt-2 text-sm font-semibold">{hasFile}</p><p className="text-xs text-[var(--color-text-muted)]">234 KB</p><button type="button" onClick={() => setFiles((state) => { const next = { ...state }; delete next[id]; return next; })} className="absolute right-3 top-3 text-[var(--color-text-muted)] hover:text-[var(--color-error)]"><XCircle className="h-5 w-5" /></button></div> : <button type="button" onClick={() => setFiles((state) => ({ ...state, [id]: `${id}-template.${id === "thumbnail" ? "png" : id}` }))} className="flex flex-col items-center text-[var(--color-text-muted)]">{icon ?? <UploadCloud className="h-8 w-8" />}<span className="mt-3 text-sm font-semibold text-[var(--color-text-secondary)]">{title}</span><span className="mt-1 text-xs">{subtitle}</span></button>}
    </div>
  );
}
