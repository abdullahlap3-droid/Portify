"use client";

import * as React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { signIn } from "next-auth/react";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthMotion } from "@/components/auth/AuthMotion";
import { Divider } from "@/components/auth/Divider";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [callbackUrl, setCallbackUrl] = React.useState("/dashboard");

  React.useEffect(() => {
    setCallbackUrl(new URLSearchParams(window.location.search).get("returnUrl") || "/dashboard");
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    window.localStorage.setItem("portify_signup_email", email);
    await signIn("resend", { email, callbackUrl });
    setLoading(false);
  }

  return (
    <AuthLayout>
      <AuthMotion delay={0.1}>
        <h1 className="text-center text-h1">Welcome back</h1>
        <p className="mt-3 text-center text-sm text-[var(--color-text-muted)]">Log in to manage your portfolios</p>
      </AuthMotion>
      <AuthMotion delay={0.2}>
        <div className="mt-7">
          <GoogleButton label="Continue with Google" callbackUrl={callbackUrl} />
        </div>
      </AuthMotion>
      <AuthMotion delay={0.28}>
        <Divider>or get a magic link</Divider>
      </AuthMotion>
      <form onSubmit={submit} className="grid gap-4">
        <AuthMotion delay={0.34}>
          <Input floating label="Email Address" type="email" value={email} onChange={(event) => setEmail(event.target.value)} leftIcon={<Mail className="h-4 w-4" />} required />
        </AuthMotion>
        <Button type="submit" className="w-full" size="xl" loading={loading} disabled={!email}>
          Email me a magic link
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
        Don&apos;t have an account? <Link href="/auth/signup" className="font-medium text-[var(--color-primary)] hover:underline">Sign up free</Link>
      </p>
    </AuthLayout>
  );
}
