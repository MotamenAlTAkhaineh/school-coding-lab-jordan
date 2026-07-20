"use client";

import { useState } from "react";
import { Check, Copy, NotebookPen } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, PlaceholderNote } from "@/components/ui";
import type { Lang, Lesson } from "@/types";

export function LessonPlanPanel({
  lessons,
  classId,
  requestPlan,
}: {
  lessons: Lesson[];
  classId: string | null;
  requestPlan: (lessonId: string, classId: string | null, lang: Lang) => Promise<string>;
}) {
  const { t, lang, pick } = useI18n();
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? "");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  async function run() {
    setLoading(true);
    setCopied(false);
    const text = await requestPlan(lessonId, classId, lang);
    setPlan(text);
    setFailed(!text.trim());
    setLoading(false);
  }

  async function copy() {
    await navigator.clipboard.writeText(plan);
    setCopied(true);
  }

  return (
    <Card>
      <CardHeader
        title={t("tt.plan.title")}
        subtitle={t("tt.plan.subtitle")}
        icon={<NotebookPen className="h-[18px] w-[18px]" />}
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[200px] flex-1">
            <label className="label" htmlFor="plan_lesson">
              {t("teacher.selectLesson")}
            </label>
            <select
              id="plan_lesson"
              value={lessonId}
              onChange={(e) => setLessonId(e.target.value)}
              className="field"
            >
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.position}. {pick(l.title_ar, l.title_en)}
                </option>
              ))}
            </select>
          </div>

          <button onClick={run} disabled={loading || !lessonId} className="btn-ai">
            <NotebookPen className="h-4 w-4" />
            {loading ? t("tt.plan.generating") : t("tt.plan.action")}
          </button>
        </div>

        {/* The grounding in this class's real mistakes is the whole reason to
            use this instead of any generic plan generator — say so. */}
        <PlaceholderNote>{classId ? t("tt.plan.grounding") : t("tt.plan.noClass")}</PlaceholderNote>

        {failed && <p className="text-sm text-rose-600">{t("tt.plan.failed")}</p>}

        {plan && (
          <div className="space-y-2">
            <button onClick={copy} className="btn-secondary text-sm">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? t("tt.plan.copied") : t("tt.plan.copy")}
            </button>
            <div
              dir="auto"
              className="whitespace-pre-wrap rounded-xl border border-violet-100 bg-violet-50/50 p-4 text-sm leading-relaxed text-slate-700"
            >
              {plan}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
