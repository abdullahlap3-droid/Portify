import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--color-text-muted)]">
            Build a real portfolio from a template, save your information, and download a finished website.
          </p>
        </div>
        <FooterGroup title="Build" links={[["Templates", "/templates"], ["Dashboard", "/dashboard"], ["Profile", "/settings"]]} />
        <FooterGroup title="Creators" links={[["Become a creator", "/become-creator"], ["Creator dashboard", "/creator/dashboard"], ["Upload template", "/creator/upload"]]} />
        <FooterGroup title="Account" links={[["Log in", "/auth/login"], ["Sign up", "/auth/signup"], ["Settings", "/settings"]]} />
      </div>
      <div className="border-t border-[var(--color-border)] px-5 py-4 text-center text-xs text-[var(--color-text-muted)]">
        Portify 2026. Portfolio builder and creator marketplace.
      </div>
    </footer>
  );
}

function FooterGroup({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</h2>
      <div className="mt-3 grid gap-2">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="text-sm text-[var(--color-text-muted)] transition hover:text-[var(--color-primary)]">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}
