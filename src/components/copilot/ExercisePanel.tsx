"use client";

import { useState } from "react";
import { ChevronDown, Eye, EyeOff, Lightbulb, ListChecks, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, PlaceholderNote } from "@/components/ui";
import { AiFailure, CodeBlock, CopyButton, PendingNote } from "./shared";
import type { GeneratedExerciseView } from "@/lib/data/actions-v04";
import type { Lang } from "@/types";

const GRADES = [4, 5, 6, 7, 8, 9, 10, 11, 12];
const EXAMPLE_KEYS = ["cp.ex.example1", "cp.ex.example2", "cp.ex.example3", "cp.ex.example4"];

/**
 * The headline tool: a sentence of Arabic in, a gradeable exercise out.
 *
 * The draft is rendered as something to *review*, not something to admire. That
 * is why the rejected checks get their own panel with the reasoning spelled
 * out: the dry run we do against the starter code and the sample solution is
 * the only thing separating this from a generator that cheerfully ships checks
 * which fail a correct answer. Hiding it would hide the reason to trust it.
 */
export function ExercisePanel({
  defaultGrade,
  generate,
}: {
  defaultGrade: number;
  generate: (brief: string, gradeLevel: number, lang: Lang) => Promise<GeneratedExerciseView | null>;
}) {
  const { t, lang, pick } = useI18n();
  const [brief, setBrief] = useState("");
  const [grade, setGrade] = useState(defaultGrade);
  const [draft, setDraft] = useState<GeneratedExerciseView | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  async function run() {
    if (!brief.trim()) return;
    setLoading(true);
    setFailed(false);
    setDraft(null);
    // Collapse the solution again on every run: the next draft's answer should
    // never be on screen before the teacher asks for it.
    setShowSolution(false);

    const result = await generate(brief.trim(), grade, lang);
    setDraft(result);
    setFailed(!result);
    setLoading(false);
  }

  const plain = draft ? asPlainText(draft, lang) : "";

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          title={t("cp.ex.title")}
          subtitle={t("cp.ex.subtitle")}
          icon={<Wand2 className="h-[18px] w-[18px]" />}
        />

        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="cp_brief">
              {t("cp.ex.brief")}
            </label>
            <textarea
              id="cp_brief"
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              rows={3}
              maxLength={600}
              placeholder={t("cp.ex.briefPlaceholder")}
              className="field resize-y"
            />
          </div>

          {/* A blank box is where this feature dies. Four one-click starts. */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">{t("cp.ex.examples")}</span>
            {EXAMPLE_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setBrief(t(key))}
                className="chip bg-violet-50 text-violet-700 transition hover:bg-violet-100"
              >
                <Sparkles className="h-3 w-3" />
                {t(key)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div className="w-32">
              <label className="label" htmlFor="cp_grade">
                {t("cp.ex.grade")}
              </label>
              {/* Grade is a number: keep it LTR even in an RTL page. */}
              <select
                id="cp_grade"
                dir="ltr"
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
                className="field text-left"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <button onClick={run} disabled={loading || !brief.trim()} className="btn-ai">
              <Wand2 className="h-4 w-4" />
              {loading ? t("cp.ex.generating") : t("cp.ex.action")}
            </button>
          </div>

          <PendingNote show={loading} />
          <AiFailure show={failed} />
        </div>
      </Card>

      {draft && (
        <Card className="animate-pop">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <Chip tone="amber">{t("cp.ex.draftBadge")}</Chip>
                <Chip tone="slate">{draft.language}</Chip>
                <Chip tone="brand">{t("cp.ex.points", { count: draft.points })}</Chip>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{pick(draft.titleAr, draft.titleEn)}</h3>
            </div>
            <CopyButton text={plain} />
          </div>

          <div className="space-y-5">
            <PlaceholderNote>{t("cp.ex.notSaved")}</PlaceholderNote>

            <section>
              <h4 className="mb-2 text-sm font-semibold text-slate-800">{t("cp.ex.instructions")}</h4>
              <p dir="auto" className="whitespace-pre-wrap rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                {pick(draft.instructionsAr, draft.instructionsEn)}
              </p>
            </section>

            <section>
              <h4 className="mb-1 text-sm font-semibold text-slate-800">{t("cp.ex.starter")}</h4>
              <p className="mb-2 text-xs text-slate-500">{t("cp.ex.starterNote")}</p>
              <CodeBlock code={draft.starterCode} />
            </section>

            <section>
              <h4 className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
                <ListChecks className="h-4 w-4 text-emerald-600" />
                {t("cp.ex.checks", { count: draft.checks.length })}
              </h4>
              <p className="mb-2 text-xs text-slate-500">{t("cp.ex.checksNote")}</p>
              <ul className="space-y-2">
                {draft.checks.map((check, i) => (
                  <li key={i} className="rounded-xl border border-slate-200 p-3">
                    <p className="text-sm font-medium text-slate-800">{pick(check.labelAr, check.labelEn)}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      <span className="font-semibold">{t("cp.ex.checkHint")}</span>{" "}
                      {pick(check.hintAr, check.hintEn)}
                    </p>
                  </li>
                ))}
              </ul>
            </section>

            {draft.hintsAr.length > 0 && (
              <section>
                <h4 className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  {t("cp.ex.hints", { count: draft.hintsAr.length })}
                </h4>
                <p className="mb-2 text-xs text-slate-500">{t("cp.ex.hintsNote")}</p>
                <ol className="space-y-2">
                  {draft.hintsAr.map((hint, i) => (
                    <li key={i} className="flex gap-3 rounded-xl bg-amber-50/60 p-3 text-sm text-slate-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-700">
                        {i + 1}
                      </span>
                      <span dir="auto">{hint}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <RejectedPanel rejected={draft.rejected} />

            {/* Closed by default, and labelled before it is opened — a teacher
                scrolling this with a projector on should not reveal the answer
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
                  {t("cp.ex.solution")}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  {showSolution ? t("cp.ex.solutionHide") : t("cp.ex.solutionShow")}
                  <ChevronDown className={`h-4 w-4 transition ${showSolution ? "rotate-180" : ""}`} />
                </span>
              </button>

              {showSolution && (
                <div className="space-y-2 border-t border-slate-200 p-3">
                  <p className="text-xs text-slate-500">{t("cp.ex.solutionNote")}</p>
                  <CodeBlock code={draft.sampleSolution} />
                </div>
              )}
            </section>
          </div>
        </Card>
      )}
    </div>
  );
}

/**
 * The verification receipt. Even when nothing was rejected we say so, because
 * the message a teacher needs is "we checked", not "there were no problems".
 */
function RejectedPanel({ rejected }: { rejected: string[] }) {
  const { t } = useI18n();

  if (!rejected.length) {
    return (
      <p className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-800">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        {t("cp.ex.rejectedNone")}
      </p>
    );
  }

  return (
    <section className="rounded-xl bg-slate-50 p-4">
      <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <ShieldCheck className="h-4 w-4 text-slate-500" />
        {t("cp.ex.rejected", { count: rejected.length })}
      </h4>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{t("cp.ex.rejectedWhy")}</p>
      <ul className="mt-3 space-y-1.5">
        {rejected.map((reason, i) => (
          <li key={i} dir="auto" className="border-s-2 border-slate-300 ps-3 text-xs text-slate-600">
            {reason}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** What the copy button puts on the clipboard: the exercise as a teacher would
 *  paste it into a worksheet — deliberately without the sample solution. */
function asPlainText(draft: GeneratedExerciseView, lang: Lang): string {
  const ar = lang === "ar";
  return [
    ar ? draft.titleAr : draft.titleEn,
    "",
    ar ? draft.instructionsAr : draft.instructionsEn,
    "",
    `${ar ? "الكود المبدئي" : "Starter code"}:`,
    draft.starterCode,
    "",
    `${ar ? "الفحوصات" : "Checks"}:`,
    ...draft.checks.map((c, i) => `${i + 1}. ${ar ? c.labelAr : c.labelEn}`),
    "",
    `${ar ? "التلميحات" : "Hints"}:`,
    ...draft.hintsAr.map((h, i) => `${i + 1}. ${h}`),
  ].join("\n");
}
