"use client";

import { useEffect, useState } from "react";
import { Check, Terminal } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

/**
 * Predict-the-output.
 *
 * The code block is read-only and deliberately styled like a terminal rather
 * than an editor: the student is being asked to *run it in their head*, and an
 * editable-looking box invites them to reach for a computer instead — which is
 * exactly the habit this challenge exists to replace.
 */
export function PredictOutputPlayer({
  code,
  options,
  detail,
  locked,
  onChange,
}: {
  code: string;
  options: string[];
  detail: Record<string, boolean> | null;
  locked: boolean;
  onChange: (choice: number | null) => void;
}) {
  const { t } = useI18n();
  const [choice, setChoice] = useState<number | null>(null);

  useEffect(() => onChange(choice), [choice, onChange]);

  const verdict = detail ? detail.answer === true : null;

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
          <Terminal className="h-3.5 w-3.5" />
          {t("chl.predict.code")}
        </p>
        <pre className="code-ltr overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-[13px] leading-relaxed text-slate-200">
          {code}
        </pre>
      </div>

      <fieldset disabled={locked}>
        <legend className="mb-2 text-sm font-semibold text-slate-700">{t("chl.predict.pick")}</legend>

        <div className="grid gap-2 sm:grid-cols-2">
          {options.map((option, i) => {
            const selected = choice === i;
            // Only the student's own pick is marked. The server never sends the
            // correct index, so nothing here can quietly reveal it.
            const marked = selected && verdict !== null;

            return (
              <button
                key={i}
                type="button"
                onClick={() => setChoice(i)}
                aria-pressed={selected}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-4 text-start transition",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
                  marked && verdict
                    ? "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500"
                    : marked
                      ? "border-amber-400 bg-amber-50 ring-1 ring-amber-400"
                      : selected
                        ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500"
                        : "border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/40",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                    selected
                      ? "border-transparent bg-brand-600 text-white"
                      : "border-slate-300 text-slate-400",
                    marked && verdict && "bg-emerald-600",
                    marked && !verdict && "bg-amber-500",
                  )}
                >
                  {selected ? <Check className="h-3.5 w-3.5" /> : String.fromCharCode(65 + i)}
                </span>

                {/* The options are program output, so they stay LTR too. */}
                <code dir="ltr" className="min-w-0 flex-1 font-mono text-sm text-slate-800">
                  {option}
                </code>

                {marked && (
                  <span className="shrink-0 text-[11px] font-medium text-slate-500">
                    {t("chl.predict.yourPick")}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
