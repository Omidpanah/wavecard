import { z } from "zod";

export const giftCardBrands = [
  "apple",
  "googlePlay",
  "playstation",
  "steam",
] as const;

export const giftCardProductSchema = z.object({
  id: z.string(),
  title: z.string(),
  brand: z.enum(giftCardBrands),
  region: z.string(),
  /** Lowest price in toman. */
  startingPrice: z.number().int().positive(),
});

export type GiftCardBrand = (typeof giftCardBrands)[number];
export type GiftCardProduct = z.infer<typeof giftCardProductSchema>;
