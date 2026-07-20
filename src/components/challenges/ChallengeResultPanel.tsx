"use client";

import Link from "next/link";
import { ArrowLeft, Clock, RotateCcw, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";
import type { ChallengeKind } from "@/types";
import type { ChallengeResultView } from "@/lib/data/actions-v04";
import { AccuracyRing } from "./AccuracyRing";

/**
 * The result panel, shared by all four kinds.
 *
 * It reports what went right and nothing else. There is no "wrong" anywhere on
 * this screen: a Parsons attempt with seven of eight lines placed says "7 من 8
 * في مكانها الصحيح", because that is both the truthful reading and the one a
 * student will act on. The marked-up attempt underneath is where the detail
 * lives — a student can see which specific line moved them, in the arrangement
 * they themselves built.
 *
 * Confetti is reserved for a fully correct answer. Celebrating a near miss the
 * same way would make the celebration mean nothing, which costs more than it
 * gains.
 */
export function ChallengeResultPanel({
  result,
  kind,
  seconds,
  timedOut,
  next,
  onRetry,
}: {
  result: ChallengeResultView;
  kind: ChallengeKind;
  seconds: number;
  timedOut: boolean;

  next: { id: string; titleAr: string; titleEn: string } | null;
  onRetry: () => void;
}) {
  const { t, pick } = useI18n();

  const partial = kind === "parsons" || kind === "fill_blanks";
  const entries = Object.values(result.detail);
  const right = entries.filter(Boolean).length;

  // The denominator is the number of slots the student was asked to fill —
  // which is NOT the size of `detail`. On Parsons, grading also writes a false
  // entry for every distractor left in the answer, so counting the whole map
  // told a student "6 من 7" on a puzzle that only ever had 6 real lines. The
  // 7 referred to nothing they could see.
  const total = partial && result.slots > 0 ? result.slots : entries.length;

  const headline = result.correct
    ? t("chl.result.perfect")
    : result.accuracy >= 50
      ? t("chl.result.close")
      : t("chl.result.again");

  const summary = partial
    ? result.correct
      ? t(kind === "parsons" ? "chl.result.parsonsAll" : "chl.result.fillAll")
      : t(kind === "parsons" ? "chl.result.parsons" : "chl.result.fill", { right, total })
    : result.correct
      ? t("chl.result.hit")
      : t("chl.result.miss");

  const tone = result.correct
    ? "border-emerald-200 bg-emerald-50"
    : result.accuracy >= 50
      ? "border-brand-200 bg-brand-50"
      : "border-amber-200 bg-amber-50";

  return (
    <div className="space-y-4">
      {timedOut && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="flex items-center gap-2 font-semibold text-slate-800">
            <Clock className="h-4 w-4 text-slate-400" />
            {t("chl.timeUp.title")}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{t("chl.timeUp.body")}</p>
        </div>
      )}

      <div className={cn("animate-pop rounded-2xl border p-5", tone)}>
        <div className="flex items-center gap-4">
          <AccuracyRing percent={result.accuracy} mastered={result.correct} size={64} />

          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold text-slate-900">{headline}</h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{summary}</p>
          </div>

          {result.xpAwarded > 0 && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-100 px-3 py-2 text-sm font-bold text-amber-800">
              <Zap className="h-4 w-4" />
              {t("chl.result.xp", { xp: result.xpAwarded })}
            </span>
          )}
        </div>

        {result.xpAwarded === 0 && result.correct && (
          <p className="mt-3 text-xs text-slate-500">{t("chl.result.noXp")}</p>
        )}

        <p className="mt-3 text-xs text-slate-400">{t("chl.took", { seconds })}</p>
      </div>

      {result.explanation && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">{t("chl.result.explanation")}</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">{result.explanation}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={onRetry} className="btn-secondary">
          <RotateCcw className="h-4 w-4" />
          {t("chl.result.retry")}
        </button>

        {next ? (
          <Link href={`/challenges/${next.id}`} className="btn-primary">
            {t("chl.result.next")}
            <span className="max-w-[12rem] truncate opacity-80">
              — {pick(next.titleAr, next.titleEn)}
            </span>
          </Link>
        ) : (
          <Link href="/challenges" className="btn-primary">
            <ArrowLeft className="h-4 w-4 flip-x" />
            {t("chl.result.last")}
          </Link>
        )}
      </div>
    </div>
  );
}
