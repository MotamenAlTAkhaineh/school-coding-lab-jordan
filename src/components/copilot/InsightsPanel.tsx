"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, PlaceholderNote } from "@/components/ui";
import { AiFailure, AiText, ClassSelect, CopyButton, PendingNote, type ClassOption } from "./shared";
import type { Lang } from "@/types";

/**
 * The class report. The grounding note is not marketing: the difference between
 * this and asking a chatbot "how do I teach loops" is that the prompt carries
 * this class's failed checks and mastery numbers, and a teacher who doesn't
 * know that has no reason to prefer it.
 */
export function InsightsPanel({
  classes,
  request,
}: {
  classes: ClassOption[];
  request: (classId: string, lang: Lang) => Promise<string | null>;
}) {
  const { t, lang } = useI18n();
  const [classId, setClassId] = useState(classes[0]?.id ?? "");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function run() {
    setLoading(true);
    setFailed(false);
    setText("");

    const result = await request(classId, lang);
    setText(result ?? "");
    setFailed(!result);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader
        title={t("cp.ins.title")}
        subtitle={t("cp.ins.subtitle")}
        icon={<BarChart3 className="h-[18px] w-[18px]" />}
      />

      <div className="space-y-4">
        <div className="flex flex-wrap items-end gap-3">
          <ClassSelect id="cp_ins_class" classes={classes} value={classId} onChange={setClassId} />
          <button onClick={run} disabled={loading || !classId} className="btn-ai">
            <BarChart3 className="h-4 w-4" />
            {loading ? t("cp.ins.generating") : t("cp.ins.action")}
          </button>
        </div>

        <PendingNote show={loading} />
        <PlaceholderNote>{t("cp.ins.grounding")}</PlaceholderNote>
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
