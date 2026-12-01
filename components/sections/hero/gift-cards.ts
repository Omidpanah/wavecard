export const giftCards = [
  {
    id: "googlePlay",
    label: "گوگل پلی",
    image: "/images/gift-cards/google-play.webp",
    alt: "گیفت کارت گوگل پلی",
  },
  {
    id: "apple",
    label: "اپل",
    image: "/images/gift-cards/apple.webp",
    alt: "گیفت کارت اپل",
  },
] as const;

export type GiftCardId = (typeof giftCards)[number]["id"];
