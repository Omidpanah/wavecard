"use client";

import {
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useState, type PointerEvent } from "react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/layout/container";
import { BrandIcon } from "@/components/icons";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { CardFan } from "./card-fan";
import { giftCards, type GiftCardId } from "./gift-cards";
import styles from "./hero.module.css";

const spring = { stiffness: 90, damping: 20 };

export function HeroScene() {
  const [active, setActive] = useState<GiftCardId>("googlePlay");
  const reducedMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const pointerX = useSpring(targetX, spring);
  const pointerY = useSpring(targetY, spring);
  const activeLabel = giftCards.find(({ id }) => id === active)?.label;

  function trackPointer(event: PointerEvent<HTMLElement>) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    targetX.set(((event.clientX - box.left) / box.width) * 2 - 1);
    targetY.set(((event.clientY - box.top) / box.height) * 2 - 1);
  }

  function resetPointer() {
    targetX.set(0);
    targetY.set(0);
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={styles.hero}
        aria-labelledby="hero-title"
        onPointerMove={trackPointer}
        onPointerLeave={resetPointer}
      >
        <CardFan
          active={active}
          onSelect={setActive}
          pointerX={pointerX}
          pointerY={pointerY}
        />
        <Container className="pointer-events-none h-full">
          <div className="relative flex h-full flex-col gap-8 pt-[92cqw] *:pointer-events-auto lg:block lg:pt-0">
            <div className="order-last lg:absolute lg:end-0 lg:top-28 lg:w-[calc(var(--u)*236)] xl:top-32">
              <p className="text-sm leading-7 text-white/65 lg:text-xs lg:leading-6 xl:text-sm xl:leading-7">
                {siteConfig.name} گیفت کارت اپل و گوگل پلی را در چند قدم ساده به
                دستتان می‌رساند.{" "}
                <strong className="font-medium text-white">
                  انتخاب کنید، بخرید و استفاده کنید.
                </strong>
              </p>
            </div>
            <div className="lg:absolute lg:start-0 lg:bottom-14">
              <h1
                id="hero-title"
                className="text-4xl leading-[1.45] font-light sm:text-5xl lg:text-[clamp(2.25rem,3.6cqw,3.25rem)] lg:leading-[1.4]"
              >
                <span className="block">دنیای</span>
                <span className="block overflow-hidden font-bold">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={active}
                      className="block"
                      initial={{ y: "70%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-70%", opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      {activeLabel}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span className="block">در دستان شما.</span>
              </h1>
              <ButtonLink
                href="#brands"
                className="mt-6 h-14 px-9 text-base lg:mt-8"
              >
                خرید گیفت کارت
              </ButtonLink>
            </div>
            <div
              role="group"
              aria-label="انتخاب گیفت کارت"
              className="flex w-fit gap-1 rounded-full border border-white/10 bg-neutral-900/70 p-1.5 backdrop-blur-xl lg:absolute lg:bottom-14 lg:left-1/2 lg:-translate-x-1/2"
            >
              {giftCards.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={id === active}
                  onClick={() => setActive(id)}
                  className={cn(
                    "relative flex h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                    id === active
                      ? "text-white"
                      : "text-white/60 hover:bg-white/8 hover:text-white",
                  )}
                >
                  {id === active && (
                    <motion.span
                      layoutId="hero-active-card"
                      className="absolute inset-0 rounded-full bg-white/15"
                      transition={{
                        type: "spring",
                        bounce: 0,
                        visualDuration: 0.35,
                      }}
                    />
                  )}
                  <BrandIcon name={id} className="relative size-4" />
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
