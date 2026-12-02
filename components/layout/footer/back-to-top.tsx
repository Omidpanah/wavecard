"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        // Move keyboard focus to the top too: the logo is visible at every width.
        document
          .querySelector<HTMLElement>('header a[href="/"]')
          ?.focus({ preventScroll: true });
      }}
      className="flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      بازگشت به بالا
      <ArrowUp aria-hidden="true" className="size-4" />
    </button>
  );
}
