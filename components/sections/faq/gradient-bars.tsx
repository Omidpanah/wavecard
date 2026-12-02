import type { CSSProperties } from "react";
import styles from "./faq.module.css";

const barCount = 15;

/** Height from 30% in the middle to 100% at the edges. */
function barScale(index: number) {
  const position = index / (barCount - 1);
  const fromCenter = Math.abs(position - 0.5) * 2;
  return (30 + 70 * fromCenter ** 1.2) / 100;
}

/** Decorative animated gradient bars behind the FAQ section. */
export function GradientBars() {
  return (
    <div aria-hidden="true" className={styles.bars}>
      {Array.from({ length: barCount }, (_, index) => (
        <div
          key={index}
          className={styles.bar}
          style={
            {
              "--scale": barScale(index),
              "--delay": `${index * 0.1}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
