"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { giftCards, type GiftCardId } from "./gift-cards";
import styles from "./hero.module.css";

// Coordinates are in the 1440px-wide design space; `--u` scales them in CSS.
type Point = { x: number; y: number };

const backPanes: Point[] = Array.from({ length: 3 }, (_, i) => ({
  x: 715 + 122 * (i + 1),
  y: 108 - 48 * (i + 1),
}));

const frontPanes: Point[] = Array.from({ length: 3 }, (_, i) => ({
  x: 200 - 128 * i,
  y: 424 + 54 * i,
}));

function Pane({
  x,
  y,
  index,
  active,
}: Point & { index: number; active: GiftCardId }) {
  return (
    <div
      className={styles.card}
      style={{ "--x": x, "--y": y, "--i": index } as CSSProperties}
    >
      <div className={styles.ripple} data-brand={active}>
        <div className={cn(styles.shape, styles.pane, styles.frosted)}>
          {giftCards.map(({ id }) => (
            <span
              key={id}
              className={styles.tint}
              data-brand={id}
              data-active={id === active}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Layer({
  pointerX,
  pointerY,
  depth,
  children,
}: {
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  depth: number;
  children: ReactNode;
}) {
  const x = useTransform(pointerX, [-1, 1], [-depth, depth]);
  const y = useTransform(pointerY, [-1, 1], [-depth * 0.6, depth * 0.6]);
  return (
    <motion.div className={styles.layer} style={{ x, y }}>
      {children}
    </motion.div>
  );
}

export function CardFan({
  active,
  onSelect,
  pointerX,
  pointerY,
}: {
  active: GiftCardId;
  onSelect: (id: GiftCardId) => void;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const pointer = { pointerX, pointerY };
  return (
    <div className={styles.stage} dir="ltr">
      <div className={styles.scene}>
        {giftCards.map(({ id }) => (
          <div
            key={id}
            className={styles.glow}
            data-brand={id}
            data-active={id === active}
          />
        ))}
        <Layer {...pointer} depth={6}>
          {backPanes
            .map((point, i) => (
              <Pane key={i} {...point} index={i + 1} active={active} />
            ))
            .reverse()}
        </Layer>
        <Layer {...pointer} depth={14}>
          {giftCards.map(({ id, image, alt }) => (
            <div key={id} className={styles.slot} data-active={id === active}>
              <div
                className={styles.card}
                style={{ "--x": 0, "--y": 0, "--i": 0 } as CSSProperties}
              >
                {/* Pointer shortcut; the labelled buttons serve keyboards. */}
                <div
                  className={cn(styles.shape, styles.solid)}
                  onClick={() => onSelect(id)}
                >
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    preload
                    draggable={false}
                    sizes="(min-width: 1024px) 32vw, 64vw"
                  />
                  <span className={styles.shade} />
                </div>
              </div>
            </div>
          ))}
        </Layer>
        <Layer {...pointer} depth={26}>
          {frontPanes.map((point, i) => (
            <Pane key={i} {...point} index={i + 1} active={active} />
          ))}
        </Layer>
      </div>
    </div>
  );
}
