"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthMotion } from "@/components/auth/AuthMotion";
import { Divider } from "@/components/auth/Divider";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [failedAttempts, setFailedAttempts] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [countdown, setCountdown] = React.useState(0);

  React.useEffect(() => {
    if (!countdown) return;
    const timer = window.setInterval(() => setCountdown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [countdown]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (countdown) return;
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setFailedAttempts((value) => {
        const next = value + 1;
        if (next >= 5) setCountdown(300);
        return next;
      });
    }, 650);
  }

  const minutes = String(Math.floor(countdown / 60)).padStart(2, "0");
  const seconds = String(countdown % 60).padStart(2, "0");

  return (
    <AuthLayout>
      <AuthMotion delay={0.1}>
        <h1 className="text-center text-h1">Welcome back</h1>
        <p className="mt-3 text-center text-sm text-[var(--color-text-muted)]">Log in to manage your portfolios</p>
      </AuthMotion>
      <AuthMotion delay={0.2}>
        <div className="mt-7">
          <GoogleButton label="Continue with Google" />
        </div>
      </AuthMotion>
      <AuthMotion delay={0.28}>
        <Divider>or log in with email</Divider>
      </AuthMotion>
      <form onSubmit={submit} className="grid gap-4">
        <AuthMotion delay={0.34}>
          <Input floating label="Email Address" type="email" leftIcon={<Mail className="h-4 w-4" />} required />
        </AuthMotion>
        <AuthMotion delay={0.38}>
          <div>
            <div className="mb-2 flex justify-end">
              <Link href="/auth/forgot-password" className="text-[13px] font-medium text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input
              floating
              label="Password"
              type={showPassword ? "text" : "password"}
              leftIcon={<Lock className="h-4 w-4" />}
              rightIcon={
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]" aria-label="Toggle password">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              }
              required
            />
          </div>
        </AuthMotion>
        {failedAttempts > 0 ? (
          <div className="flex items-start gap-2 rounded-md border border-[rgba(239,68,68,0.3)] bg-[var(--color-error-light)] p-3 text-sm text-[var(--color-error)]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{failedAttempts >= 5 ? `Too many attempts. Please wait 5 minutes before trying again. ${minutes}:${seconds}` : "Incorrect email or password. Please try again."}</span>
          </div>
        ) : null}
        <Button className="w-full" size="xl" loading={loading} disabled={Boolean(countdown)}>
          Log in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
        Don&apos;t have an account? <Link href="/auth/signup" className="font-medium text-[var(--color-primary)] hover:underline">Sign up free</Link>
      </p>
    </AuthLayout>
  );
}
