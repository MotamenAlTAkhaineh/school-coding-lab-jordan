"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Circle, Clock, Play, Send, Trophy } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, EmptyState } from "@/components/ui";
import { CodeEditor } from "@/components/code/CodeEditor";
import { Preview } from "@/components/code/Preview";
import { evaluateExercise } from "@/lib/exercise/checker";
import { cn, formatDate, timeUntil } from "@/lib/utils";
import type { Competition } from "@/types";
import type { CompetitionSubmitResult } from "@/lib/data/actions";

interface BoardRow {
  rank: number;
  studentId: string;
  name: string;
  avatar: string;
  points: number;
  passed: boolean;
  submittedAt: string | null;
}

export function CompetitionDetail({
  competition,
  board,
  currentUserId,
  isStudent,
  myEntry,
  joinCompetition,
  submitEntry,
}: {
  competition: Competition;
  board: BoardRow[];
  currentUserId: string;
  isStudent: boolean;
  myEntry: { code: string; points: number; passed: boolean; submittedAt: string | null } | null;
  joinCompetition: (id: string) => Promise<void>;
  submitEntry: (id: string, code: string) => Promise<CompetitionSubmitResult>;
}) {
  const { t, lang, pick, dir } = useI18n();
  const router = useRouter();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const [code, setCode] = useState(myEntry?.code || competition.starter_code);
  const [runKey, setRunKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<
    null | { kind: "ok"; points: number } | { kind: "failed" } | { kind: "not_active" }
  >(null);

  const live = evaluateExercise(code, competition.checks);
  const active = competition.status === "active";
  const myRank = board.find((r) => r.studentId === currentUserId)?.rank ?? null;
  const medals = ["🥇", "🥈", "🥉"];

  async function submit() {
    setSubmitting(true);
    setRunKey((k) => k + 1);

    const result = await submitEntry(competition.id, code);

    if (result.message === "ok") {
      setMessage({ kind: "ok", points: result.points });
      router.refresh();
    } else if (result.message === "failed_checks") {
      setMessage({ kind: "failed" });
    } else {
      setMessage({ kind: "not_active" });
    }

    setSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/competitions"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700"
        >
          <Arrow className="h-4 w-4 rotate-180" />
          {t("comp.title")}
        </Link>

        <div className="rounded-2xl bg-gradient-to-l from-amber-500 to-amber-600 p-6 text-white shadow-lift">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-3xl">🏆</span>
                <h1 className="text-2xl font-bold">{pick(competition.title_ar, competition.title_en)}</h1>
              </div>
              <p className="mt-2 max-w-2xl whitespace-pre-line leading-relaxed text-amber-50">
                {pick(competition.description_ar, competition.description_en)}
              </p>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="rounded-xl bg-white/20 px-3 py-1.5 text-sm font-semibold">
                {competition.base_points} {t("common.points")}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-amber-50">
                <Clock className="h-4 w-4" />
                {active
                  ? `${t("comp.timeLeft")}: ${timeUntil(competition.ends_at, lang)}`
                  : competition.status === "upcoming"
                    ? `${t("comp.starts")}: ${formatDate(competition.starts_at, lang)}`
                    : t("comp.ended.note")}
              </span>
              {myRank && (
                <span className="rounded-xl bg-white/20 px-3 py-1.5 text-sm font-semibold">
                  {t("comp.rank")}: #{myRank}
                </span>
              )}
            </div>
          </div>

          <p className="mt-4 text-xs text-amber-100">
            {t("comp.scoring", { base: competition.base_points })}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {isStudent && active ? (
            <Card className="p-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-4">
                <h3 className="font-bold text-slate-900">{t("ex.editor")}</h3>

                <div className="flex gap-2">
                  <button onClick={() => setRunKey((k) => k + 1)} className="btn-secondary">
                    <Play className="h-4 w-4" />
                    {t("ex.run")}
                  </button>
                  <button
                    onClick={submit}
                    disabled={submitting || !live.allPassed}
                    title={live.allPassed ? undefined : t("comp.mustPass")}
                    className="btn-primary"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? t("common.loading") : t("comp.submit")}
                  </button>
                </div>
              </div>

              <div className="grid h-[420px] grid-rows-2 lg:grid-cols-2 lg:grid-rows-1">
                <div className="min-h-0 overflow-hidden border-e border-slate-100 bg-slate-900">
                  <CodeEditor value={code} onChange={setCode} language={competition.language} />
                </div>
                <div className="min-h-0 overflow-hidden">
                  <Preview code={code} language={competition.language} runKey={runKey} />
                </div>
              </div>

              {message && (
                <div
                  className={cn(
                    "border-t p-4",
                    message.kind === "ok"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-amber-200 bg-amber-50 text-amber-800",
                  )}
                >
                  <p className="text-sm font-semibold">
                    {message.kind === "ok"
                      ? t("comp.submitSuccess", { points: message.points })
                      : message.kind === "failed"
                        ? t("comp.mustPass")
                        : t("comp.notStarted.note")}
                  </p>
                </div>
              )}
            </Card>
          ) : (
            <Card>
              <EmptyState
                icon={competition.status === "ended" ? "🏁" : "⏳"}
                message={
                  competition.status === "ended"
                    ? t("comp.ended.note")
                    : competition.status === "upcoming"
                      ? t("comp.notStarted.note")
                      : t("comp.leaderboard")
                }
              />
            </Card>
          )}

          {/* Requirements — the same live checklist the exercise screen uses. */}
          <Card>
            <CardHeader title={t("ex.checklist")} icon={<Check className="h-[18px] w-[18px]" />} />

            <ul className="space-y-2">
              {live.results.map(({ check: c, passed }) => (
                <li key={c.id} className="flex items-start gap-2 text-sm">
                  {passed && isStudent && active ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                  )}
                  <span className={cn(passed && isStudent && active ? "text-slate-400" : "text-slate-600")}>
                    {pick(c.label_ar, c.label_en)}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card>
          <CardHeader title={t("comp.leaderboard")} icon={<Trophy className="h-[18px] w-[18px]" />} />

          {board.length === 0 ? (
            <EmptyState icon="🥇" message={t("comp.noEntries")} />
          ) : (
            <div className="space-y-2">
              {board.map((row) => (
                <div
                  key={row.studentId}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-3",
                    row.studentId === currentUserId
                      ? "border-brand-300 bg-brand-50"
                      : "border-slate-100",
                  )}
                >
                  <span className="w-6 shrink-0 text-center text-lg font-bold text-slate-400">
                    {medals[row.rank - 1] ?? row.rank}
                  </span>
                  <span className="text-xl">{row.avatar}</span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {row.name}
                      {row.studentId === currentUserId && (
                        <span className="ms-1.5 text-xs font-normal text-brand-600">({t("lb.you")})</span>
                      )}
                    </p>
                    <p className="text-xs text-slate-400">{formatDate(row.submittedAt, lang)}</p>
                  </div>

                  <span className="shrink-0 text-sm font-bold text-amber-600">{row.points}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
