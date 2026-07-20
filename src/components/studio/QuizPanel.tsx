"use client";

import { useState } from "react";
import { FileQuestion, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader } from "@/components/ui";
import { AiFailure, ClassSelect, type ClassOption } from "@/components/copilot/shared";
import {
  BriefFields,
  Notice,
  QuestionList,
  StudioPending,
  briefFormData,
  briefReady,
  emptyBrief,
  type BriefState,
} from "./shared";
import type { QuizDraftView } from "@/lib/data/actions-v05";
import type { Lang } from "@/types";

/**
 * "Here is the worksheet — make me a quiz from it."
 *
 * Unlike the lesson, this publishes the moment it succeeds, so the warning has
 * to be *above* the button rather than in the result. The teacher still gets the
 * full questions to read afterwards, but they are reading something already live
 * in their class, and the copy says exactly that.
 */
export function QuizPanel({
  classes,
  defaultGrade,
  generate,
}: {
  classes: ClassOption[];
  defaultGrade: number;
  generate: (formData: FormData, classId: string, lang: Lang) => Promise<QuizDraftView | null>;
}) {
  const { t, lang } = useI18n();
  const [brief, setBrief] = useState<BriefState>(() => emptyBrief(defaultGrade));
  const [classId, setClassId] = useState(classes[0]?.id ?? "");
  const [quiz, setQuiz] = useState<QuizDraftView | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const ready = briefReady(brief) && Boolean(classId);

  async function run() {
    if (!ready) return;
    setLoading(true);
    setFailed(false);
    setQuiz(null);

    const result = await generate(briefFormData(brief), classId, lang);
    setQuiz(result);
    setFailed(!result);
    setLoading(false);
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          title={t("st.qz.title")}
          subtitle={t("st.qz.subtitle")}
          icon={<FileQuestion className="h-[18px] w-[18px]" />}
        />

        <div className="space-y-4">
          <Notice tone="warn">{t("st.qz.immediate")}</Notice>

          {/* No title field: a quiz's title comes from its source material, and
              one fewer box is one fewer reason not to use this on a Sunday. */}
          <BriefFields idPrefix="st_qz" brief={brief} onChange={setBrief} showTitle={false} />

          <div className="flex flex-wrap items-end gap-3">
            <ClassSelect id="st_qz_class" classes={classes} value={classId} onChange={setClassId} />
            <button onClick={run} disabled={loading || !ready} className="btn-ai">
              <Sparkles className="h-4 w-4" />
              {loading ? t("st.qz.generating") : t("st.qz.action")}
            </button>
          </div>

          {!classId && <p className="text-xs text-amber-700">{t("st.qz.needClass")}</p>}
          {classId && !briefReady(brief) && <p className="text-xs text-slate-400">{t("st.brief.needSomething")}</p>}

          <StudioPending show={loading} />
          <AiFailure show={failed} />
        </div>
      </Card>

      {quiz && (
        <Card className="animate-pop">
          <div className="rounded-xl bg-emerald-50 p-3">
            <p className="text-sm font-semibold text-emerald-900">{t("st.qz.doneTitle")}</p>
            <p className="mt-1 text-sm text-emerald-800">{t("st.qz.doneBody")}</p>
          </div>

          <h3 dir="auto" className="mt-4 text-lg font-bold text-slate-900">
            {quiz.titleAr}
          </h3>

          <h4 className="mb-2 mt-4 text-sm font-semibold text-slate-800">
            {t("st.qz.questions", { count: quiz.questions.length })}
          </h4>
          <QuestionList questions={quiz.questions} />
        </Card>
      )}
    </div>
  );
}
