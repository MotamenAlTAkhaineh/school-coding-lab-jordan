"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MessageSquarePlus, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Chip } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import type { Feedback } from "@/types";

export function SubmissionFeedbackForm({
  submissionId,
  existing,
  leaveFeedback,
}: {
  submissionId: string;
  existing: Feedback | null;
  leaveFeedback: (formData: FormData) => Promise<{ ok: boolean }>;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState("");
  const [score, setScore] = useState("");
  const [pending, startTransition] = useTransition();

  function submit() {
    if (!body.trim()) return;
    const fd = new FormData();
    fd.set("submission_id", submissionId);
    fd.set("body", body);
    fd.set("score_override", score);

    startTransition(async () => {
      const { ok } = await leaveFeedback(fd);
      if (ok) {
        setBody("");
        setScore("");
        setOpen(false);
        router.refresh();
      }
    });
  }

  return (
    <div className="border-t border-slate-100 p-3">
      {existing && (
        <div className="mb-3 rounded-xl border border-brand-100 bg-brand-50/50 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-brand-700">{t("tt.fb.existingTitle")}</span>
            {existing.score_override !== null && (
              <Chip tone="violet">{t("tt.fb.overrideBadge", { score: existing.score_override })}</Chip>
            )}
            <span className="ms-auto text-xs text-slate-400">{formatDate(existing.created_at, "en")}</span>
          </div>
          <p dir="auto" className="mt-1.5 text-xs leading-relaxed text-slate-700">
            {existing.body}
          </p>
        </div>
      )}

      <button onClick={() => setOpen((v) => !v)} className="btn-ghost text-xs">
        <MessageSquarePlus className="h-4 w-4" />
        {open ? t("tt.fb.close") : t("tt.fb.open")}
      </button>

      {open && (
        <div className="mt-3 space-y-3">
          <div>
            <label className="label" htmlFor={`fb_body_${submissionId}`}>
              {t("tt.fb.body")}
            </label>
            <textarea
              id={`fb_body_${submissionId}`}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={3}
              dir="auto"
              placeholder={t("tt.fb.bodyPlaceholder")}
              className="field resize-none text-sm"
            />
          </div>

          <div>
            <label className="label" htmlFor={`fb_score_${submissionId}`}>
              {t("tt.fb.score")}
            </label>
            <input
              id={`fb_score_${submissionId}`}
              type="number"
              min={0}
              max={100}
              value={score}
              onChange={(e) => setScore(e.target.value)}
              dir="ltr"
              className="field w-28 text-sm"
            />
            {/* The override is the teacher overruling the machine, so the reason
                it exists belongs next to the field, not in a manual. */}
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{t("tt.fb.scoreHint")}</p>
          </div>

          <button onClick={submit} disabled={pending || !body.trim()} className="btn-primary text-sm">
            <Send className="h-4 w-4" />
            {pending ? t("tt.fb.sending") : t("tt.fb.submit")}
          </button>

          {!body.trim() && <p className="text-xs text-slate-400">{t("tt.fb.needBody")}</p>}
        </div>
      )}
    </div>
  );
}
