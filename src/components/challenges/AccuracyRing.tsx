import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A student's best accuracy on one challenge, as a ring.
 *
 * A ring rather than a bar because these sit on cards in a grid, where a row of
 * bars would read as a ranking. The ring is per-card and says nothing about the
 * card beside it.
 *
 * Note the colour floor: the ramp never goes below amber. `progressColor` drops
 * to rose under 25%, which is right for a gradebook and wrong here — a student
 * looking at their own practice wall should not see a row of red marks for
 * having tried.
 */
export function AccuracyRing({
  percent,
  mastered = false,
  size = 44,
  label,
}: {
  percent: number;
  mastered?: boolean;
  size?: number;
  label?: string;
}) {
  const value = Math.max(0, Math.min(100, Math.round(percent)));
  const stroke = size >= 60 ? 6 : 4;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const colour = mastered
    ? "stroke-emerald-500"
    : value >= 75
      ? "stroke-emerald-500"
      : value >= 50
        ? "stroke-brand-500"
        : "stroke-amber-500";

  return (
    <div
      className="relative shrink-0"
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ?? `${value}%`}
    >
      {/* Rotated so the arc grows from twelve o'clock in both text directions. */}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          className="stroke-slate-100"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - value / 100)}
          className={cn(colour, "transition-[stroke-dashoffset] duration-700 motion-reduce:transition-none")}
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center">
        {mastered ? (
          <Check className={cn("text-emerald-600", size >= 60 ? "h-6 w-6" : "h-4 w-4")} strokeWidth={3} />
        ) : (
          <span
            dir="ltr"
            className={cn("font-bold text-slate-700", size >= 60 ? "text-lg" : "text-[11px]")}
          >
            {value}
          </span>
        )}
      </span>
    </div>
  );
}
