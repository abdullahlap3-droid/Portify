"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle, Info, X, XCircle } from "lucide-react";
import { ToastType, useToastStore } from "@/store/toast-store";

const icons = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  info: Info
};

const tone: Record<ToastType, { bg: string; bar: string }> = {
  success: { bg: "bg-[var(--color-success)]", bar: "bg-[var(--color-success)]" },
  error: { bg: "bg-[var(--color-error)]", bar: "bg-[var(--color-error)]" },
  warning: { bg: "bg-[var(--color-warning)]", bar: "bg-[var(--color-warning)]" },
  info: { bg: "bg-[var(--color-primary)]", bar: "bg-[var(--color-primary)]" }
};

export function ToastContainer() {
  const { toasts, dismiss } = useToastStore();

  return (
    <div className="fixed right-4 top-4 z-[9999] flex w-[calc(100vw-32px)] max-w-[360px] flex-col gap-2">
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = icons[toast.type];
          const duration = toast.duration ?? 4000;
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ x: "calc(100% + 16px)", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "calc(100% + 16px)", opacity: 0, maxHeight: 0 }}
              transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
              onAnimationComplete={() => window.setTimeout(() => dismiss(toast.id), duration)}
              className="relative overflow-hidden rounded-lg border border-[var(--color-border)] bg-white p-4 shadow-xl"
            >
              <div className="flex items-start gap-3">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white ${tone[toast.type].bg}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[var(--color-text-primary)]">{toast.title}</p>
                  {toast.message ? <p className="mt-0.5 text-[13px] text-[var(--color-text-secondary)]">{toast.message}</p> : null}
                </div>
                <button onClick={() => dismiss(toast.id)} className="rounded-md p-1 text-[var(--color-text-muted)] transition hover:text-[var(--color-text-primary)]" aria-label="Close toast">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <motion.div className={`absolute bottom-0 left-0 h-[3px] ${tone[toast.type].bar}`} initial={{ width: "100%" }} animate={{ width: 0 }} transition={{ duration: duration / 1000, ease: "linear" }} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
