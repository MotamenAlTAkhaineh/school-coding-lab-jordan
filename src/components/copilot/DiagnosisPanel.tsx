"use client";

import { useMemo, useState } from "react";
import { Stethoscope } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, PlaceholderNote } from "@/components/ui";
import {
  AiFailure,
  AiText,
  ClassSelect,
  CopyButton,
  PendingNote,
  StudentSelect,
  type ClassOption,
  type StudentOption,
} from "./shared";
import type { Lang } from "@/types";

/**
 * Class → student → diagnose. The class picker exists only to keep the student
 * list short; a teacher with four sections would otherwise scroll a hundred
 * first names to find one.
 */
export function DiagnosisPanel({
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
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const inClass = useMemo(() => students.filter((s) => s.classId === classId), [students, classId]);

  // The selected student may not survive a class switch, so resolve it during
  // render rather than syncing it back with an effect.
  const selected = inClass.some((s) => s.id === studentId) ? studentId : (inClass[0]?.id ?? "");

  async function run() {
    setLoading(true);
    setFailed(false);
    setText("");

    const result = await request(selected, lang);
    setText(result ?? "");
    setFailed(!result);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader
        title={t("cp.diag.title")}
        subtitle={t("cp.diag.subtitle")}
        icon={<Stethoscope className="h-[18px] w-[18px]" />}
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <ClassSelect id="cp_diag_class" classes={classes} value={classId} onChange={setClassId} />
          <StudentSelect id="cp_diag_student" students={inClass} value={selected} onChange={setStudentId} />
          <button onClick={run} disabled={loading || !selected} className="btn-ai">
            <Stethoscope className="h-4 w-4" />
            {loading ? t("cp.diag.generating") : t("cp.diag.action")}
          </button>
        </div>

        <PendingNote show={loading} />
        <PlaceholderNote>{t("cp.diag.grounding")}</PlaceholderNote>
        <AiFailure show={failed} />

        {text && (
          <div className="space-y-2">
            <CopyButton text={text} />
            <AiText text={text} />
          </div>
        )}
      </div>
    </Card>
  );
}
