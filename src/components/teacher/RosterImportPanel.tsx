"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Check, Upload } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, PlaceholderNote } from "@/components/ui";
import type { Klass } from "@/types";
import type { ImportResult } from "@/lib/data/actions-v03";

export function RosterImportPanel({
  classes,
  selectedClassId,
  importRoster,
}: {
  classes: Klass[];
  selectedClassId: string | null;
  importRoster: (classId: string, csv: string) => Promise<ImportResult>;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const [classId, setClassId] = useState(selectedClassId ?? classes[0]?.id ?? "");
  const [csv, setCsv] = useState("");
  const [result, setResult] = useState<ImportResult | null>(null);
  const [pending, startTransition] = useTransition();

  function run() {
    if (!classId || !csv.trim()) return;
    startTransition(async () => {
      const outcome = await importRoster(classId, csv);
      setResult(outcome);
      // Clearing on success stops a teacher from double-importing the same
      // paste; on partial failure the text stays so the bad lines can be fixed.
      if (outcome.errors.length === 0) setCsv("");
      router.refresh();
    });
  }

  return (
    <Card>
      <CardHeader
        title={t("tt.roster.title")}
        subtitle={t("tt.roster.subtitle")}
        icon={<Upload className="h-[18px] w-[18px]" />}
      />

      {classes.length === 0 ? (
        <p className="text-sm text-slate-500">{t("tt.roster.noClass")}</p>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="roster_class">
              {t("tt.roster.class")}
            </label>
            <select
              id="roster_class"
              value={classId}
              onChange={(e) => setClassId(e.target.value)}
              className="field"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="label" htmlFor="roster_csv">
              {t("tt.roster.paste")}
            </label>
            <textarea
              id="roster_csv"
              value={csv}
              onChange={(e) => setCsv(e.target.value)}
              rows={6}
              dir="auto"
              placeholder={t("tt.roster.placeholder")}
              className="field resize-y font-mono text-sm"
            />
            <p className="mt-1.5 text-xs text-slate-500">{t("tt.roster.formatLabel")}</p>
          </div>

          {/* Showing the shape beats describing it — a teacher should never have
              to guess the separator or the column order. */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="mb-1.5 text-xs font-semibold text-slate-500">{t("tt.roster.exampleTitle")}</p>
            <pre className="code-ltr whitespace-pre-wrap text-xs leading-relaxed text-slate-600">
              {t("tt.roster.example")}
            </pre>
            <p className="mt-2 text-xs text-slate-500">{t("tt.roster.headerOk")}</p>
          </div>

          <PlaceholderNote>{t("tt.roster.privacy")}</PlaceholderNote>

          <button onClick={run} disabled={pending || !csv.trim()} className="btn-primary">
            <Upload className="h-4 w-4" />
            {pending ? t("tt.roster.importing") : t("tt.roster.action")}
          </button>

          {!csv.trim() && result === null && (
            <p className="text-xs text-slate-400">{t("tt.roster.needText")}</p>
          )}

          {result && (
            <div className="space-y-2 rounded-xl border border-slate-200 p-3">
              <div className="flex flex-wrap items-center gap-2">
                <Chip tone="emerald">
                  <Check className="me-1 h-3.5 w-3.5" />
                  {t("tt.roster.added", { count: result.added })}
                </Chip>
                {result.skipped > 0 && (
                  <Chip tone="amber">{t("tt.roster.skipped", { count: result.skipped })}</Chip>
                )}
              </div>

              {/* Silently dropping unreadable lines would let a teacher believe a
                  student was imported who never was. */}
              {result.errors.length > 0 && (
                <div className="rounded-lg border border-rose-100 bg-rose-50/60 p-2.5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    {t("tt.roster.errorsTitle")}
                  </p>
                  <ul className="mt-1.5 space-y-1">
                    {result.errors.map((line, i) => (
                      <li key={i} dir="auto" className="font-mono text-xs text-rose-600">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
