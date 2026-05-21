"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ModalSize = "sm" | "md" | "lg";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: ModalSize;
  product?: boolean;
};

const widths: Record<ModalSize, string> = {
  sm: "max-w-[480px]",
  md: "max-w-[600px]",
  lg: "max-w-[720px]"
};

export function Modal({ open, onClose, title, children, size = "md", product = false }: ModalProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
          <motion.div
            onMouseDown={(event) => event.stopPropagation()}
            className={cn(
              product
                ? "h-[100dvh] w-screen overflow-y-auto rounded-none bg-white"
                : "mx-auto mt-[5vh] max-h-[90vh] w-[90vw] overflow-y-auto rounded-2xl bg-white p-8 shadow-[0_25px_50px_rgba(0,0,0,0.15)]",
              !product && widths[size]
            )}
            initial={product ? { y: "100%" } : { scale: 0.92, y: 8, opacity: 0 }}
            animate={product ? { y: 0 } : { scale: 1, y: 0, opacity: 1 }}
            exit={product ? { y: "100%" } : { scale: 0.96, y: 4, opacity: 0 }}
            transition={product ? { duration: 0.3, ease: [0.16, 1, 0.3, 1] } : { duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {product ? (
              <button onClick={onClose} className="fixed left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:translate-y-0.5 hover:bg-[var(--color-bg-tertiary)]" aria-label="Close preview">
                <ChevronDown className="h-5 w-5" />
              </button>
            ) : (
              <div className="mb-6 flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                {title ? <h2 className="text-xl font-bold text-[var(--color-text-primary)]">{title}</h2> : <span />}
                <button onClick={onClose} className="rounded-md p-2 text-[var(--color-text-muted)] transition hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]" aria-label="Close modal">
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}
            {children}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
