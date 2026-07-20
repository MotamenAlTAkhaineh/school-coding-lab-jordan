"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Stethoscope,
  X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { CodeEditor } from "./CodeEditor";
import { Preview } from "./Preview";
import { Confetti } from "@/components/ui/motion";
import { evaluateExercise } from "@/lib/exercise/checker";
import { getBadge } from "@/lib/seed/badges";
import { cn } from "@/lib/utils";
import type { Exercise, ExerciseCheck, ExerciseLanguage } from "@/types";
import type { CheckAnswerResult } from "@/lib/data/actions";
import type { HintResult } from "@/lib/data/actions";

interface Props {
  lessonSlug: string;
  lessonTitleAr: string;
  lessonTitleEn: string;
  exercise: Exercise;
  initialCode: string;
  aiHintsEnabled: boolean;
  nextSlug: string | null;
  checkAnswer: (lessonSlug: string, code: string) => Promise<CheckAnswerResult>;
  requestHint: (
    lessonSlug: string,
    hintIndex: number,
    lang: "ar" | "en",
    studentCode?: string,
  ) => Promise<HintResult>;
  /**
   * "طبيب الأخطاء". Optional so the exercise screen still renders in contexts
   * that don't wire it up (and so it can be removed without a prop-drilling
   * cascade if a school asks for it to be off).
   */
  diagnose?: (
    code: string,
    language: ExerciseLanguage,
    lang: "ar" | "en",
  ) => Promise<{ text: string; disabled: boolean }>;
}

type Feedback =
  | { kind: "idle" }
  | { kind: "pass"; points: number; badge: string | null }
  | { kind: "fail"; failed: ExerciseCheck[]; passedCount: number; totalCount: number };

/**
 * The three-pane exercise screen: instructions, editor, live preview.
 *
 * Checks run client-side for instant feedback, then again on the server when the
 * student presses "Check answer" — the server's verdict is the one that awards
 * points, so a student can't grade themselves by editing the page.
 */
