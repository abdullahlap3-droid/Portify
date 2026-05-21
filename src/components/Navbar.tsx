"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/Logo";
import { cn, initials } from "@/lib/utils";

const links = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Templates", href: "/#templates" },
  { label: "Pricing", href: "/pricing" },
  { label: "Examples", href: "/examples" },
  { label: "Creators", href: "/creators" }
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const user = null as null | { name: string; avatar?: string; unread?: boolean };

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav className={cn("sticky top-0 z-50 h-16 border-b border-black/[0.06] bg-white/85 backdrop-blur-2xl backdrop-saturate-[180%] transition-shadow", scrolled && "shadow-sm")}>
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo />
          <div className="hidden items-center gap-7 md:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className={cn("group relative text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-text-primary)]", active && "text-[var(--color-primary)]")}>
                  {link.label}
                  <span className={cn("absolute -bottom-2 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-[var(--color-primary)] transition-transform duration-200 ease-out group-hover:scale-x-100", active && "scale-x-100")} />
                </Link>
              );
            })}
          </div>
          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                <button className="relative rounded-md p-2 text-[var(--color-text-secondary)] transition hover:text-[var(--color-primary)]" aria-label="Notifications">
                  <Bell className="h-5 w-5 transition-transform duration-200 hover:rotate-12" />
                  {user.unread ? <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[var(--color-error)]" /> : null}
                </button>
                <div className="relative">
                  <button onClick={() => setDropdownOpen((value) => !value)} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-transparent bg-[var(--color-primary-light)] text-xs font-bold text-[var(--color-primary)] transition hover:border-[var(--color-primary)]">
                    {initials(user.name)}
                  </button>
                  <AnimatePresence>
                    {dropdownOpen ? (
                      <motion.div initial={{ opacity: 0, scaleY: 0.95 }} animate={{ opacity: 1, scaleY: 1 }} exit={{ opacity: 0, scaleY: 0.95 }} className="absolute right-0 top-11 w-[220px] origin-top-right rounded-lg border border-[var(--color-border)] bg-white py-2 shadow-xl">
                        {["My Portfolios", "My Templates", "Settings"].map((item) => (
                          <Link key={item} href="#" className="block px-4 py-2.5 text-sm text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]">
                            {item}
                          </Link>
                        ))}
                        <div className="my-1 border-t border-[var(--color-border)]" />
                        <button className="w-full px-4 py-2.5 text-left text-sm text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]">Log out</button>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <>
                <Link href="/auth/login" className="rounded-md px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition hover:bg-[var(--color-bg-tertiary)] hover:text-[var(--color-text-primary)]">
                  Log in
                </Link>
                <Button pill size="sm" onClick={() => (window.location.href = "/auth/signup")}>
                  Sign up free
                </Button>
              </>
            )}
          </div>
          <button onClick={() => setMobileOpen(true)} className="rounded-md p-2 text-[var(--color-text-primary)] transition hover:bg-[var(--color-bg-tertiary)] md:hidden" aria-label="Open menu">
            <Menu className="h-[22px] w-[22px]" />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button aria-label="Close menu backdrop" className="fixed inset-0 z-[90] bg-black/40 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.div className="fixed inset-0 z-[100] bg-white px-6 py-5 md:hidden" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.3, ease: "easeOut" }}>
              <div className="flex items-center justify-between">
                <Logo />
                <button onClick={() => setMobileOpen(false)} className="rounded-md p-2 transition hover:rotate-90 hover:bg-[var(--color-bg-tertiary)]" aria-label="Close menu">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="mt-12 flex flex-col">
                {links.map((link, index) => (
                  <motion.div key={link.href} initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: index * 0.06, duration: 0.3 }}>
                    <Link onClick={() => setMobileOpen(false)} href={link.href} className="flex h-14 items-center text-2xl font-semibold text-[var(--color-text-primary)]">
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="absolute bottom-8 left-6 right-6 grid gap-3">
                <Button variant="outline" size="lg" onClick={() => (window.location.href = "/auth/login")}>
                  Log in
                </Button>
                <Button size="lg" onClick={() => (window.location.href = "/auth/signup")}>
                  Sign up free
                </Button>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
