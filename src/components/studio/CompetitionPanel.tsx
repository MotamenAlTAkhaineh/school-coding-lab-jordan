"use client";

import { useState } from "react";
import Link from "next/link";
import { ListChecks, Sparkles, Trophy } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip } from "@/components/ui";
import { AiFailure } from "@/components/copilot/shared";
import {
  BriefFields,
  Notice,
  StudioPending,
  VerificationPanel,
  briefFormData,
  briefReady,
  emptyBrief,
  type BriefState,
} from "./shared";
import type { CompetitionDraftView } from "@/lib/data/actions-v05";
import type { Lang } from "@/types";

/** A week is the span a school challenge is actually run over. */
const DEFAULT_DAYS = 7;

/**
 * A school-wide challenge with a clock on it.
 *
 * Like the quiz this publishes immediately — and unlike the quiz it publishes to
 * every student in the school at once, so the warning is stated before the form
 * and the duration is asked for up front rather than defaulted silently.
 */
export function CompetitionPanel({
  defaultGrade,
  generate,
}: {
  defaultGrade: number;
  generate: (formData: FormData, days: number, lang: Lang) => Promise<CompetitionDraftView | null>;
}) {
  const { t, lang } = useI18n();
  const [brief, setBrief] = useState<BriefState>(() => emptyBrief(defaultGrade));
  const [days, setDays] = useState(DEFAULT_DAYS);
  const [result, setResult] = useState<CompetitionDraftView | null>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const ready = briefReady(brief);

  async function run() {
    if (!ready) return;
    setLoading(true);
    setFailed(false);
    setResult(null);

    const draft = await generate(briefFormData(brief), days, lang);
    setResult(draft);
    setFailed(!draft);
    setLoading(false);
  }

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          title={t("st.co.title")}
          subtitle={t("st.co.subtitle")}
          icon={<Trophy className="h-[18px] w-[18px]" />}
        />

        <div className="space-y-4">
          <Notice tone="warn">{t("st.co.immediate")}</Notice>

          <BriefFields idPrefix="st_co" brief={brief} onChange={setBrief} />

          <div className="flex flex-wrap items-end gap-3">
            <div className="w-32">
              <label className="label" htmlFor="st_co_days">
                {t("st.co.days")}
              </label>
              {/* A duration is a number: LTR even on an RTL page. */}
              <input
                id="st_co_days"
                dir="ltr"
                type="number"
                min={1}
                max={30}
                value={days}
                onChange={(e) => setDays(Math.max(1, Math.min(30, Number(e.target.value) || DEFAULT_DAYS)))}
                className="field text-left"
              />
            </div>
            <button onClick={run} disabled={loading || !ready} className="btn-ai">
              <Sparkles className="h-4 w-4" />
              {loading ? t("st.co.generating") : t("st.co.action")}
            </button>
          </div>

          <p className="text-xs text-slate-400">{t("st.co.daysNote")}</p>
          {!ready && <p className="text-xs text-slate-400">{t("st.brief.needSomething")}</p>}

          <StudioPending show={loading} />
          <AiFailure show={failed} />
        </div>
      </Card>

      {result && (
        <Card className="animate-pop">
          <div className="rounded-xl bg-emerald-50 p-3">
            <p className="text-sm font-semibold text-emerald-900">{t("st.co.doneTitle")}</p>
            <p className="mt-1 text-sm text-emerald-800">{t("st.co.doneBody", { days: result.days })}</p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Chip tone="slate">{result.language}</Chip>
          </div>
          <h3 dir="auto" className="mt-2 text-lg font-bold text-slate-900">
            {result.titleAr}
          </h3>
          <p dir="auto" className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
            {result.descriptionAr}
          </p>

          <section className="mt-5">
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
              <ListChecks className="h-4 w-4 text-emerald-600" />
              {t("st.co.checks", { count: result.checks.length })}
            </h4>
            <ul className="space-y-2">
              {result.checks.map((check, i) => (
                <li key={i} dir="auto" className="rounded-xl border border-slate-200 p-3 text-sm text-slate-700">
                  {check.labelAr}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-5 space-y-4">
            <VerificationPanel rejected={result.rejected} />
            <Link href="/competitions" className="btn-primary inline-flex">
              <Trophy className="h-4 w-4" />
              {t("st.co.open")}
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
}
