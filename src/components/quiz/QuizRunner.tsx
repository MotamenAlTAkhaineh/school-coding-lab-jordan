"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Quiz } from "@/types";
import type { QuizResult } from "@/lib/data/actions";

/**
 * One question at a time, with a progress bar. Grading happens on the server;
 * the review screen then shows every question with the correct answer and an
 * explanation — the explanation is the point, not the score.
 */
export function QuizRunner({
  quiz,
  lessonSlug,
  lessonIcon,
  submitQuiz,
}: {
  quiz: Quiz;
  lessonSlug: string | null;
  lessonIcon: string;
  submitQuiz: (quizId: string, answers: Record<string, number>) => Promise<QuizResult>;
}) {
  const { t, pick, dir } = useI18n();
  const Next = dir === "rtl" ? ArrowLeft : ArrowRight;
  const Prev = dir === "rtl" ? ArrowRight : ArrowLeft;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const question = quiz.questions[current];
  const isLast = current === quiz.questions.length - 1;
  const answeredAll = quiz.questions.every((q) => answers[q.id] !== undefined);

  async function submit() {
    if (!answeredAll) {
      setError(true);
      return;
    }
    setSubmitting(true);
    setResult(await submitQuiz(quiz.id, answers));
    setSubmitting(false);
  }

  function retake() {
    setAnswers({});
    setCurrent(0);
    setResult(null);
    setError(false);
  }

  if (result) {
    return (
      <QuizReview
        quiz={quiz}
        answers={answers}
        result={result}
        lessonSlug={lessonSlug}
        onRetake={retake}
      />
    );
  }

  const options = pick(question.options_ar, question.options_en);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{lessonIcon}</span>
          <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
            {pick(quiz.title_ar, quiz.title_en)}
          </h1>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <ProgressBar percent={((current + 1) / quiz.questions.length) * 100} className="flex-1" />
          <span className="shrink-0 text-sm font-medium text-slate-500">
            {t("quiz.question")} {current + 1} {t("quiz.of")} {quiz.questions.length}
          </span>
        </div>
      </div>

      <Card>
        <div className="flex items-start gap-3">
          <Chip tone="brand">{t(`quiz.question`)}</Chip>
          <h2 className="flex-1 text-lg font-semibold leading-relaxed text-slate-900">
            {pick(question.prompt_ar, question.prompt_en)}
          </h2>
        </div>

        {question.code_snippet && (
          <pre className="code-ltr mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-[13px] leading-relaxed text-slate-200">
            {question.code_snippet}
          </pre>
        )}

        <div className={cn("mt-5 gap-2", question.type === "true_false" ? "grid grid-cols-2" : "grid")}>
          {options.map((option, i) => {
            const selected = answers[question.id] === i;
            return (
              <button
                key={i}
                onClick={() => {
                  setAnswers((a) => ({ ...a, [question.id]: i }));
                  setError(false);
                }}
                className={cn(
                  "flex items-center gap-3 rounded-xl border p-4 text-start transition",
                  selected
                    ? "border-brand-500 bg-brand-50 ring-1 ring-brand-500"
                    : "border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/40",
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold",
                    selected ? "border-brand-600 bg-brand-600 text-white" : "border-slate-300 text-slate-400",
                  )}
                >
                  {selected ? <Check className="h-3.5 w-3.5" /> : String.fromCharCode(65 + i)}
                </span>
                <span className={cn("text-sm", selected ? "font-semibold text-brand-900" : "text-slate-700")}>
                  {option}
                </span>
              </button>
            );
          })}
        </div>
      </Card>

      {error && (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
          {t("quiz.answerAll")}
        </p>
      )}

      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="btn-secondary"
        >
          <Prev className="h-4 w-4" />
          {t("common.previous")}
        </button>

        {isLast ? (
          <button onClick={submit} disabled={submitting} className="btn-primary">
            <Check className="h-4 w-4" />
            {submitting ? t("common.loading") : t("quiz.submit")}
          </button>
        ) : (
          <button onClick={() => setCurrent((c) => c + 1)} className="btn-primary">
            {t("common.next")}
            <Next className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Question dots — lets a student jump back to one they skipped. */}
      <div className="flex justify-center gap-1.5">
        {quiz.questions.map((q, i) => (
          <button
            key={q.id}
            onClick={() => setCurrent(i)}
            aria-label={`${t("quiz.question")} ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all",
              i === current
                ? "w-6 bg-brand-600"
                : answers[q.id] !== undefined
                  ? "w-2 bg-brand-300"
                  : "w-2 bg-slate-200",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function QuizReview({
  quiz,
  answers,
  result,
  lessonSlug,
  onRetake,
}: {
  quiz: Quiz;
  answers: Record<string, number>;
  result: QuizResult;
  lessonSlug: string | null;
  onRetake: () => void;
}) {
  const { t, pick } = useI18n();

  const percent = result.maxScore ? Math.round((result.score / result.maxScore) * 100) : 0;

  const verdict =
    percent >= 80
      ? { emoji: "🎉", text: t("quiz.result.excellent"), tone: "emerald" as const }
      : percent >= 50
        ? { emoji: "👍", text: t("quiz.result.good"), tone: "amber" as const }
        : { emoji: "📚", text: t("quiz.result.retry"), tone: "rose" as const };

  const bg = {
    emerald: "from-emerald-500 to-emerald-600",
    amber: "from-amber-500 to-amber-600",
    rose: "from-rose-500 to-rose-600",
  }[verdict.tone];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className={cn("rounded-2xl bg-gradient-to-l p-8 text-center text-white shadow-lift", bg)}>
        <span className="text-5xl">{verdict.emoji}</span>
        <h1 className="mt-3 text-2xl font-bold">{t("quiz.result.title")}</h1>
        <p className="mt-1 text-lg opacity-90">
          {t("quiz.result.score", { score: result.score, max: result.maxScore })}
        </p>
        <p className="mt-3 opacity-90">{verdict.text}</p>

        {result.pointsAwarded > 0 && (
          <p className="mt-4 inline-block rounded-xl bg-white/20 px-4 py-2 text-sm font-semibold">
            ⭐ +{result.pointsAwarded} {t("common.points")}
          </p>
        )}
      </div>

      <p className="text-center text-sm text-slate-400">{t("quiz.saved")}</p>

      <div className="space-y-4">
        <h2 className="font-bold text-slate-900">{t("quiz.review")}</h2>

        {quiz.questions.map((q, i) => {
          const chosen = answers[q.id];
          const correct = chosen === q.correct_index;
          const options = pick(q.options_ar, q.options_en);

          return (
            <Card key={q.id} className={cn(correct ? "border-emerald-200" : "border-rose-200")}>
              <div className="flex items-start gap-3">
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white",
                    correct ? "bg-emerald-500" : "bg-rose-500",
                  )}
                >
                  {correct ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-relaxed text-slate-900">
                    <span className="text-slate-300">{i + 1}.</span> {pick(q.prompt_ar, q.prompt_en)}
                  </p>

                  {q.code_snippet && (
                    <pre className="code-ltr mt-3 overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-200">
                      {q.code_snippet}
                    </pre>
                  )}

                  <div className="mt-3 space-y-1.5">
                    {options.map((opt, oi) => {
                      const isCorrect = oi === q.correct_index;
                      const isChosen = oi === chosen;

                      return (
                        <div
                          key={oi}
                          className={cn(
                            "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm",
                            isCorrect && "bg-emerald-50 font-medium text-emerald-800",
                            isChosen && !isCorrect && "bg-rose-50 font-medium text-rose-800 line-through",
                            !isCorrect && !isChosen && "text-slate-500",
                          )}
                        >
                          {isCorrect && <Check className="h-3.5 w-3.5 shrink-0" />}
                          {isChosen && !isCorrect && <X className="h-3.5 w-3.5 shrink-0" />}
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 rounded-xl bg-slate-50 p-3">
                    <p className="text-xs font-semibold text-slate-500">{t("quiz.explanation")}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      {pick(q.explanation_ar, q.explanation_en)}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button onClick={onRetake} className="btn-secondary">
          <RotateCcw className="h-4 w-4" />
          {t("quiz.retake")}
        </button>

        {lessonSlug && (
          <Link href={`/lessons/${lessonSlug}`} className="btn-primary">
            {t("quiz.backToLesson")}
          </Link>
        )}
      </div>
    </div>
  );
}
