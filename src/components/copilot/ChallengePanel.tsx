"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Swords } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, PlaceholderNote } from "@/components/ui";
import { AiFailure, ClassSelect, PendingNote, type ClassOption, type LessonOption } from "./shared";
import type { ChallengeKind, Lang } from "@/types";

const KINDS: ChallengeKind[] = ["parsons", "predict_output", "bug_hunt", "fill_blanks"];

/**
 * Unlike the exercise generator this one publishes on success, so the only
 * thing the teacher gets back is a confirmation and a way to go look at it.
 * Showing the generated title is what makes that confirmation believable.
 */
export function ChallengePanel({
  classes,
  lessons,
  generate,
}: {
  classes: ClassOption[];
  lessons: LessonOption[];
  generate: (lessonId: string, kind: ChallengeKind, classId: string, lang: Lang) => Promise<{ ok: boolean; title?: string }>;
}) {
  const { t, lang, pick } = useI18n();
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? "");
  const [kind, setKind] = useState<ChallengeKind>("parsons");
  const [classId, setClassId] = useState(classes[0]?.id ?? "");
  const [created, setCreated] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run() {
    setLoading(true);
    setFailed(false);
    setCreated(null);

    const result = await generate(lessonId, kind, classId, lang);
    if (result.ok) setCreated(result.title ?? "");
    else setFailed(true);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader
        title={t("cp.ch.title")}
        subtitle={t("cp.ch.subtitle")}
        icon={<Swords className="h-[18px] w-[18px]" />}
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[220px] flex-1">
            <label className="label" htmlFor="cp_ch_lesson">
              {t("cp.c.lesson")}
            </label>
            <select
              id="cp_ch_lesson"
              value={lessonId}
              onChange={(e) => setLessonId(e.target.value)}
              className="field"
            >
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.position}. {pick(l.titleAr, l.titleEn)}
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-[180px] flex-1">
            <label className="label" htmlFor="cp_ch_kind">
              {t("cp.ch.kind")}
            </label>
            <select
              id="cp_ch_kind"
              value={kind}
              onChange={(e) => setKind(e.target.value as ChallengeKind)}
              className="field"
            >
              {KINDS.map((k) => (
                <option key={k} value={k}>
                  {t(`cp.ch.kind.${k}`)}
                </option>
              ))}
            </select>
          </div>

          <ClassSelect id="cp_ch_class" classes={classes} value={classId} onChange={setClassId} />
        </div>

        <button onClick={run} disabled={loading || !classId || !lessonId} className="btn-ai">
          <Swords className="h-4 w-4" />
          {loading ? t("cp.ch.generating") : t("cp.ch.action")}
        </button>

        <PendingNote show={loading} />
        <PlaceholderNote>{t("cp.ch.note")}</PlaceholderNote>
        <AiFailure show={failed} />

        {created !== null && (
          <div className="animate-pop flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div className="text-sm">
                <p className="font-semibold text-emerald-900">{t("cp.ch.published")}</p>
                {created && (
                  <p dir="auto" className="mt-0.5 text-emerald-800">
                    {created}
                  </p>
                )}
              </div>
            </div>
            <Link href="/challenges" className="btn-secondary text-sm">
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              {t("cp.ch.goto")}
            </Link>
          </div>
        )}
      </div>
    </Card>
  );
}
