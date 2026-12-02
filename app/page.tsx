import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero/hero";
import { PopularProducts } from "@/components/sections/popular-products/popular-products";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-24">
        <Hero />
        <PopularProducts />
      </main>
    </>
  );
}
