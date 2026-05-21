"use client";

import { Button } from "@/components/ui/Button";

export default function ErrorPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 text-center">
      <div>
        <div className="font-display text-7xl font-extrabold text-[var(--color-primary-light)]">500</div>
        <h1 className="mt-4 text-h2">Something went wrong on our end</h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">We&apos;ve been notified and are working on a fix.</p>
        <div className="mt-7 flex justify-center gap-3"><Button onClick={() => window.location.reload()}>Refresh the page</Button><Button variant="outline">Contact support</Button></div>
      </div>
    </main>
  );
}
