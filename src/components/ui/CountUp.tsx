"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  decimals?: number;
  duration?: number;
};

const format = (n: number, decimals: number) =>
  decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString("en-US");

/**
 * Counts up each time it is scrolled into view (1.6s ease-out); resets once fully off screen.
 * Renders the final value on the server and under prefers-reduced-motion.
 */
export function CountUp({ value, decimals = 0, duration = 1600 }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(format(value, decimals));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let running = false;
    setShown(format(0, decimals));
    const io = new IntersectionObserver(
      ([entry]) => {
        // Fully off screen: reset so the count replays on the next visit.
        if (!entry.isIntersecting) {
          cancelAnimationFrame(raf);
          running = false;
          setShown(format(0, decimals));
          return;
        }
        if (running || entry.intersectionRatio < 0.4) return;
        running = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setShown(format(value * (1 - Math.pow(1 - p, 3)), decimals));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: [0, 0.4] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, decimals, duration]);

  return (
    <span ref={ref} aria-hidden="true">
      {shown}
    </span>
  );
}
