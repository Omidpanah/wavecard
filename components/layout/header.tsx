import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Container } from "./container";
import { Logo } from "./logo";

const links = [
  { href: "#brands", label: "کارت‌ها" },
  { href: "#support", label: "پشتیبانی" },
];

const focusRing =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 lg:top-5">
      <Container className="px-4 sm:px-6">
        <div className="pointer-events-auto mx-auto max-w-[37rem] rounded-full border border-white/5 bg-neutral-900/85 p-2 backdrop-blur-xl">
          <div className="grid grid-cols-[auto_1fr] items-center sm:grid-cols-[1fr_auto_1fr]">
            <nav
              aria-label="منوی اصلی"
              className="hidden gap-6 ps-6 text-sm text-white/70 sm:flex"
            >
              {links.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className={`transition-colors hover:text-white ${focusRing}`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <Link href="/" className={`ms-3 sm:ms-0 ${focusRing}`}>
              <Logo />
            </Link>
            <ButtonLink
              href="#brands"
              className="h-11 justify-self-end px-6 text-sm"
            >
              شروع خرید
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}
