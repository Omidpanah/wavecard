import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { mainNav } from "@/config/navigation";
import { Container } from "./container";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

const focusRing =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 lg:top-5">
      <Container className="px-4 sm:px-6">
        <div className="pointer-events-auto mx-auto max-w-[46rem] rounded-full border border-white/5 bg-neutral-900/85 p-2 backdrop-blur-xl">
          <div className="grid grid-cols-[auto_1fr] items-center md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <nav
              aria-label="منوی اصلی"
              className="hidden gap-6 ps-6 text-sm whitespace-nowrap text-white/70 md:flex"
            >
              {mainNav.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className={`transition-colors hover:text-white ${focusRing}`}
                >
                  {label}
                </a>
              ))}
            </nav>
            <Link href="/" className={`ms-3 md:ms-0 ${focusRing}`}>
              <Logo />
            </Link>
            <div className="flex items-center gap-1 justify-self-end">
              <ButtonLink href="/#brands" className="h-11 px-5 text-sm md:px-6">
                شروع خرید
              </ButtonLink>
              <MobileMenu />
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
