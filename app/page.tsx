import { Faq } from "@/components/sections/faq/faq";
import { Hero } from "@/components/sections/hero/hero";
import { PopularProducts } from "@/components/sections/popular-products/popular-products";

export default function Home() {
  return (
    <main className="flex-1 pb-24 lg:pb-32">
      <Hero />
      <PopularProducts />
      <Faq />
    </main>
  );
}
