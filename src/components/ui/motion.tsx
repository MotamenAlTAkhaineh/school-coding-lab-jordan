"use client";

import { useEffect, useRef, useState } from "react";

/** Counts a number up from 0 on mount. Used by stat cards. */
export function CountUp({ value, duration = 700 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out cubic: fast start, gentle landing.
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);

  return <>{display}</>;
}

const CONFETTI_COLORS = ["#3b66f6", "#f59e0b", "#10b981", "#ec4899", "#8b5cf6", "#f43f5e"];

/**
 * A short, CSS-only celebration burst — under 2 seconds, then gone. Positions
 * are derived from the index (not Math.random) so re-renders are stable.
 */
export function Confetti({ pieces = 28 }: { pieces?: number }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden" aria-hidden>
      {Array.from({ length: pieces }, (_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${(i * 37 + 13) % 100}%`,
            background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            animationDelay: `${(i % 9) * 0.07}s`,
            transform: `scale(${0.7 + (i % 4) * 0.2})`,
          }}
        />
      ))}
    </div>
  );
}
