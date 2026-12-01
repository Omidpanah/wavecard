import { env } from "@/lib/env";

export const siteConfig = {
  name: "Wavecard Pro",
  description: "Wavecard Pro",
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "fa_IR",
  lang: "fa",
  dir: "rtl",
} as const;
