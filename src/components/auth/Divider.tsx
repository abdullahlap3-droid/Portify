export function Divider({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-[var(--color-border)]" />
      <span className="text-xs text-[var(--color-text-muted)]">{children}</span>
      <div className="h-px flex-1 bg-[var(--color-border)]" />
    </div>
  );
}
