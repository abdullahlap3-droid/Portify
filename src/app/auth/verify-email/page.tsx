"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Info } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";

export default function VerifyEmailPage() {
  const [email, setEmail] = React.useState("your email");
  const [cooldown, setCooldown] = React.useState(60);
  const [sent, setSent] = React.useState(false);

  React.useEffect(() => {
    setEmail(window.localStorage.getItem("portify_signup_email") ?? "your email");
  }, []);

  React.useEffect(() => {
    if (!cooldown) return;
    const timer = window.setInterval(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12">
      <div className="w-full max-w-[460px] text-center">
        <Logo className="mb-10 justify-center" />
        <div className="mx-auto mb-8 h-[120px] w-[120px]">
          <svg viewBox="0 0 120 120" className="h-full w-full">
            <rect x="18" y="42" width="84" height="56" rx="10" fill="#eef2ff" stroke="#c7d2fe" />
            <motion.path d="M20 46 60 72 100 46" fill="none" stroke="#6366f1" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
            <motion.rect x="34" y="32" width="52" height="44" rx="5" fill="white" stroke="#c7d2fe" initial={{ y: 10 }} animate={{ y: -5 }} transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }} />
          </svg>
        </div>
        <h1 className="text-h1">Check your inbox</h1>
        <p className="mt-4 text-body text-[var(--color-text-secondary)]">We sent a magic link to {email}</p>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">Click the link in the email to verify your account. It expires in 24 hours.</p>
        <div className="mt-8 flex justify-center">
          <Button
            variant="outline"
            size="sm"
            disabled={cooldown > 0}
            onClick={() => {
              setSent(true);
              window.setTimeout(() => {
                setSent(false);
                setCooldown(60);
              }, 2000);
            }}
          >
            {sent ? "Sent!" : cooldown ? `Resend in ${cooldown}s` : "Resend email"}
          </Button>
        </div>
        <Link href="/auth/signup" className="mt-5 inline-block text-sm font-medium text-[var(--color-primary)] hover:underline">
          Wrong email?
        </Link>
        <div className="mt-8 flex items-start gap-2 rounded-md bg-[var(--color-bg-secondary)] p-4 text-left text-sm text-[var(--color-text-muted)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
          Didn&apos;t receive it? Check your spam folder or wait a few minutes.
        </div>
      </div>
    </main>
  );
}
