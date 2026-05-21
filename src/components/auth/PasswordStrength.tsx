"use client";

import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function getPasswordScore(password: string) {
  const tests = [/[a-z]/.test(password), /[A-Z]/.test(password), /\d/.test(password), /[^A-Za-z0-9]/.test(password)];
  const variety = tests.filter(Boolean).length;
  if (!password) return 0;
  if (password.length < 8 || variety < 2) return 1;
  if (variety === 2) return 3;
  if (variety >= 4) return 4;
  return 2;
}

const labels = ["", "Weak", "Fair", "Good", "Strong"];
const colors = ["", "bg-[var(--color-error)]", "bg-orange-500", "bg-yellow-500", "bg-[var(--color-success)]"];
const textColors = ["", "text-[var(--color-error)]", "text-orange-600", "text-yellow-600", "text-[var(--color-success)]"];

export function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const score = getPasswordScore(password);
  const requirements = [
    ["At least 8 characters", password.length >= 8],
    ["One uppercase letter", /[A-Z]/.test(password)],
    ["One number", /\d/.test(password)]
  ] as const;

  return (
    <div className="mt-3">
      <div className="flex items-center gap-2">
        <div className="grid flex-1 grid-cols-4 gap-1">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} className={cn("h-1 rounded-full bg-[var(--color-bg-tertiary)] transition-colors duration-300", index < score && colors[score])} />
          ))}
        </div>
        <span className={cn("w-14 text-right text-xs font-semibold", textColors[score])}>{labels[score]}</span>
      </div>
      <div className="mt-3 grid gap-1">
        {requirements.map(([label, met]) => (
          <div key={label} className={cn("flex items-center gap-1.5 text-[11px] transition-colors", met ? "text-[var(--color-success)]" : "text-[var(--color-text-muted)]")}>
            {met ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
