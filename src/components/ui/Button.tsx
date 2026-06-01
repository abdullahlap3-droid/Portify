"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost" | "danger" | "success";
type ButtonSize = "sm" | "md" | "lg" | "xl";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] hover:shadow-[0_4px_12px_rgba(99,102,241,0.30)]",
  outline:
    "border-[var(--color-border-strong)] bg-transparent text-[var(--color-text-primary)] hover:border-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:shadow-sm",
  ghost:
    "border-transparent bg-transparent text-[var(--color-text-secondary)] shadow-none hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]",
  danger:
    "border-transparent bg-[var(--color-error)] text-white hover:bg-[#dc2626] hover:shadow-[0_4px_12px_rgba(239,68,68,0.30)]",
  success:
    "border-transparent bg-[var(--color-success)] text-white hover:bg-[#059669] hover:shadow-[0_4px_12px_rgba(16,185,129,0.30)]"
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
  xl: "h-14 px-7 text-base"
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      pill = false,
      loading = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 overflow-hidden border-[1.5px] font-semibold outline-none transition-all duration-200 ease-out",
          "hover:-translate-y-px active:translate-y-0 active:scale-[0.98] active:shadow-none",
          "focus-visible:shadow-focus disabled:pointer-events-none disabled:translate-y-0 disabled:scale-100 disabled:border-transparent disabled:bg-[var(--color-border-strong)] disabled:text-[var(--color-text-subtle)] disabled:shadow-none",
          pill ? "rounded-full" : "rounded-md",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {loading ? <span className="h-4 w-4 animate-[spin_600ms_linear_infinite] rounded-full border-2 border-current border-t-transparent" /> : leftIcon}
        <span className={cn(loading && "opacity-70")}>{children}</span>
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
