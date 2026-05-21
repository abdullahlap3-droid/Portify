import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 text-center">
      <div>
        <div className="font-display text-8xl font-extrabold text-[var(--color-primary-light)]">404</div>
        <svg viewBox="0 0 160 90" className="mx-auto my-4 h-24 w-40"><path d="M22 65c20-40 42 10 58-22s38-22 58 12" fill="none" stroke="#c7d2fe" strokeWidth="8" strokeLinecap="round" /><circle cx="80" cy="45" r="10" fill="#6366f1" /></svg>
        <h1 className="text-h2">Page not found</h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <div className="mt-7 flex justify-center gap-3"><Link href="/"><Button>Go home</Button></Link><Link href="/templates"><Button variant="outline">Browse templates</Button></Link></div>
      </div>
    </main>
  );
}
