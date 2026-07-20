"use client";

import { Check, Lightbulb, CalendarClock } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { ReviewCard } from "@/lib/data/queries";

/**
 * One card of the deck, in the same visual language as the quiz runner so a
 * student recognises the question type instantly.
 *
 * The one deliberate difference from the quiz: after the reveal there is no
 * red. A missed card is the reason this screen exists, so it is coloured amber
 * — "look here" — rather than rose, which the product uses for failure.
 */
export function ReviewCardView({
  card,
  selected,
  revealed,
  schedule,
  onSelect,
}: {
  card: ReviewCard;
  selected: number | null;
  revealed: boolean;
  schedule: string | null;
  onSelect: (index: number) => void;
}) {
  const { t, pick } = useI18n();

  const { question } = card;
  const options = pick(question.options_ar, question.options_en);
  const correct = revealed && selected === question.correct_index;

  return (
    <Card className={cn("transition-colors", revealed && (correct ? "border-emerald-200" : "border-amber-200"))}>
      <div className="flex flex-wrap items-center gap-2">
        <Chip tone="violet">{t("review.from")}</Chip>
        <span className="text-sm font-medium text-slate-500">
          {pick(card.quizTitleAr, card.quizTitleEn)}
        </span>
      </div>

      <h2 className="mt-3 text-lg font-semibold leading-relaxed text-slate-900">
        {pick(question.prompt_ar, question.prompt_en)}
      </h2>

      {/* Code always reads left-to-right, even on an Arabic page. */}
      {question.code_snippet && (
        <pre
          dir="ltr"
          className="code-ltr mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-start text-[13px] leading-relaxed text-slate-200"
        >
          {question.code_snippet}
        </pre>
      )}

      <div className={cn("mt-5 gap-2", question.type === "true_false" ? "grid grid-cols-2" : "grid")}>
        {options.map((option, i) => {
          const isCorrect = i === question.correct_index;
          const isPicked = i === selected;

          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              disabled={revealed}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-4 text-start transition",
                !revealed && "border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/40",
                !revealed && isPicked && "border-brand-500 bg-brand-50 ring-1 ring-brand-500",
                revealed && isCorrect && "border-emerald-300 bg-emerald-50",
                revealed && isPicked && !isCorrect && "border-amber-300 bg-amber-50",
                revealed && !isCorrect && !isPicked && "border-slate-200 bg-white opacity-60",
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                  !revealed && "border-slate-300 text-slate-400",
                  revealed && isCorrect && "border-emerald-500 bg-emerald-500 text-white",
                  revealed && isPicked && !isCorrect && "border-amber-500 bg-amber-500 text-white",
                  revealed && !isCorrect && !isPicked && "border-slate-200 text-slate-300",
                )}
              >
                {revealed && isCorrect ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>

              <span
                className={cn(
                  "text-sm",
                  revealed && isCorrect
                    ? "font-semibold text-emerald-900"
                    : revealed && isPicked
                      ? "font-medium text-amber-900"
                      : "text-slate-700",
                )}
              >
                {option}
              </span>

              {revealed && isPicked && !isCorrect && (
                <span className="ms-auto shrink-0 text-xs font-medium text-amber-700">
                  {t("review.yourPick")}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {!revealed && <p className="mt-4 text-xs text-slate-400">{t("review.hint.keys")}</p>}

      {revealed && (
        <div className="mt-5 space-y-3">
          <div
            className={cn(
              "rounded-xl p-4",
              correct ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900",
            )}
          >
            <p className="flex items-center gap-2 font-semibold">
              {!correct && <Lightbulb className="h-4 w-4 shrink-0" />}
              {correct ? t("review.correct.title") : t("review.miss.title")}
            </p>
            {!correct && <p className="mt-1 text-sm leading-relaxed opacity-90">{t("review.miss.body")}</p>}
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500">{t("review.explanation")}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {pick(question.explanation_ar, question.explanation_en)}
            </p>
          </div>

          {schedule && (
            <p className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <CalendarClock className="h-4 w-4 shrink-0 text-brand-500" />
              {schedule}
            </p>
          )}
        </div>
      )}
    </Card>
  );
}
