"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCheck, CheckCircle2, Copy, Download, ExternalLink, Github, Globe, Lightbulb, Link2, Share2, XCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

const messages = [
  "Building your hero section...",
  "Adding your projects...",
  "Crafting your skills section...",
  "Polishing animations...",
  "Setting up your contact section...",
  "Making it mobile-friendly...",
  "Almost ready...",
  "Final touches..."
];

const checklist = [
  [20, "Personal info loaded"],
  [40, "Projects added"],
  [60, "Skills section ready"],
  [80, "Animations configured"],
  [100, "Portfolio built!"]
] as const;

type StoredData = Record<string, unknown> & { name?: string; slug?: string; templateId?: string };

export default function GeneratingPage() {
  const [data, setData] = React.useState<StoredData | null>(null);
  const [progress, setProgress] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [messageIndex, setMessageIndex] = React.useState(0);
  const [html, setHtml] = React.useState("");
  const [portfolioId, setPortfolioId] = React.useState("local");
  const [copied, setCopied] = React.useState(false);
  const [downloading, setDownloading] = React.useState(false);
  const [downloaded, setDownloaded] = React.useState(false);
  const [guide, setGuide] = React.useState<"GitHub Pages" | "Netlify" | null>(null);
  const [error, setError] = React.useState(false);

  React.useEffect(() => {
    const raw = window.localStorage.getItem("portify_form_data");
    if (!raw) {
      window.location.replace("/create");
      return;
    }
    const parsed = JSON.parse(raw) as StoredData;
    setData(parsed);
    document.body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 100, easing: "ease-out" });
  }, []);

  React.useEffect(() => {
    if (!data) return;
    const start = performance.now();
    const points = [
      [0, 0],
      [500, 15],
      [1000, 35],
      [1500, 55],
      [2000, 70],
      [2500, 82],
      [3000, 92],
      [3500, 100]
    ];
    let frame = 0;
    const tick = (time: number) => {
      const elapsed = time - start;
      const next = interpolate(points, elapsed);
      setProgress(next);
      if (elapsed < 3500) frame = requestAnimationFrame(tick);
      else {
        setProgress(100);
        fetch("/api/generate-portfolio", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ portfolioData: data, templateId: data.templateId })
        })
          .then(async (response) => {
            const payload = await response.json().catch(() => ({}));
            if (!response.ok || !payload.html) throw new Error(payload.error || "Portfolio generation failed");
            return payload;
          })
          .then((payload) => {
            setHtml(payload.html);
            setPortfolioId(payload.portfolioId);
            setDone(true);
          })
          .catch(() => setError(true));
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [data]);

  React.useEffect(() => {
    const timer = window.setInterval(() => setMessageIndex((value) => (value + 1) % messages.length), 1400);
    return () => window.clearInterval(timer);
  }, []);

  if (!data) return null;

  const slug = String(data.slug || "my-portfolio");
  const url = `portify.pk/${slug}`;
  const filename = `${slug}-portfolio.html`;

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const download = async () => {
    setDownloading(true);
    let output = html;
    if (!output) {
      const response = await fetch("/api/generate-portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ portfolioData: data, templateId: data.templateId })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.html) {
        setError(true);
        setDownloading(false);
        return;
      }
      output = payload.html;
      setHtml(output);
    }
    window.setTimeout(() => {
      const blob = new Blob([output], { type: "text/html" });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = filename;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
      setDownloading(false);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2500);
    }, 600);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-white px-6 py-16 text-center">
      <div className="absolute -right-[150px] -top-[150px] h-[500px] w-[500px] animate-[float-orb-1_10s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.07)_0%,transparent_65%)]" />
      <div className="absolute -bottom-[100px] -left-[100px] h-[500px] w-[500px] animate-[float-orb-2_12s_ease-in-out_infinite_4s] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.06)_0%,transparent_65%)]" />
      <div className="relative mx-auto w-full max-w-[560px]">
        <AnimatePresence mode="wait">
          {!done && !error ? (
            <motion.div key="loading" exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.3 }}>
              <div className="relative mx-auto mb-9 h-[120px] w-[120px]">
                <div className="absolute inset-0 animate-[spin_1s_linear_infinite] rounded-full border-[3px] border-[var(--color-primary-light)] border-t-[var(--color-primary)]" />
                <div className="absolute left-3 top-3 h-24 w-24 animate-[spin_1.5s_linear_infinite_reverse] rounded-full border-2 border-transparent border-b-[rgba(99,102,241,0.4)] border-l-[rgba(99,102,241,0.2)]" />
                <div className="absolute left-7 top-7 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-primary-light)] font-display text-2xl font-extrabold text-[var(--color-primary)]">P</div>
              </div>
              <div className="mx-auto h-1.5 max-w-[360px] overflow-hidden rounded-full bg-[var(--color-bg-tertiary)]">
                <div className="h-full rounded-full bg-[linear-gradient(90deg,#6366f1_0%,#8b5cf6_50%,#6366f1_100%)] bg-[length:200%_100%] animate-[progress-shimmer_1.5s_linear_infinite]" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-[13px] font-semibold text-[var(--color-text-muted)]">{Math.round(progress)}% complete</p>
              <div className="mt-5 min-h-7">
                <AnimatePresence mode="wait">
                  <motion.p key={messageIndex} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="text-[15px] font-medium">
                    {messages[messageIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
              <div className="mt-5 grid gap-2">
                {checklist.filter(([threshold]) => progress >= threshold).map(([, text]) => (
                  <motion.div key={text} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 0.75 }} className="flex items-center justify-center gap-2 text-[13px] text-[var(--color-text-secondary)]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-success)]" /> {text}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : error ? (
            <motion.div key="error" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
              <XCircle className="mx-auto h-24 w-24 text-[var(--color-error)]" />
              <h1 className="mt-6 text-h1">Something went wrong</h1>
              <p className="mt-3 text-[var(--color-text-muted)]">We couldn&apos;t generate your portfolio. Don&apos;t worry, your data is saved.</p>
              <div className="mt-8 flex justify-center gap-3"><Button onClick={() => location.reload()}>Try again</Button><Button variant="outline" onClick={() => downloadJson(data)}>Download data</Button></div>
            </motion.div>
          ) : (
            <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Confetti />
              <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: [0, 1.1, 1], opacity: 1 }} transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }} className="mx-auto flex h-[120px] w-[120px] items-center justify-center rounded-full bg-[linear-gradient(135deg,var(--color-success)_0%,#059669_100%)] text-white shadow-[0_8px_32px_rgba(16,185,129,0.35)]">
                <Check className="h-14 w-14" />
              </motion.div>
              <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mt-7 font-display text-[28px] font-bold">Your portfolio is ready!</motion.h1>
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="mt-2 text-[15px] text-[var(--color-text-muted)]">Download your HTML file and host it anywhere, for free.</motion.p>
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="mx-auto mt-6 flex max-w-[360px] items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 text-left">
                <Globe className="h-5 w-5 text-[var(--color-primary)]" />
                <div className="min-w-0 flex-1"><p className="text-[11px] text-[var(--color-text-muted)]">Your portfolio URL</p><p className="truncate font-display text-base font-semibold text-[var(--color-primary)]">{url}</p></div>
                <button onClick={copy} className="relative rounded-md p-2 hover:bg-[var(--color-bg-tertiary)]">{copied ? <CheckCheck className="h-4 w-4 text-[var(--color-success)]" /> : <Copy className="h-4 w-4" />}{copied ? <span className="absolute -top-8 right-0 rounded-full bg-slate-900 px-2 py-1 text-xs text-white">Copied!</span> : null}</button>
              </motion.div>
              <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }} className="mx-auto mt-5 h-[200px] max-w-[360px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 text-left shadow-lg transition hover:scale-[1.01] hover:shadow-xl">
                <div className="h-full rounded-lg bg-white p-5"><div className="h-5 w-32 rounded-full bg-[var(--color-primary)]" /><div className="mt-5 h-3 w-44 rounded-full bg-slate-200" /><div className="mt-3 h-3 w-56 rounded-full bg-slate-100" /><div className="mt-6 grid grid-cols-2 gap-3"><div className="h-16 rounded-lg bg-[var(--color-primary-light)]" /><div className="h-16 rounded-lg bg-slate-100" /></div></div>
              </motion.div>
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="mx-auto mt-6 grid max-w-[360px] gap-3">
                <Button size="xl" className="w-full bg-[linear-gradient(135deg,#6366f1_0%,#8b5cf6_100%)]" leftIcon={downloaded ? <CheckCircle2 className="h-5 w-5" /> : <Download className="h-5 w-5" />} loading={downloading} onClick={download}>{downloading ? "Preparing download..." : downloaded ? "Downloaded! ✓" : "Download HTML file"}</Button>
                <Button size="lg" variant="outline" onClick={() => window.open(`/preview/${portfolioId}`, "_blank")}>View full preview</Button>
                <p className="text-xs text-[var(--color-text-muted)]">Share</p>
                <div className="flex justify-center gap-3"><ShareButton label="W" onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`Check out my portfolio: ${url}`)}`)} /><ShareButton label="in" onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://${url}`)}`)} /><ShareButton label={<Link2 className="h-5 w-5" />} onClick={copy} /></div>
                <p className="text-sm text-[var(--color-text-muted)]">Want to make changes? <a href="/create" className="text-[var(--color-primary)] hover:underline">Edit my portfolio</a></p>
              </motion.div>
              <NextSteps onGuide={setGuide} onCopy={copy} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Modal open={Boolean(guide)} onClose={() => setGuide(null)} title={guide ? `Host on ${guide}` : ""} size="lg">
        <HostingGuide platform={guide ?? "GitHub Pages"} onDownload={download} />
      </Modal>
    </main>
  );
}

function NextSteps({ onGuide, onCopy }: { onGuide: (guide: "GitHub Pages" | "Netlify") => void; onCopy: () => void }) {
  const items = [
    { icon: Github, step: "STEP 1", title: "Host on GitHub Pages", desc: "Free forever, custom domain supported", action: "Step-by-step guide", click: () => onGuide("GitHub Pages") },
    { icon: Zap, step: "STEP 2", title: "Deploy to Netlify", desc: "Drag and drop your file, live in 30 seconds", action: "Step-by-step guide", click: () => onGuide("Netlify") },
    { icon: Share2, step: "STEP 3", title: "Share with clients", desc: "Send your portfolio URL to potential clients", action: "Copy your link", click: onCopy }
  ];
  return (
    <div className="mx-auto mt-12 max-w-[560px] overflow-hidden rounded-xl border border-[var(--color-border)] bg-white text-left shadow-sm">
      <div className="flex items-center gap-2 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-5 py-4 text-sm font-semibold"><Lightbulb className="h-4 w-4 text-[var(--color-warning)]" /> What to do next</div>
      <div className="grid md:grid-cols-3">{items.map(({ icon: Icon, step, title, desc, action, click }) => <div key={title} className="border-b border-[var(--color-border)] p-5 md:border-b-0 md:border-r md:last:border-r-0"><Icon className="h-5 w-5 text-[var(--color-text-secondary)]" /><p className="mt-3 text-[11px] font-bold text-[var(--color-primary)]">{step}</p><h3 className="mt-1 text-sm font-semibold">{title}</h3><p className="mt-1 text-[13px] leading-5 text-[var(--color-text-muted)]">{desc}</p><button onClick={click} className="mt-3 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--color-primary)] hover:underline">{action} <ArrowRight className="h-3.5 w-3.5" /></button></div>)}</div>
    </div>
  );
}

function HostingGuide({ platform, onDownload }: { platform: "GitHub Pages" | "Netlify"; onDownload: () => void }) {
  const steps = platform === "GitHub Pages"
    ? ["Create a free account at github.com", "Create a new repository named yourusername.github.io", "Upload your HTML file and rename it to index.html", "Enable GitHub Pages from Settings > Pages > Deploy from branch > main", "Visit yourusername.github.io"]
    : ["Go to netlify.com and create a free account", "Click Add new site > Deploy manually", "Drag and drop your HTML file onto the upload area", "Netlify gives you a free URL instantly", "Add a custom domain from Site settings > Domain management"];
  return <div className="grid gap-4">{steps.map((step, index) => <div key={step} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-bold text-white">{index + 1}</span><p className="text-sm text-[var(--color-text-secondary)]">{step}</p></div>)}<div className="flex h-28 items-center justify-center rounded-md bg-[var(--color-bg-tertiary)] text-center text-sm text-[var(--color-text-muted)]">Settings screenshot</div><div className="mt-3 flex flex-wrap gap-3"><Button onClick={onDownload}>Download my HTML file</Button><Button variant="outline" rightIcon={<ExternalLink className="h-4 w-4" />} onClick={() => window.open(platform === "GitHub Pages" ? "https://github.com" : "https://netlify.com", "_blank")}>Open {platform}</Button></div></div>;
}

function ShareButton({ label, onClick }: { label: React.ReactNode; onClick: () => void }) {
  return <button onClick={onClick} className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg-tertiary)] font-bold text-[var(--color-primary)] transition hover:scale-105 hover:bg-[var(--color-primary)] hover:text-white">{label}</button>;
}

function Confetti() {
  const pieces = React.useMemo(() => Array.from({ length: 36 }).map((_, index) => ({ id: index, x: Math.cos(index) * (150 + (index % 8) * 18), y: Math.sin(index * 1.7) * (150 + (index % 6) * 22), color: ["#6366f1", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#3b82f6"][index % 6], circle: index % 3 === 0 })), []);
  return <div className="pointer-events-none fixed inset-0 z-[-1]">{pieces.map((piece) => <motion.span key={piece.id} className={`absolute left-1/2 top-1/2 ${piece.circle ? "h-2 w-2 rounded-full" : "h-2.5 w-1.5"}`} style={{ background: piece.color }} initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }} animate={{ x: piece.x, y: piece.y, opacity: 0, rotate: 720 }} transition={{ duration: 1.2, delay: (piece.id % 8) * 0.025, ease: "easeOut" }} />)}</div>;
}

function interpolate(points: number[][], elapsed: number) {
  const nextIndex = points.findIndex(([time]) => time >= elapsed);
  if (nextIndex <= 0) return points[0][1];
  const [t1, v1] = points[nextIndex - 1];
  const [t2, v2] = points[nextIndex] ?? points[points.length - 1];
  const ratio = Math.min(1, (elapsed - t1) / (t2 - t1));
  return v1 + (v2 - v1) * ratio;
}

function downloadJson(data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "portify-form-data.json";
  anchor.click();
  URL.revokeObjectURL(url);
}
