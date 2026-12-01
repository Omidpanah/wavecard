import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero/hero";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-16">
        <Hero />
      </main>
    </>
  );
}
