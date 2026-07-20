"use client";

import { useState } from "react";
import { MessageSquareHeart, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { formatDate } from "@/lib/utils";
import type { ProjectExtras } from "@/lib/data/queries";

/**
 * Teacher notes on a project — the one comment surface in the gallery.
 *
 * Only teachers can write here, because a teacher's note is moderated by
 * definition: the person writing it is accountable for it to the school in a
 * way a classmate isn't. Everyone reads them, so a public word of praise is
 * worth more than a private one.
 *
 * Styled as encouragement pinned to a wall, not as marking in a margin: no
 * scores, no red, and the composer's own hint reminds the teacher of the
 * difference before they type.
 */
export function TeacherNotes({
  projectId,
  extras,
  canComment,
  commentOnProject,
  onPosted,
}: {
  projectId: string;
  extras: ProjectExtras;
  canComment: boolean;
  commentOnProject: (projectId: string, body: string) => Promise<{ ok: boolean }>;
  onPosted: () => void;
}) {
  const { t, lang } = useI18n();
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);

  if (!canComment && extras.comments.length === 0) return null;

  const send = async () => {
    const body = draft.trim();
    if (!body) return;

    setSending(true);
    try {
      const result = await commentOnProject(projectId, body);
      if (result.ok) {
        setDraft("");
        onPosted();
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50/40 p-4">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-emerald-800">
        <MessageSquareHeart className="h-4 w-4" />
        {t("gallery.notes.title")}
      </h3>

      <ul className="space-y-3">
        {extras.comments.map((comment) => (
          <li key={comment.id} className="rounded-xl bg-white/80 p-3 shadow-sm">
            <p className="text-sm leading-relaxed text-slate-700">{comment.body}</p>
            <p className="mt-2 text-xs text-emerald-700">
              {comment.teacherName}
              <span className="mx-1.5 text-slate-300">·</span>
              <span className="text-slate-400">{formatDate(comment.created_at, lang)}</span>
            </p>
          </li>
        ))}
      </ul>

      {canComment && (
        <div className="mt-3">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={2}
            maxLength={400}
            placeholder={t("gallery.notes.placeholder")}
            className="field resize-y"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-emerald-700">{t("gallery.notes.hint")}</p>
            <button
              type="button"
              onClick={() => void send()}
              disabled={sending || draft.trim().length === 0}
              className="btn-secondary"
            >
              <Send className="h-4 w-4 flip-x" />
              {sending ? t("gallery.notes.sending") : t("gallery.notes.send")}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
