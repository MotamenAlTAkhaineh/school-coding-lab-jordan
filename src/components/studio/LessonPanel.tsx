"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronDown,
  Code2,
  Eye,
  EyeOff,
  Lightbulb,
  ListChecks,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip } from "@/components/ui";
import { AiFailure, CopyButton, type ClassOption } from "@/components/copilot/shared";
import {
  BriefFields,
  CodeBlock,
  Notice,
  QuestionList,
  StudioPending,
  VerificationPanel,
  briefFormData,
  briefReady,
  emptyBrief,
  type BriefState,
} from "./shared";
import type { LessonDraftView } from "@/lib/data/actions-v05";
import type { Lang } from "@/types";

/**
 * The headline generator: a whole lesson, held as a draft until the teacher
 * publishes it.
 *
 * Everything about this panel is arranged around one fact — generating publishes
 * nothing. The draft badge, the notice above the form, and the fact that the
 * publish controls sit at the *bottom* of the review rather than next to the
 * generate button all say the same thing. A lesson that appeared in thirty
 * students' libraries because somebody clicked "generate" is how a school stops
 * trusting this.
 */
export function LessonPanel({
  classes,
  defaultGrade,
  generate,
  publish,
  discard,
}: {
  classes: ClassOption[];
  defaultGrade: number;
  generate: (formData: FormData, lang: Lang) => Promise<LessonDraftView | null>;
  publish: (classId: string) => Promise<{ ok: boolean; slug?: string }>;
  discard: () => Promise<void>;
}) {
  const { t, lang, pick } = useI18n();
  const [brief, setBrief] = useState<BriefState>(() => emptyBrief(defaultGrade));
  const [draft, setDraft] = useState<LessonDraftView | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // "" is a real value here — the action reads it as school-wide.
  const [scope, setScope] = useState("");
  const [publishing, setPublishing] = useState(false);
  const [published, setPublished] = useState<string | null>(null);
  const [publishFailed, setPublishFailed] = useState(false);

  const ready = briefReady(brief);

  async function run() {
    if (!ready) return;
    setLoading(true);
    setFailed(false);
    setDraft(null);
    setPublished(null);
    setPublishFailed(false);
    // Collapse the answer again on every run: the next draft's solution should
    // never already be on screen when a projector is on.
    setShowSolution(false);

    const result = await generate(briefFormData(brief), lang);
    setDraft(result);
    setFailed(!result);
    setLoading(false);
  }

  async function doPublish() {
    setPublishing(true);
    setPublishFailed(false);
    const result = await publish(scope);
    setPublishing(false);
    if (result.ok && result.slug) {
      setPublished(result.slug);
      setDraft(null);
    } else {
      setPublishFailed(true);
    }
  }

  async function doDiscard() {
    await discard();
    setDraft(null);
    setPublished(null);
    setPublishFailed(false);
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          title={t("st.ls.title")}
          subtitle={t("st.ls.subtitle")}
          icon={<BookOpen className="h-[18px] w-[18px]" />}
        />

        <div className="space-y-4">
          <Notice tone="info">{t("st.ls.nothingPublished")}</Notice>

          <BriefFields idPrefix="st_ls" brief={brief} onChange={setBrief} />

          {!ready && <p className="text-xs text-slate-400">{t("st.brief.needSomething")}</p>}

          <button onClick={run} disabled={loading || !ready} className="btn-ai">
            <Sparkles className="h-4 w-4" />
            {loading ? t("st.ls.generating") : t("st.ls.action")}
          </button>

          <StudioPending show={loading} />
          <AiFailure show={failed} />
        </div>
      </Card>

      {published && (
        <Card className="animate-pop border-emerald-200 bg-emerald-50/50">
          <h3 className="font-semibold text-emerald-900">{t("st.ls.publishedTitle")}</h3>
          <p className="mt-1 text-sm text-emerald-800">{t("st.ls.publishedBody")}</p>
          <Link href={`/lessons/${published}`} className="btn-primary mt-3 inline-flex">
            <BookOpen className="h-4 w-4" />
            {t("st.ls.openLesson")}
          </Link>
        </Card>
      )}

      {draft && (
        <Card className="animate-pop">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <span className="text-3xl leading-none">{draft.icon}</span>
              <div className="min-w-0">
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <Chip tone="amber">{t("st.ls.draftBadge")}</Chip>
                  <Chip tone="slate">{t(`st.ls.diff.${draft.difficulty}`)}</Chip>
                  <Chip tone="brand">{t("st.ls.minutes", { count: draft.estimatedMinutes })}</Chip>
                </div>
                <h3 dir="auto" className="text-lg font-bold text-slate-900">
                  {pick(draft.titleAr, draft.titleEn)}
                </h3>
                <p dir="auto" className="mt-1 text-sm text-slate-500">
                  {pick(draft.descriptionAr, draft.descriptionEn)}
                </p>
              </div>
            </div>
            <CopyButton text={asPlainText(draft)} />
          </div>

          <div className="space-y-6">
            <section>
              <h4 className="mb-2 text-sm font-semibold text-slate-800">
                {t("st.ls.steps", { count: draft.steps.length })}
              </h4>
              <ol className="space-y-3">
                {draft.steps.map((step, i) => (
                  <li key={i} className="rounded-xl border border-slate-200 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                        {i + 1}
                      </span>
                      <h5 dir="auto" className="text-sm font-semibold text-slate-800">
                        {step.titleAr}
                      </h5>
                      {step.code && (
                        <Chip tone="violet">
                          <Code2 className="h-3 w-3" />
                          {t("st.ls.stepExample")}
                        </Chip>
                      )}
                    </div>
                    <p dir="auto" className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
                      {step.bodyAr}
                    </p>
                    {step.code && (
                      <div className="mt-3">
                        <CodeBlock code={step.code} />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-4 rounded-xl bg-slate-50/70 p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-semibold text-slate-800">{t("st.ls.exercise")}</h4>
                <Chip tone="slate">{draft.exerciseLanguage}</Chip>
              </div>
              <p dir="auto" className="text-sm font-medium text-slate-700">
                {draft.exerciseTitleAr}
              </p>

              <div>
                <h5 className="mb-1 text-xs font-semibold text-slate-500">{t("st.ls.instructions")}</h5>
                <p
                  dir="auto"
                  className="whitespace-pre-wrap rounded-xl bg-white p-3 text-sm leading-relaxed text-slate-700"
                >
                  {draft.exerciseInstructionsAr}
                </p>
              </div>

              <div>
                <h5 className="mb-1 text-xs font-semibold text-slate-500">{t("st.ls.starter")}</h5>
                <p className="mb-2 text-xs text-slate-400">{t("st.ls.starterNote")}</p>
                <CodeBlock code={draft.starterCode} />
              </div>

              <div>
                <h5 className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <ListChecks className="h-4 w-4 text-emerald-600" />
                  {t("st.ls.checks", { count: draft.checks.length })}
                </h5>
                <ul className="space-y-2">
                  {draft.checks.map((check, i) => (
                    <li key={i} className="rounded-xl bg-white p-3">
                      <p dir="auto" className="text-sm font-medium text-slate-800">
                        {check.labelAr}
                      </p>
                      <p dir="auto" className="mt-1 text-xs text-slate-500">
                        <span className="font-semibold">{t("st.ls.checkHint")}</span> {check.hintAr}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {draft.hintsAr.length > 0 && (
                <div>
                  <h5 className="mb-1 flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Lightbulb className="h-4 w-4 text-amber-500" />
                    {t("st.ls.hints", { count: draft.hintsAr.length })}
                  </h5>
                  <p className="mb-2 text-xs text-slate-400">{t("st.ls.hintsNote")}</p>
                  <ol className="space-y-2">
                    {draft.hintsAr.map((hint, i) => (
                      <li key={i} className="flex gap-3 rounded-xl bg-amber-50/70 p-3 text-sm text-slate-700">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                          {i + 1}
                        </span>
                        <span dir="auto">{hint}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </section>

            {draft.questions.length > 0 && (
              <section>
                <h4 className="mb-2 text-sm font-semibold text-slate-800">
                  {t("st.ls.quiz", { count: draft.questions.length })}
                </h4>
                <QuestionList questions={draft.questions} />
              </section>
            )}

            <VerificationPanel rejected={draft.rejected} />

            {/* Closed by default and labelled before it opens — a teacher
                scrolling this with the projector on must not reveal the answer
                by accident. */}
            <section className="rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setShowSolution((v) => !v)}
                className="flex w-full items-center justify-between gap-3 p-3 text-start"
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                  {showSolution ? (
                    <EyeOff className="h-4 w-4 text-slate-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-slate-500" />
                  )}
                  {t("st.ls.solution")}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  {showSolution ? t("st.ls.solutionHide") : t("st.ls.solutionShow")}
                  <ChevronDown className={`h-4 w-4 transition ${showSolution ? "rotate-180" : ""}`} />
                </span>
              </button>

              {showSolution && (
                <div className="space-y-2 border-t border-slate-200 p-3">
                  <p className="text-xs text-slate-500">{t("st.ls.solutionNote")}</p>
                  <CodeBlock code={draft.sampleSolution} />
                </div>
              )}
            </section>

            {/* The deliberate act. Kept at the end of the review so that reaching
                it means having scrolled past the whole lesson. */}
            <section className="rounded-xl border border-brand-200 bg-brand-50/40 p-4">
              <h4 className="text-sm font-semibold text-slate-800">{t("st.ls.publishTitle")}</h4>
              <p className="mt-1 text-xs text-slate-500">{t("st.ls.publishNote")}</p>

              <div className="mt-3 flex flex-wrap items-end gap-3">
                <div className="min-w-[200px] flex-1">
                  <label className="label" htmlFor="st_ls_scope">
                    {t("st.ls.scope")}
                  </label>
                  <select
                    id="st_ls_scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    className="field"
                  >
                    {/* Empty string is the school-wide value the action expects. */}
                    <option value="">{t("st.ls.wholeSchool")}</option>
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button onClick={doPublish} disabled={publishing} className="btn-primary">
                  <Send className="h-4 w-4" />
                  {publishing ? t("st.ls.publishing") : t("st.ls.publish")}
                </button>

                <button onClick={doDiscard} disabled={publishing} className="btn-secondary">
                  <Trash2 className="h-4 w-4" />
                  {t("st.ls.discard")}
                </button>
              </div>

              {publishFailed && <p className="mt-2 text-xs text-rose-600">{t("st.ls.publishFailed")}</p>}
            </section>
          </div>
        </Card>
      )}
    </div>
  );
}

/** What the copy button puts on the clipboard: the lesson as a teacher would
 *  paste it into their own notes — deliberately without the sample solution. */
function asPlainText(draft: LessonDraftView): string {
  return [
    draft.titleAr,
    draft.descriptionAr,
    "",
    ...draft.steps.flatMap((s) => [s.titleAr, s.bodyAr, s.code ?? "", ""]),
    draft.exerciseTitleAr,
    draft.exerciseInstructionsAr,
    "",
    draft.starterCode,
    "",
    ...draft.checks.map((c, i) => `${i + 1}. ${c.labelAr}`),
  ].join("\n");
}
