"use client";

import { ChevronLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { ButtonLink } from "@/components/button-link";
import { mainNav } from "@/config/navigation";
import { Logo } from "./logo";

const iconButton =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * A native modal <dialog>: the browser traps focus, closes it on Escape,
 * makes the page behind it inert and returns focus to the trigger.
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const id = useId();

  const close = () => dialogRef.current?.close();

  // Close the menu if the screen becomes wide, since it is mobile only.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && dialogRef.current?.close();
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="باز کردن منو"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          // Lock page scroll here and release it in onClose, synchronously,
          // so a link in the menu can scroll the page the moment it closes.
          document.documentElement.style.overflow = "hidden";
          dialogRef.current?.showModal();
          setOpen(true);
        }}
        className={`${iconButton} md:hidden`}
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>

      <dialog
        ref={dialogRef}
        id={id}
        aria-label="منو"
        onClose={() => {
          document.documentElement.style.overflow = "";
          setOpen(false);
        }}
        // A click on the dialog itself, not the panel, is a click outside.
        onClick={(event) => event.target === event.currentTarget && close()}
        className="mobile-menu"
      >
        <div className="mobile-menu-panel">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={close}
              className="ms-3 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Logo />
            </Link>
            <button
              type="button"
              autoFocus
              aria-label="بستن منو"
              onClick={close}
              className={iconButton}
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>

          <nav aria-label="منوی اصلی" className="mt-4">
            <ul className="divide-y divide-white/8">
              {mainNav.map(({ href, label }, index) => (
                <li
                  key={href}
                  className="mobile-menu-item"
                  style={{ "--i": index } as CSSProperties}
                >
                  <a
                    href={href}
                    onClick={close}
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
            className="mobile-menu-item mt-4"
            style={{ "--i": mainNav.length } as CSSProperties}
          >
            <ButtonLink
              href="/#brands"
              onClick={close}
              className="h-12 w-full text-base"
            >
              شروع خرید
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </>
  );
}
