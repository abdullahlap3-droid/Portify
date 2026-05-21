"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Logo } from "@/components/Logo";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[55%_45%]">
      <section className="relative hidden overflow-hidden bg-[linear-gradient(135deg,#eef2ff_0%,#f0f9ff_52%,#faf5ff_100%)] lg:flex lg:items-center lg:justify-center">
        <div className="portify-grid absolute inset-0 opacity-70" />
        <div className="relative h-[560px] w-[560px]">
          {[0, 1, 2].map((item) => (
            <motion.div
              key={item}
              className="absolute rounded-xl border border-white/80 bg-white p-4 shadow-xl"
              style={{
                width: item === 0 ? 260 : 220,
                top: [48, 190, 310][item],
                left: [70, 260, 115][item],
                animation: `float-soft ${[4, 5, 3.5][item]}s ease-in-out infinite`,
                animationDelay: `${item}s`
              }}
            >
              <div className="h-24 rounded-lg bg-[linear-gradient(135deg,#eef2ff,#f8fafc)]" />
              <div className="mt-4 h-3 w-2/3 rounded-full bg-slate-200" />
              <div className="mt-2 h-2 w-full rounded-full bg-slate-100" />
              <div className="mt-2 h-2 w-4/5 rounded-full bg-slate-100" />
            </motion.div>
          ))}
          <div className="absolute bottom-8 left-12 right-12 rounded-xl border border-white/80 bg-white/85 p-6 shadow-lg backdrop-blur">
            <div className="mb-3 flex text-[#f59e0b]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-lg font-semibold text-[var(--color-text-primary)]">&quot;Portify helped me land 3 clients in my first month.&quot;</p>
            <p className="mt-3 text-sm text-[var(--color-text-muted)]">- Bilal Ahmed, UI Designer, Lahore</p>
          </div>
        </div>
      </section>
      <section className="flex min-h-screen items-center justify-center px-6 py-10 lg:px-10">
        <div className="w-full max-w-[400px]">
          <div className="mb-8 flex justify-center">
            <Logo className="text-xl" />
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}