export function ExerciseWorkspace({
  lessonSlug,
  lessonTitleAr,
  lessonTitleEn,
  exercise,
  initialCode,
  aiHintsEnabled,
  nextSlug,
  checkAnswer,
  requestHint,
  diagnose,
}: Props) {
  const { t, lang, pick, dir } = useI18n();
  const router = useRouter();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const [code, setCode] = useState(initialCode);
  const [runKey, setRunKey] = useState(0);
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>({ kind: "idle" });

  const [hintIndex, setHintIndex] = useState(0);
  const [hint, setHint] = useState<string | null>(null);
  const [hintLoading, setHintLoading] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [diagnosing, setDiagnosing] = useState(false);

  // Live checklist — updates as they type, so they can see themselves getting closer.
  const live = evaluateExercise(code, exercise.checks);

  function run() {
    setRunKey((k) => k + 1);
  }

  async function check() {
    setChecking(true);
    run();

    const result = await checkAnswer(lessonSlug, code);

    if (result.allPassed) {
      setFeedback({ kind: "pass", points: result.pointsAwarded, badge: result.newBadge });
      // A short burst, then gone — celebration research says under 2 seconds.
      setCelebrate(true);
      setTimeout(() => setCelebrate(false), 2200);
      router.refresh();
    } else {
      setFeedback({
        kind: "fail",
        failed: exercise.checks.filter((c) => result.failedCheckIds.includes(c.id)),
        passedCount: result.passedCount,
        totalCount: result.totalCount,
      });
    }

    setChecking(false);
  }

  async function askHint() {
    setHintLoading(true);
    // The student's current code goes with the request so a live model can hint
    // at the mistake actually on screen rather than at the exercise in the
    // abstract. The hint *level* is still the lesson author's, not the model's.
    const result = await requestHint(lessonSlug, hintIndex, lang, code);
    setHint(result.text);
    if (!result.disabled && !result.exhausted) setHintIndex((i) => i + 1);
    setHintLoading(false);
  }

  async function askDoctor() {
    if (!diagnose) return;
    setDiagnosing(true);
    setDiagnosis(null);
    const result = await diagnose(code, exercise.language, lang);
    setDiagnosis(result.text);
    setDiagnosing(false);
  }

  function reset() {
    setCode(exercise.starter_code);
    setFeedback({ kind: "idle" });
    setRunKey(0);
  }

  return (
    <div className="-mx-4 -my-6 flex h-[calc(100vh-61px)] flex-col lg:-mx-8 lg:-my-8">
      {celebrate && <Confetti />}
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-4 py-2.5">
        <Link
          href={`/lessons/${lessonSlug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700"
        >
          <Arrow className="h-4 w-4 rotate-180" />
          <span className="hidden sm:inline">{t("ex.backToLesson")}</span>
        </Link>

        <span className="mx-2 hidden truncate text-sm font-semibold text-slate-800 md:inline">
          {pick(exercise.title_ar, exercise.title_en)}
        </span>

        <div className="ms-auto flex flex-wrap items-center gap-2">
          <button onClick={reset} className="btn-ghost" title={t("ex.reset")}>
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            onClick={askHint}
            disabled={hintLoading || !aiHintsEnabled}
            className="btn-ai"
            title={aiHintsEnabled ? t("ex.aiHint") : t("ex.hintsDisabled")}
          >
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">{hintLoading ? t("ai.thinking") : t("ex.aiHint")}</span>
          </button>

          {diagnose && (
            <button
              onClick={askDoctor}
              disabled={diagnosing || !aiHintsEnabled || !code.trim()}
              className="btn-ai"
              title={aiHintsEnabled ? t("ex.doctor") : t("ex.hintsDisabled")}
            >
              <Stethoscope className="h-4 w-4" />
              <span className="hidden sm:inline">{diagnosing ? t("ai.thinking") : t("ex.doctor")}</span>
            </button>
          )}

          <button onClick={run} className="btn-secondary">
            <Play className="h-4 w-4" />
            {t("ex.run")}
          </button>

          <button onClick={check} disabled={checking} className="btn-primary">
            <Check className="h-4 w-4" />
            {checking ? t("ex.checking") : t("ex.check")}
          </button>
        </div>
      </div>

      {/* Three panes. Stacked on tablet, side by side from lg up. */}
      <div className="grid min-h-0 flex-1 grid-rows-3 lg:grid-cols-[minmax(260px,1fr)_1.2fr_1fr] lg:grid-rows-1">
        {/* Instructions */}
        <aside className="min-h-0 overflow-y-auto border-e border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-400">{t("ex.instructions")}</h2>

          <h3 className="mt-2 font-bold text-slate-900">{pick(exercise.title_ar, exercise.title_en)}</h3>

          <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
            {pick(exercise.instructions_ar, exercise.instructions_en)}
          </div>

          {/* Live checklist */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-400">{t("ex.checklist")}</h4>

            <ul className="mt-3 space-y-2">
              {live.results.map(({ check: c, passed }) => (
                <li key={c.id} className="flex items-start gap-2 text-sm">
                  {passed ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                  )}
                  <span className={cn(passed ? "text-slate-400 line-through" : "text-slate-600")}>
                    {pick(c.label_ar, c.label_en)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {hint && (
            <div className="mt-6 rounded-xl border border-violet-200 bg-violet-50 p-4">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-violet-700">
                <Lightbulb className="h-3.5 w-3.5" />
                {t("ex.hintTitle")} {hintIndex > 0 && `${hintIndex}/${exercise.hints_ar.length}`}
              </p>
              <p className="text-sm leading-relaxed text-slate-700">{hint}</p>
              <p className="mt-2 text-[11px] text-violet-500">{t("ai.panel.logged")}</p>
            </div>
          )}

          {diagnosis && (
            <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-sky-700">
                <Stethoscope className="h-3.5 w-3.5" />
                {t("ex.doctorTitle")}
              </p>
              {/* The diagnosis is authored as short numbered steps, so preserve
                  the line breaks rather than reflowing it into a paragraph. */}
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{diagnosis}</p>
              <p className="mt-2 text-[11px] text-sky-600">{t("ex.doctorNote")}</p>
            </div>
          )}

          {!aiHintsEnabled && (
            <p className="mt-4 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
              {t("ex.hintsDisabled")}
            </p>
          )}
        </aside>

        {/* Editor */}
        <section className="flex min-h-0 flex-col border-e border-slate-200 bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
            <span className="text-xs font-medium text-slate-400">{t("ex.editor")}</span>
            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-400">
              {exercise.language}
            </span>
          </div>

          <div className="min-h-0 flex-1">
            <CodeEditor value={code} onChange={setCode} language={exercise.language} />
          </div>
        </section>

        {/* Preview */}
        <section className="flex min-h-0 flex-col bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2">
            <span className="text-xs font-medium text-slate-400">{t("ex.preview")}</span>
            <span className="text-xs text-slate-300">
              {live.passedCount}/{live.totalCount}
            </span>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden">
            <Preview code={code} language={exercise.language} runKey={runKey} />
          </div>

          {feedback.kind !== "idle" && (
            <FeedbackPanel
              feedback={feedback}
              nextSlug={nextSlug}
              onDismiss={() => setFeedback({ kind: "idle" })}
            />
          )}
        </section>
      </div>

      <span className="sr-only">{pick(lessonTitleAr, lessonTitleEn)}</span>
    </div>
  );
}

function FeedbackPanel({
  feedback,
  nextSlug,
  onDismiss,
}: {
  feedback: Exclude<Feedback, { kind: "idle" }>;
  nextSlug: string | null;
  onDismiss: () => void;
}) {
  const { t, pick, dir } = useI18n();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  if (feedback.kind === "pass") {
    return (
      <div className="border-t-2 border-emerald-500 bg-emerald-50 p-4">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🎉</span>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-emerald-800">{t("ex.result.pass")}</p>
            <p className="mt-0.5 text-sm text-emerald-700">
              {t("ex.result.passBody", { points: feedback.points })}
            </p>

            {feedback.badge && <BadgeChip code={feedback.badge} />}

            {nextSlug && (
              <Link href={`/lessons/${nextSlug}`} className="btn-primary mt-3 bg-emerald-600 hover:bg-emerald-700">
                {t("ex.nextLesson")}
                <Arrow className="h-4 w-4" />
              </Link>
            )}
          </div>

          <button onClick={onDismiss} className="btn-ghost p-1.5" aria-label="close">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  // Near-miss gets a warmer headline than a blank page — the difference between
  // "you failed" and "you're one tag away" is the whole ballgame at this age.
  const nearlyThere = feedback.passedCount > 0 && feedback.passedCount >= feedback.totalCount - 1;

  return (
    <div className="border-t-2 border-amber-400 bg-amber-50 p-4">
      <div className="flex items-start gap-3">
        <span className="text-2xl">{nearlyThere ? "💪" : "🤔"}</span>

        <div className="min-w-0 flex-1">
          <p className="font-bold text-amber-900">
            {nearlyThere ? t("ex.result.partial") : t("ex.result.fail")}
          </p>
          <p className="mt-0.5 text-sm text-amber-800">
            {feedback.passedCount}/{feedback.totalCount} — {t("ex.result.failBody")}
          </p>

          <ul className="mt-2 space-y-1.5">
            {feedback.failed.slice(0, 2).map((c) => (
              <li key={c.id} className="flex items-start gap-2 text-sm text-amber-900">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                {pick(c.hint_ar, c.hint_en)}
              </li>
            ))}
          </ul>
        </div>

        <button onClick={onDismiss} className="btn-ghost p-1.5" aria-label="close">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/**
 * Badge names come from the seed, not the dictionary.
 *
 * They used to live in both, which meant every badge added to `badges.ts`
 * silently rendered as the literal string `badge.python_starter.name` until
 * somebody remembered the second file. The seed already carries `name_ar` and
 * `name_en`, so it is the only source of truth — and a new badge can no longer
 * be half-added.
 */
function BadgeChip({ code }: { code: string }) {
  const { pick } = useI18n();
  const badge = getBadge(code);
  if (!badge) return null;

  return (
    <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
      <span aria-hidden>{badge.icon}</span>
      {pick(badge.name_ar, badge.name_en)}
    </p>
  );
}
