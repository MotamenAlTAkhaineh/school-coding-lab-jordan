"use client";

import { useEffect, useState } from "react";
import { GitBranch, Sparkles, Star, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Chip } from "@/components/ui";
import { PREVIEW_SANDBOX, buildPreviewDocument } from "@/lib/exercise/preview";
import { formatDate } from "@/lib/utils";
import type { ProjectExtras, ProjectRow } from "@/lib/data/queries";
import type { ReactionKind } from "@/types";
import { ReactionBar } from "./ReactionBar";
import { RemixButton } from "./RemixButton";
import { FeatureStar } from "./FeatureStar";
import { TeacherNotes } from "./TeacherNotes";
import type { ReactionOption } from "./types";

export function ProjectDetail({
  project,
  extras,
  reactionOptions,
  isOwn,
  isStaff,
  featurePending,
  onClose,
  onReact,
  onToggleFeature,
  onNotePosted,
  requestProjectReview,
  remixProject,
  commentOnProject,
}: {
  project: ProjectRow;
  extras: ProjectExtras;
  reactionOptions: ReactionOption[];
  isOwn: boolean;
  isStaff: boolean;
  featurePending: boolean;
  onClose: () => void;
  onReact: (kind: ReactionKind) => void;
  onToggleFeature: () => void;
  onNotePosted: () => void;
  requestProjectReview: (id: string, lang: "ar" | "en") => Promise<string>;
  remixProject: (projectId: string) => Promise<{ ok: boolean; snippetId?: string }>;
  commentOnProject: (projectId: string, body: string) => Promise<{ ok: boolean }>;
}) {
  const { t, lang } = useI18n();
  const [review, setReview] = useState("");
  const [reviewing, setReviewing] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const askForReview = async () => {
    setReviewing(true);
    try {
      setReview(await requestProjectReview(project.id, lang));
    } finally {
      setReviewing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4 py-10"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="flex flex-wrap items-center gap-2 text-lg font-bold text-slate-900">
              {project.title}
              {project.featured && (
                <Chip tone="amber">
                  <Star className="h-3 w-3 fill-current" />
                  {t("gallery.featured.badge")}
                </Chip>
              )}
            </h2>
            <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <span>{project.authorAvatar}</span>
              <span>
                {t("gallery.card.by")} {project.authorName}
              </span>
              <span className="text-slate-300">·</span>
              <span>{formatDate(project.updated_at, lang)}</span>
              <Chip tone="violet">{t(`gallery.lang.${project.language}`)}</Chip>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {isStaff && project.published && (
              <FeatureStar
                featured={project.featured}
                pending={featurePending}
                onToggle={onToggleFeature}
              />
            )}
            <button onClick={onClose} className="btn-ghost p-2" aria-label={t("gallery.detail.close")}>
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {project.description && (
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{project.description}</p>
        )}

        {extras.remixedFromTitle && (
          <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
            <GitBranch className="h-3.5 w-3.5" />
            {t("gallery.remix.credit", {
              title: extras.remixedFromTitle,
              author: extras.remixedFromAuthor ?? "—",
            })}
          </p>
        )}

        <h3 className="mt-6 mb-2 text-sm font-bold text-slate-500">{t("gallery.detail.preview")}</h3>
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <iframe
            title={project.title}
            // Same sandbox contract as the exercise preview: scripts, but no
            // same-origin — a classmate's project runs at an opaque origin and
            // can never reach this page's cookies or DOM.
            sandbox={PREVIEW_SANDBOX}
            srcDoc={buildPreviewDocument(project.code, project.language)}
            className="h-72 w-full border-0 bg-white"
          />
        </div>

        <h3 className="mt-6 mb-2 text-sm font-bold text-slate-500">{t("gallery.detail.source")}</h3>
        <pre className="code-ltr max-h-64 overflow-auto rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
          <code>{project.code}</code>
        </pre>

        <div className="mt-6 border-t border-slate-100 pt-5">
          <ReactionBar
            extras={extras}
            options={reactionOptions}
            interactive={!isOwn}
            size="md"
            onReact={onReact}
          />
          <p className="mt-2 text-xs text-slate-400">
            {isOwn ? t("gallery.reaction.ownNote") : t("gallery.reaction.hint")}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!isOwn && project.published && (
            <RemixButton projectId={project.id} remixProject={remixProject} variant="secondary" />
          )}

          {isOwn && (
            <button
              type="button"
              onClick={() => void askForReview()}
              disabled={reviewing}
              className="btn-ai ms-auto"
            >
              <Sparkles className="h-4 w-4" />
              {reviewing ? t("gallery.ai.loading") : review ? t("gallery.ai.retry") : t("gallery.ai.action")}
            </button>
          )}
        </div>

        {!isOwn && project.published && (
          <p className="mt-2 text-xs leading-relaxed text-slate-400">{t("gallery.remix.note")}</p>
        )}

        {review && (
          <div className="mt-4 rounded-xl border border-violet-100 bg-violet-50/50 p-4">
            <h4 className="mb-2 text-sm font-bold text-violet-800">{t("gallery.ai.title")}</h4>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{review}</p>
            <p className="mt-3 text-xs text-violet-500">{t("gallery.ai.note")}</p>
          </div>
        )}

        <TeacherNotes
          projectId={project.id}
          extras={extras}
          canComment={isStaff}
          commentOnProject={commentOnProject}
          onPosted={onNotePosted}
        />
      </div>
    </div>
  );
}
