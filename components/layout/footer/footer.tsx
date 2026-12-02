import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import type { ReactNode } from "react";
import { contactConfig, licenseConfig, siteConfig } from "@/config/site";
import { legalNav, mainNav } from "@/config/navigation";
import { Container } from "../container";
import { Logo } from "../logo";
import { BackToTop } from "./back-to-top";
import { DevPlaceholder } from "./dev-placeholder";

const linkClass =
  "rounded text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

/**
 * The Solar Hijri year. Reading the date during prerendering needs a cache
 * scope under Cache Components; the daily profile keeps it current.
 */
async function getPersianYear() {
  "use cache";
  cacheLife("days");
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
  }).format(new Date());
}

function LinkGroup({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-5 space-y-3.5 text-sm">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className={linkClass}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactItem({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-3 text-white/60">
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-white/40">
        {icon}
      </span>
      {children}
    </li>
  );
}

function Contact() {
  const { email, phone, hours, address, telegram } = contactConfig;
  const hasAny = Boolean(email || phone || hours || address || telegram);
  const isDev = process.env.NODE_ENV === "development";
  if (!hasAny && !isDev) return null;

  const icon = "size-4";
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">تماس با ما</h2>
      <ul className="mt-5 space-y-3.5 text-sm">
        {phone ? (
          <ContactItem icon={<Phone className={icon} />}>
            <a href={`tel:${phone}`} dir="ltr" className={linkClass}>
              {phone}
            </a>
          </ContactItem>
        ) : (
          <li>
            <DevPlaceholder label="شماره تماس" />
          </li>
        )}
        {email ? (
          <ContactItem icon={<Mail className={icon} />}>
            <a href={`mailto:${email}`} dir="ltr" className={linkClass}>
              {email}
            </a>
          </ContactItem>
        ) : (
          <li>
            <DevPlaceholder label="ایمیل" />
          </li>
        )}
        {telegram && (
          <ContactItem icon={<Send className={icon} />}>
            <a
              href={`https://t.me/${telegram}`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              پشتیبانی در تلگرام
            </a>
          </ContactItem>
        )}
        {hours ? (
          <ContactItem icon={<Clock className={icon} />}>{hours}</ContactItem>
        ) : (
          <li>
            <DevPlaceholder label="ساعات پاسخگویی" />
          </li>
        )}
        {address && (
          <ContactItem icon={<MapPin className={icon} />}>
            <address className="not-italic">{address}</address>
          </ContactItem>
        )}
      </ul>
    </div>
  );
}

function Licenses() {
  const seals = [
    {
      key: "enamad",
      label: "نماد اعتماد الکترونیکی",
      seal: licenseConfig.enamad,
    },
    { key: "samandehi", label: "نشان ساماندهی", seal: licenseConfig.samandehi },
  ];
  const hasAny = seals.some(({ seal }) => seal);
  if (!hasAny && process.env.NODE_ENV !== "development") return null;
  return (
    <div className="mt-12 flex flex-wrap gap-3">
      {seals.map(({ key, label, seal }) =>
        seal ? (
          <a
            key={key}
            href={seal.href}
            target="_blank"
            rel="noopener noreferrer"
            // The issuer's verification needs the referrer, so it is kept.
            referrerPolicy="origin"
            className="flex size-24 items-center justify-center rounded-2xl bg-white p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- Seals must load from the issuer, unoptimized. */}
            <img
              src={seal.imageSrc}
              alt={label}
              className="size-full object-contain"
            />
          </a>
        ) : (
          <DevPlaceholder key={key} label={label} />
        ),
      )}
    </div>
  );
}

export async function Footer() {
  const year = await getPersianYear();

  return (
    <footer className="relative isolate mt-auto overflow-hidden border-t border-white/8 pt-16 pb-8 lg:pt-20">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,color-mix(in_srgb,var(--color-trust)_22%,transparent),transparent)]"
      />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-10">
          <div>
            <Link
              href="/"
              className="inline-flex rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Logo className="h-10" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">
              {siteConfig.description}
            </p>
          </div>

          {/* Two columns side by side on phones; they join the main grid on large screens. */}
          <div className="grid grid-cols-2 gap-8 lg:contents">
            <LinkGroup title="دسترسی سریع" links={mainNav} />
            <LinkGroup title="اطلاعات" links={legalNav} />
          </div>

          <Contact />
        </div>

        <Licenses />

        <p className="mt-10 text-xs leading-6 text-white/40">
          نام‌ها و نشان‌های تجاری اپل، گوگل پلی، پلی‌استیشن و استیم متعلق به
          صاحبان آنهاست. {siteConfig.name} نماینده رسمی این شرکت‌ها نیست.
        </p>

        <div className="mt-6 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row">
          <p className="text-sm text-white/50">
            © {year} <span dir="ltr">{siteConfig.name}</span>. تمامی حقوق محفوظ
            است.
          </p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
