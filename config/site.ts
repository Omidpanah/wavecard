import { env } from "@/lib/env";

export const siteConfig = {
  name: "WaveCard",
  description:
    "خرید آنلاین و فوری گیفت کارت اپل، گوگل پلی و دیگر سرویس‌ها با پرداخت ریالی.",
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "fa_IR",
  lang: "fa",
  dir: "rtl",
} as const;

/**
 * Contact details and licenses shown in the footer. Leave a field undefined
 * until the real value exists: production hides it, development shows a
 * dashed placeholder in its place.
 */
export const contactConfig: {
  email?: string;
  phone?: string;
  hours?: string;
  address?: string;
  telegram?: string;
  instagram?: string;
} = {};

/**
 * Trust seals, copied from the embed code each issuer provides.
 * Never fill these with anything but the official values.
 */
export const licenseConfig: {
  enamad?: { href: string; imageSrc: string };
  samandehi?: { href: string; imageSrc: string };
} = {};
