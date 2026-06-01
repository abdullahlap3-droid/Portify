"use client";

import * as React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  floating?: boolean;
  maxLength?: number;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, label, error, floating: _floating = false, value, maxLength, onBlur, onChange, ...props }, ref) => {
  const [filled, setFilled] = React.useState(() => String(value ?? props.defaultValue ?? "").length > 0);
  const hasValue = String(value ?? "").length > 0 || filled;
  const count = String(value ?? "").length;
  return (
    <div className="w-full">
      {label ? <label className="mb-2 block text-label text-[var(--color-text-secondary)]">{label}</label> : null}
      <div className="relative">
        <textarea
          ref={ref}
          value={value}
          maxLength={maxLength}
          onBlur={(event) => {
            setFilled(event.currentTarget.value.length > 0);
            onBlur?.(event);
          }}
          onChange={(event) => {
            setFilled(event.currentTarget.value.length > 0);
            onChange?.(event);
          }}
          className={cn(
            "min-h-[120px] w-full resize-y rounded-md border-[1.5px] border-[var(--color-border)] bg-white px-[14px] py-3 text-[15px] text-[var(--color-text-primary)] outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-[var(--color-text-subtle)] focus:border-[var(--color-primary)] focus:shadow-focus",
            error && "border-[var(--color-error)] bg-[var(--color-error-light)] shadow-[0_0_0_3px_rgba(239,68,68,0.15)]",
            className
          )}
          {...props}
        />
        {maxLength ? <span className={cn("absolute bottom-3 right-3 text-[11px]", count >= maxLength ? "text-[var(--color-error)]" : count > maxLength * 0.8 ? "text-[var(--color-warning)]" : "text-[var(--color-text-subtle)]")}>{count}/{maxLength}</span> : null}
      </div>
      {error ? (
        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[var(--color-error)]">
          <AlertCircle className="h-3 w-3" />
          {error}
        </p>
      ) : null}
    </div>
  );
});

Textarea.displayName = "Textarea";
