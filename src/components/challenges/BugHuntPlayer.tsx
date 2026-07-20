"use client";

import { useEffect, useState } from "react";
import { Check, Search } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

/**
 * Bug hunt: every line is a button.
 *
 * The gutter numbers are not decoration — they are the vocabulary a student
 * needs when a real error message says "line 12", so the challenge that teaches
 * debugging is also the one that teaches reading a stack trace.
 */
export function BugHuntPlayer({
  lines,
  detail,
  locked,
  onChange,
}: {
  lines: string[];
  detail: Record<string, boolean> | null;
  locked: boolean;
  /** 1-based line number, as the grader expects. */
  onChange: (line: number | null) => void;
}) {
  const { t } = useI18n();
  const [picked, setPicked] = useState<number | null>(null);

  useEffect(() => onChange(picked), [picked, onChange]);

  const verdict = detail ? detail.answer === true : null;

  return (
    <div className="space-y-3">
      <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
        <Search className="h-4 w-4 text-amber-500" />
        {t("chl.bug.pick")}
      </p>

      {/* The code block owns its own direction; the numbers ride the same LTR
          flow so the gutter is on the side a code editor puts it. */}
      <div dir="ltr" className="overflow-hidden rounded-xl bg-slate-900 py-2">
        {lines.map((line, i) => {
          const number = i + 1;
          const selected = picked === number;
          const marked = selected && verdict !== null;

          return (
            <button
              key={i}
              type="button"
              disabled={locked}
              onClick={() => setPicked(number)}
              aria-pressed={selected}
              aria-label={t("chl.bug.line", { n: number })}
              className={cn(
                "flex w-full items-start gap-3 px-3 py-1.5 text-left transition",
                "focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand-400",
                marked && verdict
                  ? "bg-emerald-500/25"
                  : marked
                    ? "bg-amber-400/20"
                    : selected
                      ? "bg-brand-500/25"
                      : "hover:bg-white/5",
                locked && !selected && "cursor-default",
              )}
            >
              <span
                className={cn(
                  "w-6 shrink-0 select-none text-right font-mono text-xs leading-6",
                  selected ? "text-white" : "text-slate-500",
                )}
              >
                {number}
              </span>

              <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre font-mono text-[13px] leading-6 text-slate-200">
                {line}
              </code>

              {marked && (
                <span className="shrink-0 pt-1">
                  {verdict ? (
                    <Check className="h-4 w-4 text-emerald-300" />
                  ) : (
                    <span className="text-[11px] font-medium text-amber-200">{t("chl.bug.yourPick")}</span>
                  )}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
