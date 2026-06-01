"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { AtSign, Briefcase, Eye, EyeOff, Lock, Mail, MapPin, User } from "lucide-react";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthMotion } from "@/components/auth/AuthMotion";
import { Divider } from "@/components/auth/Divider";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { getPasswordScore, PasswordStrength } from "@/components/auth/PasswordStrength";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { slugifyUsername } from "@/lib/utils";

const schema = z
  .object({
    displayName: z.string().min(2, "Please enter your full name").max(60).regex(/^[A-Za-z\s]+$/, "Please enter your full name"),
    username: z.string().min(3, "Username must be at least 3 characters").max(30).regex(/^[a-z0-9_.]+$/, "Only letters, numbers, underscores, and dots"),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    terms: z.boolean().refine(Boolean, "You must accept the terms")
  })
  .refine((data) => data.password === data.confirmPassword, { message: "Passwords do not match", path: ["confirmPassword"] });

type FormValues = z.infer<typeof schema>;

export default function SignupPage() {
  const [showPassword, setShowPassword] = React.useState(false);
  const [callbackUrl, setCallbackUrl] = React.useState("/dashboard");
  const [usernameStatus, setUsernameStatus] = React.useState<"idle" | "checking" | "available" | "taken">("idle");
  const [nameTouched, setNameTouched] = React.useState(false);
  const [starterOpen, setStarterOpen] = React.useState(true);
  const [starter, setStarter] = React.useState({ role: "", location: "", bio: "" });
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid, isSubmitting }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { displayName: "", username: "", email: "", password: "", confirmPassword: "", terms: false }
  });

  const name = watch("displayName");
  const username = watch("username");
  const password = watch("password");
  const terms = watch("terms");
  const passwordReady = getPasswordScore(password) >= 3;

  React.useEffect(() => {
    setCallbackUrl(new URLSearchParams(window.location.search).get("returnUrl") || "/dashboard");
  }, []);

  React.useEffect(() => {
    if (nameTouched || !name) return;
    setValue("username", slugifyUsername(name), { shouldValidate: true });
  }, [name, nameTouched, setValue]);

  React.useEffect(() => {
    if (!username || username.length < 3 || errors.username) {
      setUsernameStatus("idle");
      return;
    }
    setUsernameStatus("checking");
    const timer = window.setTimeout(() => {
      setUsernameStatus(["admin", "portify", "test"].includes(username) ? "taken" : "available");
    }, 500);
    return () => window.clearTimeout(timer);
  }, [username, errors.username]);

  async function onSubmit(values: FormValues) {
    window.localStorage.setItem("portify_pending_profile", JSON.stringify({
      username: values.username,
      displayName: values.displayName,
      role: starter.role,
      location: starter.location,
      bio: starter.bio
    }));
    if (starter.role || starter.location || starter.bio) {
      window.localStorage.setItem("portify_create_draft", JSON.stringify({
        name: values.displayName,
        role: starter.role,
        location: starter.location,
        bio: starter.bio,
        tagline: "",
        email: values.email,
        whatsapp: "",
        skills: [],
        languages: [],
        projects: [],
        slug: slugifyUsername(values.displayName).replace(/\./g, "-"),
        accent: "#6366f1",
        template: "northstar",
        hire: false,
        badge: true
      }));
    }
    window.localStorage.setItem("portify_signup_email", values.email);
    await signIn("resend", { email: values.email, callbackUrl });
  }

  return (
    <AuthLayout>
      <AuthMotion delay={0.1}>
        <h1 className="text-center text-h1">Create your account</h1>
        <p className="mt-3 text-center text-sm text-[var(--color-text-muted)]">Join 2,400+ professionals who built their portfolio on Portify</p>
      </AuthMotion>
      <AuthMotion delay={0.2}>
        <div className="mt-7">
          <GoogleButton label="Continue with Google" callbackUrl={callbackUrl} />
        </div>
      </AuthMotion>
      <AuthMotion delay={0.28}>
        <Divider>or sign up with email</Divider>
      </AuthMotion>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <AuthMotion delay={0.34}>
          <Input floating label="Full Name" leftIcon={<User className="h-4 w-4" />} error={errors.displayName?.message} {...register("displayName")} />
        </AuthMotion>
        <AuthMotion delay={0.38}>
          <Input
            floating
            label="Username"
            leftIcon={<AtSign className="h-4 w-4" />}
            error={errors.username?.message || (usernameStatus === "taken" ? `@${username} is taken` : undefined)}
            success={usernameStatus === "available" ? `@${username} is available` : undefined}
            rightIcon={usernameStatus === "checking" ? <span className="h-4 w-4 animate-[spin_600ms_linear_infinite] rounded-full border-2 border-[var(--color-primary)] border-t-transparent" /> : undefined}
            {...register("username", {
              onChange: (event) => {
                setNameTouched(true);
                event.target.value = event.target.value.toLowerCase().replace(/[^a-z0-9_.]/g, "");
              }
            })}
          />
          {usernameStatus === "checking" ? <p className="mt-2 text-xs font-medium text-[var(--color-text-muted)]">Checking...</p> : null}
        </AuthMotion>
        <AuthMotion delay={0.42}>
          <Input floating label="Email Address" leftIcon={<Mail className="h-4 w-4" />} error={errors.email?.message} {...register("email")} />
        </AuthMotion>
        <AuthMotion delay={0.46}>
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
            error={errors.password?.message}
            {...register("password")}
          />
          <PasswordStrength password={password} />
        </AuthMotion>
        {passwordReady ? (
          <div className="overflow-hidden">
            <Input floating label="Confirm Password" type="password" leftIcon={<Lock className="h-4 w-4" />} error={errors.confirmPassword?.message} {...register("confirmPassword")} />
          </div>
        ) : null}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold">Portfolio starter info</h2>
              <p className="text-xs text-[var(--color-text-muted)]">Add it now, or skip and fill it when choosing a template.</p>
            </div>
            <button type="button" onClick={() => setStarterOpen((value) => !value)} className="text-xs font-semibold text-[var(--color-primary)]">
              {starterOpen ? "Skip for now" : "Add now"}
            </button>
          </div>
          {starterOpen ? (
            <div className="mt-4 grid gap-3">
              <Input label="Job title" value={starter.role} onChange={(event) => setStarter((state) => ({ ...state, role: event.target.value }))} leftIcon={<Briefcase className="h-4 w-4" />} />
              <Input label="Location" value={starter.location} onChange={(event) => setStarter((state) => ({ ...state, location: event.target.value }))} leftIcon={<MapPin className="h-4 w-4" />} />
              <Input label="Short bio" value={starter.bio} onChange={(event) => setStarter((state) => ({ ...state, bio: event.target.value }))} leftIcon={<User className="h-4 w-4" />} />
            </div>
          ) : null}
        </div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-[var(--color-text-secondary)]">
          <input type="checkbox" className="peer sr-only" {...register("terms")} />
          <span className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border-[1.5px] border-[var(--color-border)] transition peer-checked:border-[var(--color-primary)] peer-checked:bg-[var(--color-primary)] peer-checked:[&>svg]:opacity-100">
            <svg viewBox="0 0 16 16" className="h-3 w-3 text-white opacity-0 transition">
              <path d="M3.3 8.2 6.5 11.4 12.8 4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span>
            I agree to the <Link href="/terms" className="text-[var(--color-primary)] hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-[var(--color-primary)] hover:underline">Privacy Policy</Link>
          </span>
        </label>
        <AuthMotion delay={0.42}>
          <Button type="submit" className="w-full" size="xl" loading={isSubmitting} disabled={!isValid || usernameStatus !== "available" || !terms}>
            {isSubmitting ? "Creating your account..." : "Create account"}
          </Button>
        </AuthMotion>
      </form>
      <AuthMotion delay={0.48}>
        <p className="mt-6 text-center text-sm text-[var(--color-text-muted)]">
          Already have an account? <Link href="/auth/login" className="font-medium text-[var(--color-primary)] hover:underline">Log in</Link>
        </p>
      </AuthMotion>
    </AuthLayout>
  );
}
