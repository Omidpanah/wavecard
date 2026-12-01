import { Container } from "@/components/layout/container";
import { BrandIcon, type BrandIconName } from "@/components/icons";
import { HeroScene } from "./hero-scene";
import styles from "./hero.module.css";

const brands: { icon: BrandIconName; label: string }[] = [
  { icon: "apple", label: "اپل" },
  { icon: "googlePlay", label: "گوگل پلی" },
  { icon: "playstation", label: "پلی‌استیشن" },
  { icon: "steam", label: "استیم" },
];

export function Hero() {
  return (
    <>
      <div className={styles.frame}>
        <HeroScene />
      </div>
      <section
        id="brands"
        aria-labelledby="brands-title"
        className="mt-16 lg:mt-24"
      >
        <Container>
          <div className="flex flex-col items-center justify-center gap-6 border-b border-white/10 pb-10 text-sm text-white/55 lg:flex-row lg:gap-12">
            <h2 id="brands-title">کارت‌های ما</h2>
            <ul className="grid grid-cols-2 gap-x-12 gap-y-5 sm:flex">
              {brands.map(({ icon, label }) => (
                <li key={icon} className="flex items-center gap-3">
                  <BrandIcon name={icon} className="size-6 shrink-0" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
