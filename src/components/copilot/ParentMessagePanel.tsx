"use client";

import { useMemo, useState } from "react";
import { Mail, RefreshCw } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, PlaceholderNote } from "@/components/ui";
import {
  AiFailure,
  ClassSelect,
  CopyButton,
  PendingNote,
  StudentSelect,
  type ClassOption,
  type StudentOption,
} from "./shared";
import type { Lang } from "@/types";

/**
 * The one panel whose output is editable.
 *
 * A read-only box would say "send this"; a textarea says "this is yours now".
 * The message goes to a family under the teacher's name, so the last edit has
 * to be theirs — the model writes the first draft, never the sent version.
 */
export function ParentMessagePanel({
  classes,
  students,
  request,
}: {
  classes: ClassOption[];
  students: StudentOption[];
  request: (studentId: string, lang: Lang) => Promise<string | null>;
}) {
  const { t, lang } = useI18n();
  const [classId, setClassId] = useState(classes[0]?.id ?? "");
  const [studentId, setStudentId] = useState("");
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const inClass = useMemo(() => students.filter((s) => s.classId === classId), [students, classId]);
  const selected = inClass.some((s) => s.id === studentId) ? studentId : (inClass[0]?.id ?? "");

  async function run() {
    setLoading(true);
    setFailed(false);

    const result = await request(selected, lang);
    // Only overwrite the teacher's edits when we actually have something new.
    if (result) setDraft(result);
    setFailed(!result);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader
        title={t("cp.parent.title")}
        subtitle={t("cp.parent.subtitle")}
        icon={<Mail className="h-[18px] w-[18px]" />}
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <ClassSelect id="cp_pm_class" classes={classes} value={classId} onChange={setClassId} />
          <StudentSelect id="cp_pm_student" students={inClass} value={selected} onChange={setStudentId} />
          <button onClick={run} disabled={loading || !selected} className="btn-ai">
            {draft ? <RefreshCw className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
            {loading ? t("cp.parent.generating") : draft ? t("cp.parent.regenerate") : t("cp.parent.action")}
          </button>
        </div>

        <PendingNote show={loading} />
        <PlaceholderNote>{t("cp.parent.privacy")}</PlaceholderNote>
        <AiFailure show={failed} />

        {draft && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Chip tone="amber">{t("cp.parent.draftLabel")}</Chip>
              <CopyButton text={draft} />
            </div>

            <textarea
              dir="auto"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={12}
              className="field resize-y leading-relaxed"
              aria-label={t("cp.parent.draftLabel")}
            />
            <p className="text-xs text-slate-500">{t("cp.parent.editHint")}</p>
          </div>
        )}
      </div>
    </Card>
  );
}
