"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  ClipboardCheck,
  Clock,
  Code2,
  Copy,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip, PlaceholderNote } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Lesson } from "@/types";

/**
 * The lesson page. Reading, then a worked example, then "now you try" — the
 * order a teacher would use, so the page can carry a lesson on its own if a
 * student is catching up at home.
 */
export function LessonDetail({
  lesson,
  status,
  nextSlug,
  nextTitleAr,
  nextTitleEn,
  explainCode,
}: {
  lesson: Lesson;
  status: "passed" | "in_progress" | "not_started";
  nextSlug: string | null;
  nextTitleAr: string | null;
  nextTitleEn: string | null;
  explainCode: (code: string, lang: "ar" | "en") => Promise<string>;
}) {
  const { t, pick, dir } = useI18n();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const statusChip = {
    passed: { tone: "emerald" as const, label: t("lesson.completed") },
    in_progress: { tone: "amber" as const, label: t("lesson.inProgress") },
    not_started: { tone: "slate" as const, label: t("lesson.notStarted") },
  }[status];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          href="/lessons"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700"
        >
          <Arrow className="h-4 w-4 rotate-180" />
          {t("lessons.title")}
        </Link>

        <div className="flex items-start gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-3xl">
            {lesson.icon}
          </span>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
              {pick(lesson.title_ar, lesson.title_en)}
            </h1>
            <p className="mt-2 leading-relaxed text-slate-600">
              {pick(lesson.description_ar, lesson.description_en)}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Chip tone={statusChip.tone}>{statusChip.label}</Chip>
              <Chip tone={lesson.difficulty === "beginner" ? "emerald" : "amber"}>
                {t(`difficulty.${lesson.difficulty}`)}
              </Chip>
              <Chip>
                {t("common.grade")} {lesson.grade_level}
              </Chip>
              <Chip>
                <Clock className="h-3 w-3" />
                {lesson.estimated_minutes} {t("common.minutes")}
              </Chip>
            </div>
          </div>
        </div>
      </div>

      {/* Content steps */}
      <div className="space-y-4">
        {lesson.steps.map((step, i) => (
          <Card key={step.id}>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-600 text-xs font-bold text-white">
                {i + 1}
              </span>
              <h2 className="font-bold text-slate-900">{pick(step.title_ar, step.title_en)}</h2>
            </div>

            <div className="whitespace-pre-line leading-relaxed text-slate-600">
              {pick(step.body_ar, step.body_en)}
            </div>

            {step.example_code && <ExampleBlock code={step.example_code} explainCode={explainCode} />}
          </Card>
        ))}
      </div>

      {/* The two things the student actually does. */}
      <div className="grid gap-4 sm:grid-cols-2">
        {lesson.exercise && (
          <Link href={`/lessons/${lesson.slug}/exercise`}>
            <Card hover className="h-full border-brand-200 bg-brand-50/40">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Code2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{t("lesson.exercise")}</h3>
                  <p className="text-xs text-slate-500">
                    {lesson.exercise.points} {t("common.points")}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                {pick(lesson.exercise.title_ar, lesson.exercise.title_en)}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                {t("lesson.startExercise")}
                <Arrow className="h-4 w-4" />
              </span>
            </Card>
          </Link>
        )}

        {lesson.quiz_id && (
          <Link href={`/quiz/${lesson.quiz_id}`}>
            <Card hover className="h-full border-emerald-200 bg-emerald-50/40">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{t("lesson.quiz")}</h3>
                  <p className="text-xs text-slate-500">{t("quiz.result.excellent")}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600">{pick(lesson.title_ar, lesson.title_en)}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                {t("lesson.startQuiz")}
                <Arrow className="h-4 w-4" />
              </span>
            </Card>
          </Link>
        )}
      </div>

      {nextSlug && (
        <Link
          href={`/lessons/${nextSlug}`}
          className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-card"
        >
          <div>
            <p className="text-xs text-slate-400">{t("ex.nextLesson")}</p>
            <p className="mt-0.5 font-semibold text-slate-800">{pick(nextTitleAr!, nextTitleEn!)}</p>
          </div>
          <Arrow className="h-5 w-5 text-brand-500" />
        </Link>
      )}
    </div>
  );
}

/** A worked example, with copy and an "explain this to me" button. */
function ExampleBlock({
  code,
  explainCode,
}: {
  code: string;
  explainCode: (code: string, lang: "ar" | "en") => Promise<string>;
}) {
  const { t, lang } = useI18n();
  const [copied, setCopied] = useState(false);
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function explain() {
    setLoading(true);
    setExplanation(await explainCode(code, lang));
    setLoading(false);
  }

  return (
    <div className="mt-4">
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
          <span className="text-xs font-medium text-slate-400">{t("lesson.example")}</span>

          <div className="flex gap-1">
            <button
              onClick={copy}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? t("lesson.copied") : t("lesson.copy")}
            </button>

            <button
              onClick={explain}
              disabled={loading}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-violet-300 transition hover:bg-slate-800 disabled:opacity-50"
            >
              <Bot className="h-3.5 w-3.5" />
              {loading ? t("lesson.aiExplaining") : t("lesson.aiExplain")}
            </button>
          </div>
        </div>

        <pre className="code-ltr overflow-x-auto p-4 text-[13px] leading-relaxed text-slate-200">{code}</pre>
      </div>

      {explanation && (
        <div className="mt-3 rounded-xl border border-violet-100 bg-violet-50/60 p-4">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-violet-700">
            <Sparkles className="h-3.5 w-3.5" />
            {t("ai.explain.title")}
            <span className="chip bg-violet-100 text-[10px] text-violet-700">{t("ai.mock")}</span>
          </p>
          <div className={cn("whitespace-pre-line text-sm leading-relaxed text-slate-700")}>{explanation}</div>
          <PlaceholderNote>{t("ai.panel.logged")}</PlaceholderNote>
        </div>
      )}
    </div>
  );
}
