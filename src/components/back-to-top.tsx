"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      className="inline-flex items-center gap-1.5 text-ash-400 transition-colors hover:text-ash-200"
    >
      Nach oben
      <ArrowUp className="h-3.5 w-3.5" />
    </button>
  );
}
