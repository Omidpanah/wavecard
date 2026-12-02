import { BrandIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import type { GiftCardBrand } from "../schemas";

const brandStyles: Record<GiftCardBrand, { tile: string; label: string }> = {
  apple: {
    tile: "bg-linear-to-br from-brand-apple-from to-brand-apple-to",
    label: "اپل",
  },
  googlePlay: {
    tile: "bg-linear-to-br from-brand-google-play-from to-brand-google-play-to",
    label: "گوگل پلی",
  },
  playstation: {
    tile: "bg-linear-to-br from-brand-playstation-from to-brand-playstation-to",
    label: "پلی‌استیشن",
  },
  steam: {
    tile: "bg-linear-to-br from-brand-steam-from to-brand-steam-to",
    label: "استیم",
  },
};

export function GiftCardArt({
  brand,
  region,
  className,
}: {
  brand: GiftCardBrand;
  region: string;
  className?: string;
}) {
  const style = brandStyles[brand];
  return (
    <div
      className={cn(
        "relative isolate flex aspect-[8/5] flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl text-white",
        style.tile,
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_0%,rgb(255_255_255/0.28),transparent_60%)]"
      />
      <span className="absolute start-3 top-3 rounded-full bg-black/25 px-2.5 py-1 text-xs backdrop-blur-sm">
        {region}
      </span>
      <BrandIcon
        name={brand}
        className="size-14 drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
      />
      <span className="text-sm font-medium">گیفت کارت {style.label}</span>
    </div>
  );
}
