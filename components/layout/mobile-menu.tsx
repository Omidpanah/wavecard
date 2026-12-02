"use client";

import { ChevronLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ButtonLink } from "@/components/button-link";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogPopup,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

const iconButton =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** Items fade in one after another once the panel opens. */
const itemClass = cn(
  "transition-[opacity,translate] delay-[calc(60ms+var(--i)*40ms)] duration-200",
  "group-data-[starting-style]:-translate-y-1.5 group-data-[starting-style]:opacity-0",
  "group-data-[ending-style]:opacity-0 group-data-[ending-style]:delay-0",
  "motion-reduce:transition-none",
);

/**
 * Mobile menu on Base UI's Dialog, which handles focus, Escape, outside
 * clicks, scroll lock and ARIA. The panel opens over the header pill, so the
 * header appears to expand.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // The menu is mobile only; close it if the screen becomes wide.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        aria-label="باز کردن منو"
        className={cn(iconButton, "md:hidden")}
      >
        <Menu aria-hidden="true" className="size-5" />
      </DialogTrigger>

      <DialogPortal>
        <DialogBackdrop className="z-50" />
        <DialogPopup
          initialFocus={closeRef}
          className={cn(
            // Same position and width as the header pill.
            "group fixed inset-x-4 top-4 z-50 sm:inset-x-6",
            "rounded-[1.75rem] border border-white/8 bg-neutral-900/95 px-2 pt-2 pb-4 shadow-[0_24px_60px_rgb(0_0_0/0.5)]",
            "origin-top transition-[opacity,translate,scale] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "data-[starting-style]:-translate-y-2 data-[starting-style]:scale-y-92 data-[starting-style]:opacity-0",
            "data-[ending-style]:-translate-y-2 data-[ending-style]:scale-y-92 data-[ending-style]:opacity-0",
            "motion-reduce:transition-none",
          )}
        >
          <DialogTitle className="sr-only">منو</DialogTitle>
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="ms-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Logo />
            </Link>
            <DialogClose
              ref={closeRef}
              aria-label="بستن منو"
              className={iconButton}
            >
              <X aria-hidden="true" className="size-5" />
            </DialogClose>
          </div>

          <nav aria-label="منوی اصلی" className="mt-4">
            <ul className="divide-y divide-white/8">
              {mainNav.map(({ href, label }, index) => (
                <li
                  key={href}
                  className={itemClass}
                  style={{ "--i": index } as CSSProperties}
                >
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="flex h-14 items-center justify-between rounded-xl px-3 text-lg transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {label}
                    <ChevronLeft
                      aria-hidden="true"
                      className="size-5 text-white/40"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className={cn("mt-4", itemClass)}
            style={{ "--i": mainNav.length } as CSSProperties}
          >
            <ButtonLink
              href="/#brands"
              onClick={() => setOpen(false)}
              className="h-12 w-full text-base"
            >
              شروع خرید
            </ButtonLink>
          </div>
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
