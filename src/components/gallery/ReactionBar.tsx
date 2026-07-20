"use client";

import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";
import type { ProjectExtras } from "@/lib/data/queries";
import type { ReactionKind } from "@/types";
import { totalReactions, type ReactionOption } from "./types";

/**
 * The four reactions, replacing the old single heart.
 *
 * Why four fixed reactions and not comments: a free-text box in a class of
 * thirteen-year-olds is a moderation surface somebody has to staff, every day,
 * forever — and a school pilot has nobody to staff it. But a single "like" was
 * too blunt to say anything: it can't tell a classmate whether you admired the
 * idea, the thinking, the design, or the joke. These four can, and not one of
 * them can be turned into an insult, which is the property that makes them
 * safe to ship unmoderated.
 *
 * Presentational only — the toggle logic and optimistic state live in
 * GalleryView, so the grid and the open detail dialog can never disagree about
 * the same project's counts.
 */
export function ReactionBar({
  extras,
  options,
  interactive,
  size = "sm",
  onReact,
  className,
}: {
  extras: ProjectExtras;
  options: ReactionOption[];
  /** False on your own project: you see the counts, not the controls. */
  interactive: boolean;
  size?: "sm" | "md";
  onReact: (kind: ReactionKind) => void;
  className?: string;
}) {
  const { t } = useI18n();
  const total = totalReactions(extras);

  if (!interactive) {
    return (
      <div className={cn("flex flex-wrap items-center gap-1.5", className)}>
        {total === 0 ? (
          <span className="text-xs text-slate-400">{t("gallery.reaction.none")}</span>
        ) : (
          options
            .filter((option) => extras.reactions[option.kind] > 0)
            .map((option) => (
              <span
                key={option.kind}
                title={t(`gallery.reaction.${option.kind}`)}
                className={cn(
                  "chip bg-slate-100 text-slate-600",
                  size === "md" && "px-3 py-1.5 text-sm",
                )}
              >
                <span aria-hidden>{option.emoji}</span>
                <span className="font-semibold">{extras.reactions[option.kind]}</span>
                <span className="sr-only">{t(`gallery.reaction.${option.kind}`)}</span>
              </span>
            ))
        )}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-1.5", className)} role="group" aria-label={t("gallery.reaction.hint")}>
      {options.map((option) => {
        const mine = extras.myReaction === option.kind;
        const count = extras.reactions[option.kind];
        const label = t(`gallery.reaction.${option.kind}`);

        return (
          <button
            key={option.kind}
            type="button"
            onClick={() => onReact(option.kind)}
            aria-pressed={mine}
            aria-label={`${label} — ${count}`}
            title={label}
            className={cn(
              "chip border transition hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none",
              size === "md" && "px-3 py-1.5 text-sm",
              mine
                ? "border-brand-300 bg-brand-50 text-brand-700 shadow-sm"
                : "border-transparent bg-slate-100 text-slate-500 hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700",
            )}
          >
            <span aria-hidden className={cn(size === "md" ? "text-base" : "text-sm")}>
              {option.emoji}
            </span>
            {size === "md" && <span className="font-medium">{label}</span>}
            <span className="font-semibold tabular-nums">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
