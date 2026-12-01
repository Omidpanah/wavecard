import Image from "next/image";
import { siteConfig } from "@/config/site";
import logo from "@/public/images/logo.png";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src={logo}
      alt={siteConfig.name}
      sizes="96px"
      loading="eager"
      // The brand navy is unreadable on dark surfaces, so show it in white.
      className={cn("h-8 w-auto brightness-0 invert", className)}
    />
  );
}
