"use client";

import Link from "next/link";
import { Medal } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, EmptyState, PageHeader } from "@/components/ui";
import { cn } from "@/lib/utils";

interface Row {
  rank: number;
  studentId: string;
  name: string;
  avatar: string;
  points: number;
  badges: number;
  className: string;
}

export function LeaderboardView({
  rows,
  currentUserId,
  scope,
  canScopeClass,
  canScopeGrade,
}: {
  rows: Row[];
  currentUserId: string;
  scope: "school" | "class" | "grade";
  canScopeClass: boolean;
  canScopeGrade: boolean;
}) {
  const { t } = useI18n();

  const scopes = [
    { key: "school" as const, show: true },
    { key: "class" as const, show: canScopeClass },
    { key: "grade" as const, show: canScopeGrade },
  ].filter((s) => s.show);

  const podium = rows.slice(0, 3);
  const rest = rows.slice(3);
  const medals = ["🥇", "🥈", "🥉"];
  const me = rows.find((r) => r.studentId === currentUserId);

  return (
    <div className="space-y-6">
      <PageHeader title={t("lb.title")} subtitle={t("lb.subtitle")} />

      {/* The student's own numbers come before anyone else's rank: a table that
          only celebrates the top three demotivates everyone from #4 down. */}
      {me && me.rank > 3 && (
        <div className="animate-fade-up flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-gradient-to-l from-brand-50 to-white p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{me.avatar}</span>
            <div>
              <p className="text-sm font-bold text-slate-800">
                {t("lb.personalBest")}: <span className="text-brand-700">{me.points}</span> {t("common.points")}
                <span className="ms-2 text-slate-400">#{me.rank}</span>
              </p>
              <p className="text-xs text-slate-500">{t("lb.keepGoing")}</p>
            </div>
          </div>
          <span className="chip bg-amber-50 text-amber-700">🏅 {me.badges}</span>
        </div>
      )}

      {scopes.length > 1 && (
        <div className="flex gap-2">
          {scopes.map((s) => (
            <Link
              key={s.key}
              href={s.key === "school" ? "/leaderboard" : `/leaderboard?scope=${s.key}`}
              className={cn(
                "rounded-xl px-4 py-2 text-sm font-semibold transition",
                scope === s.key
                  ? "bg-brand-600 text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300",
              )}
            >
              {t(`lb.scope.${s.key}`)}
            </Link>
          ))}
        </div>
      )}

      {rows.length === 0 ? (
        <Card>
          <EmptyState icon="🏅" message={t("lb.empty")} />
        </Card>
      ) : (
        <>
          {/* Podium. Second place sits on the left, first in the middle, third on
              the right — the shape everyone already recognises. */}
          {podium.length === 3 && (
            <div className="grid grid-cols-3 items-end gap-3">
              {[podium[1], podium[0], podium[2]].map((row, i) => {
                const heights = ["pt-8", "pt-4", "pt-10"];
                const isFirst = i === 1;

                return (
                  <div
                    key={row.studentId}
                    className={cn(
                      "rounded-2xl border p-4 text-center shadow-card transition",
                      heights[i],
                      isFirst
                        ? "border-amber-200 bg-gradient-to-b from-amber-50 to-white"
                        : "border-slate-200 bg-white",
                      row.studentId === currentUserId && "ring-2 ring-brand-400",
                    )}
                  >
                    <div className="text-3xl">{medals[row.rank - 1]}</div>
                    <div className="mt-2 text-3xl">{row.avatar}</div>
                    <p className="mt-2 truncate font-bold text-slate-900">{row.name}</p>
                    <p className="truncate text-xs text-slate-400">{row.className}</p>
                    <p className={cn("mt-2 font-extrabold", isFirst ? "text-2xl text-amber-600" : "text-xl text-slate-700")}>
                      {row.points}
                    </p>
                    <p className="text-xs text-slate-400">🏅 {row.badges}</p>
                  </div>
                );
              })}
            </div>
          )}

          <Card className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-xs text-slate-400">
                    <th className="p-4 text-start font-medium">{t("lb.rank")}</th>
                    <th className="p-4 text-start font-medium">{t("lb.student")}</th>
                    <th className="hidden p-4 text-start font-medium sm:table-cell">{t("common.class")}</th>
                    <th className="p-4 text-start font-medium">{t("lb.points")}</th>
                    <th className="hidden p-4 text-start font-medium sm:table-cell">{t("lb.badges")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {(podium.length === 3 ? rest : rows).map((row) => (
                    <tr
                      key={row.studentId}
                      className={cn(
                        "transition hover:bg-slate-50/60",
                        row.studentId === currentUserId && "bg-brand-50/60",
                      )}
                    >
                      <td className="p-4 font-bold text-slate-400">{row.rank}</td>
                      <td className="p-4">
                        <span className="flex items-center gap-2">
                          <span className="text-lg">{row.avatar}</span>
                          <span className="font-semibold text-slate-800">{row.name}</span>
                          {row.studentId === currentUserId && (
                            <span className="chip bg-brand-100 text-xs text-brand-700">{t("lb.you")}</span>
                          )}
                        </span>
                      </td>
                      <td className="hidden p-4 text-slate-500 sm:table-cell">{row.className}</td>
                      <td className="p-4">
                        <span className="font-bold text-brand-600">{row.points}</span>
                      </td>
                      <td className="hidden p-4 sm:table-cell">
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Medal className="h-3.5 w-3.5 text-amber-500" />
                          {row.badges}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
