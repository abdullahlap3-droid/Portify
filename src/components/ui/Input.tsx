"use client";

import * as React from "react";
import { AlertCircle, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  success?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  floating?: boolean;
  maxLength?: number;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, success, leftIcon, rightIcon, floating = false, value, maxLength, onFocus, onBlur, ...props }, ref) => {
    const [focused, setFocused] = React.useState(false);
    const hasValue = String(value ?? props.defaultValue ?? "").length > 0;
    const count = String(value ?? "").length;
    const counterTone = maxLength && count >= maxLength ? "text-[var(--color-error)]" : maxLength && count > maxLength * 0.8 ? "text-[var(--color-warning)]" : "text-[var(--color-text-subtle)]";

    return (
      <div className="w-full">
        {!floating && label ? <label className="mb-2 block text-label text-[var(--color-text-secondary)]">{label}</label> : null}
        <div className="relative">
          {leftIcon ? (
            <span className={cn("pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] transition-colors", focused && "text-[var(--color-primary)]")}>
              {leftIcon}
            </span>
          ) : null}
          {floating && label ? (
            <label
              className={cn(
                "pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 bg-white px-1 text-[15px] text-[var(--color-text-muted)] transition-all duration-200",
                leftIcon && "left-10",
                (focused || hasValue) && "-top-0.5 text-[11px]",
                focused && "text-[var(--color-primary)]"
              )}
            >
              {label}
            </label>
          ) : null}
          <input
            ref={ref}
            value={value}
            maxLength={maxLength}
            onFocus={(event) => {
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              onBlur?.(event);
            }}
            className={cn(
              "h-11 w-full rounded-md border-[1.5px] border-[var(--color-border)] bg-white px-[14px] text-[15px] text-[var(--color-text-primary)] outline-none transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-[var(--color-text-subtle)]",
              "focus:border-[var(--color-primary)] focus:shadow-focus",
              hasValue && "border-[var(--color-border-strong)]",
              leftIcon && "pl-10",
              (rightIcon || success || maxLength) && "pr-10",
              error && "border-[var(--color-error)] bg-[var(--color-error-light)] shadow-[0_0_0_3px_rgba(239,68,68,0.15)] focus:border-[var(--color-error)] focus:shadow-[0_0_0_3px_rgba(239,68,68,0.15)]",
              success && !error && "border-[var(--color-success)] shadow-[0_0_0_3px_rgba(16,185,129,0.15)]",
              className
            )}
            {...props}
          />
          <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
            {maxLength ? <span className={cn("text-[11px]", counterTone)}>{count}/{maxLength}</span> : null}
            {success && !error ? <CheckCircle className="h-4 w-4 text-[var(--color-success)]" /> : rightIcon}
          </span>
        </div>
        {error ? (
          <p className="mt-2 flex animate-[fadeIn_200ms_ease-out] items-center gap-1.5 text-xs font-medium text-[var(--color-error)]">
            <AlertCircle className="h-3 w-3" />
            {error}
          </p>
        ) : success ? (
          <p className="mt-2 text-xs font-medium text-[var(--color-success)]">{success}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
