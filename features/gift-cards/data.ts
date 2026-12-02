import type { GiftCardProduct } from "./schemas";

// Placeholder catalogue until the products API exists. Prices are examples.
export const popularGiftCards: GiftCardProduct[] = [
  {
    id: "apple-us",
    title: "گیفت کارت اپل آمریکا",
    brand: "apple",
    region: "آمریکا",
    startingPrice: 672_061,
  },
  {
    id: "google-play-us",
    title: "گیفت کارت گوگل پلی آمریکا",
    brand: "googlePlay",
    region: "آمریکا",
    startingPrice: 598_400,
  },
  {
    id: "playstation-us",
    title: "گیفت کارت پلی‌استیشن آمریکا",
    brand: "playstation",
    region: "آمریکا",
    startingPrice: 1_215_315,
  },
  {
    id: "steam-global",
    title: "گیفت کارت استیم",
    brand: "steam",
    region: "جهانی",
    startingPrice: 540_105,
  },
  {
    id: "apple-tr",
    title: "گیفت کارت اپل ترکیه",
    brand: "apple",
    region: "ترکیه",
    startingPrice: 189_900,
  },
  {
    id: "google-play-tr",
    title: "گیفت کارت گوگل پلی ترکیه",
    brand: "googlePlay",
    region: "ترکیه",
    startingPrice: 164_500,
  },
];
