"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Swiper from "swiper";
import { A11y, Keyboard } from "swiper/modules";
import "swiper/css";
import {
  GiftCardProductCard,
  type GiftCardProduct,
} from "@/features/gift-cards";
import { cn } from "@/lib/utils";

const arrowClass =
  "flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent";

/*
 * Swiper's React component creates the slider during render and reads the
 * current time, which Cache Components rejects while prerendering. So the
 * markup is rendered here and Swiper attaches to it after mount.
 */
export function ProductsCarousel({
  products,
  titleId,
  title,
}: {
  products: GiftCardProduct[];
  titleId: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<Swiper | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const syncEdges = (instance: Swiper) =>
      setEdges({ start: instance.isBeginning, end: instance.isEnd });

    const swiper = new Swiper(container, {
      modules: [A11y, Keyboard],
      slidesPerView: "auto",
      // Gaps come from the slides' CSS margins, which Swiper measures itself.
      spaceBetween: 0,
      keyboard: { enabled: true, onlyInViewport: true },
      a11y: {
        containerMessage: title,
        slideLabelMessage: "{{index}} از {{slidesLength}}",
        slideRole: "group",
      },
      on: {
        init: syncEdges,
        slideChange: syncEdges,
        reachBeginning: syncEdges,
        reachEnd: syncEdges,
        resize: syncEdges,
      },
    });
    swiperRef.current = swiper;

    return () => {
      swiper.destroy(true, true);
      swiperRef.current = null;
    };
  }, [title]);

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h2 id={titleId} className="text-2xl font-bold sm:text-3xl">
          {title}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="محصولات قبلی"
            disabled={edges.start}
            onClick={() => swiperRef.current?.slidePrev()}
            className={arrowClass}
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="محصولات بعدی"
            disabled={edges.end}
            onClick={() => swiperRef.current?.slideNext()}
            className={arrowClass}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
      {/*
       * Swiper centres itself with auto margins, hence the `!`.
       * Below lg the slider runs to the screen edges, so the next card peeks in
       * from the edge instead of being cut at the container padding. The
       * vertical padding keeps the card hover border from being clipped.
       */}
      <div
        ref={containerRef}
        dir="rtl"
        className="swiper -mx-6! mt-8 px-6! py-1! lg:mx-0! lg:mt-10 lg:px-0!"
      >
        <div className="swiper-wrapper">
          {products.map((product) => (
            <div
              key={product.id}
              // Sized in CSS, so nothing moves when Swiper starts.
              className={cn(
                "swiper-slide me-4 h-auto! w-[82%]! last:me-0 lg:me-6",
                "sm:w-[calc((100%-16px)/2)]! lg:w-[calc((100%-48px)/3)]!",
                "xl:w-[calc((100%-72px)/4)]!",
              )}
            >
              <GiftCardProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
