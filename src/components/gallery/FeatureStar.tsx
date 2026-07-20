"use client";

import { Star } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

/**
 * The teacher's star. One featured project per class, enforced server-side, so
 * pressing it on a second project quietly moves the honour rather than stacking
 * — which is the behaviour a teacher expects and the reason the tooltip says so.
 */
export function FeatureStar({
  featured,
  pending,
  onToggle,
  className,
}: {
  featured: boolean;
  pending: boolean;
  onToggle: () => void;
  className?: string;
}) {
  const { t } = useI18n();
  const label = featured ? t("gallery.featured.unset") : t("gallery.featured.set");

  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={pending}
      aria-pressed={featured}
      aria-label={label}
      title={featured ? label : `${label} — ${t("gallery.featured.oneOnly")}`}
      className={cn(
        "btn-ghost p-2 transition disabled:opacity-50 motion-reduce:transition-none",
        featured ? "text-amber-500 hover:bg-amber-50" : "text-slate-300 hover:bg-amber-50 hover:text-amber-500",
        className,
      )}
    >
      <Star className={cn("h-4 w-4", featured && "fill-current")} />
    </button>
  );
}
