"use client";

import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function CheckboxRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="flex w-full items-center gap-3 py-2 text-left text-sm text-[var(--color-text-secondary)]">
      <span className={cn("flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border-[1.5px] transition", checked ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white" : "border-[var(--color-border)] bg-white")}>{checked ? <Check className="h-3 w-3" /> : null}</span>
      {label}
    </button>
  );
}

export function RadioRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <button type="button" onClick={onChange} className="flex w-full items-center gap-3 py-2 text-left text-sm text-[var(--color-text-secondary)]">
      <span className={cn("flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-[1.5px] transition", checked ? "border-[var(--color-primary)]" : "border-[var(--color-border)]")}>{checked ? <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" /> : null}</span>
      {label}
    </button>
  );
}

export function SelectBox({ value, onChange, options }: { value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <div className="relative">
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-10 w-full appearance-none rounded-md border-[1.5px] border-[var(--color-border)] bg-white px-3 pr-9 text-sm outline-none transition focus:border-[var(--color-primary)] focus:shadow-focus">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
    </div>
  );
}
