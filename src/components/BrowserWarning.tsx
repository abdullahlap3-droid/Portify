"use client";

import * as React from "react";
import { X } from "lucide-react";

export function BrowserWarning() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    if (sessionStorage.getItem("portify_browser_warning_dismissed")) return;
    const supports = "IntersectionObserver" in window && CSS.supports("backdrop-filter", "blur(1px)");
    setShow(!supports);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-0 top-0 z-[10000] flex items-center justify-between border-b border-[var(--color-warning)] bg-[var(--color-warning-light)] px-4 py-2 text-[13px] text-[var(--color-text-secondary)]">
      <span>Your browser is outdated. For the best experience, use Chrome, Firefox, or Safari.</span>
      <button onClick={() => { sessionStorage.setItem("portify_browser_warning_dismissed", "1"); setShow(false); }}><X className="h-4 w-4" /></button>
    </div>
  );
}
