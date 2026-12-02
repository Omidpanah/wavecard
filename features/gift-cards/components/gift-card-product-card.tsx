import { formatToman } from "@/lib/format";
import type { GiftCardProduct } from "../schemas";
import { GiftCardArt } from "./gift-card-art";

export function GiftCardProductCard({ product }: { product: GiftCardProduct }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-white/8 bg-neutral-900/70 p-3 transition-colors duration-300 hover:border-white/20 hover:bg-neutral-900">
      <GiftCardArt brand={product.brand} region={product.region} />
      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <h3 className="text-base font-medium">{product.title}</h3>
        <p className="mt-auto flex items-baseline justify-between gap-2 pt-4">
          <span className="text-sm text-white/50">شروع قیمت از:</span>
          <span className="font-semibold">
            {formatToman(product.startingPrice)}
          </span>
        </p>
      </div>
    </article>
  );
}
