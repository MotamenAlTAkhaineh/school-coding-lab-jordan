"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Share2, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import type { ExerciseLanguage } from "@/types";

interface Props {
  code: string;
  language: ExerciseLanguage;
  /**
   * The saved snippet this is being published from, when there is one. The
   * server uses it to look up whether this work was remixed from a classmate,
   * so the original author is credited automatically.
   */
  snippetId: string | null;
  /** Suggested title — whatever the student already called this snippet. */
  suggestedTitle: string;
  publishProject: (formData: FormData) => Promise<{ ok: boolean; id?: string }>;
  onClose: () => void;
}

/**
 * The publish step is a deliberate, separate decision from saving.
 *
 * Saving is private; publishing puts the work in front of the whole class, and a
 * child should never discover after the fact that their scratch file was on
 * display. Hence a dialog with its own title and description rather than a
 * one-click toggle on the toolbar.
 */
export function PublishDialog({
  code,
  language,
  snippetId,
  suggestedTitle,
  publishProject,
  onClose,
}: Props) {
  const { t, dir } = useI18n();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const [title, setTitle] = useState(suggestedTitle);
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;

    setBusy(true);
    setError(false);

    const formData = new FormData();
    formData.set("title", title);
    formData.set("description", description);
    formData.set("code", code);
    formData.set("language", language);
    formData.set("published", "true");
    if (snippetId) formData.set("snippet_id", snippetId);

    const result = await publishProject(formData);

    if (result.ok) setDone(true);
    else setError(true);

    setBusy(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-lift">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="font-bold text-slate-900">{t("playground.publish.title")}</h2>
            <p className="mt-0.5 text-sm text-slate-500">{t("playground.publish.intro")}</p>
          </div>

          <button onClick={onClose} className="btn-ghost p-1.5" aria-label={t("common.close")}>
            <X className="h-4 w-4" />
          </button>
        </div>

        {done ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="font-semibold text-emerald-800">{t("playground.publish.done")}</p>

            <Link href="/gallery" className="btn-primary mt-3 bg-emerald-600 hover:bg-emerald-700">
              {t("playground.publish.viewGallery")}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <form onSubmit={submit}>
            <label className="label" htmlFor="pg-publish-title">
              {t("playground.publish.name")}
            </label>
            <input
              id="pg-publish-title"
              className="field"
              value={title}
              maxLength={80}
              placeholder={t("playground.publish.namePlaceholder")}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className="label mt-3" htmlFor="pg-publish-desc">
              {t("playground.publish.desc")}{" "}
              <span className="font-normal text-slate-400">({t("common.optional")})</span>
            </label>
            <textarea
              id="pg-publish-desc"
              className="field h-20 resize-none"
              value={description}
              maxLength={240}
              placeholder={t("playground.publish.descPlaceholder")}
              onChange={(e) => setDescription(e.target.value)}
            />

            {error && (
              <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800">
                {t("playground.publish.error")}
              </p>
            )}

            <div className="mt-4 flex items-center justify-end gap-2">
              <button type="button" onClick={onClose} className="btn-ghost">
                {t("common.cancel")}
              </button>

              <button type="submit" disabled={busy} className="btn-primary">
                <Share2 className="h-4 w-4" />
                {busy ? t("playground.publish.publishing") : t("playground.publish.submit")}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
