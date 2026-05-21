import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("group relative inline-flex items-center font-display text-[22px] font-bold tracking-[-0.02em] text-[var(--color-text-primary)] transition-transform duration-150 hover:scale-[1.02]", className)}>
      Port
      <span className="relative inline-block">
        i
        <span className="absolute left-1/2 top-[3px] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--color-primary)]" />
      </span>
      fy
    </Link>
  );
}
