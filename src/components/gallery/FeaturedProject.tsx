"use client";

import { Star } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Chip } from "@/components/ui";
import { PREVIEW_SANDBOX, buildPreviewDocument } from "@/lib/exercise/preview";
import { formatDate } from "@/lib/utils";
import type { ProjectExtras, ProjectRow } from "@/lib/data/queries";
import type { ReactionKind } from "@/types";
import { ReactionBar } from "./ReactionBar";
import { RemixButton } from "./RemixButton";
import { FeatureStar } from "./FeatureStar";
import type { ReactionOption } from "./types";

/**
 * The teacher's pick, at the top of the gallery, running.
 *
 * Deliberately not just a bigger card: the hero shows the project *working*
 * before you click anything. Being chosen has to feel like being chosen, and a
 * live preview is what turns "my teacher ticked a box" into something a
 * thirteen-year-old will screenshot for their family.
 */
export function FeaturedProject({
  project,
  extras,
  reactionOptions,
  isOwn,
  isStaff,
  featurePending,
  onOpen,
  onReact,
  onToggleFeature,
  remixProject,
}: {
  project: ProjectRow;
  extras: ProjectExtras;
  reactionOptions: ReactionOption[];
  isOwn: boolean;
  isStaff: boolean;
  featurePending: boolean;
  onOpen: () => void;
  onReact: (kind: ReactionKind) => void;
  onToggleFeature: () => void;
  remixProject: (projectId: string) => Promise<{ ok: boolean; snippetId?: string }>;
}) {
  const { t, lang } = useI18n();

  return (
    <section className="overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-b from-amber-50 to-white shadow-lift">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 px-5 py-3">
        <h2 className="flex items-center gap-2 text-sm font-bold text-amber-800">
          <Star className="h-4 w-4 fill-current" />
          {t("gallery.featured.title")}
        </h2>
        {isStaff && (
          <FeatureStar featured pending={featurePending} onToggle={onToggleFeature} />
        )}
      </header>

      <div className="grid gap-5 p-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        {/* Same sandbox contract as every other preview on the platform:
            allow-scripts without allow-same-origin, so the featured project runs
            at an opaque origin no matter how prominently we show it. */}
        <div className="overflow-hidden rounded-xl border border-amber-200 bg-white shadow-sm">
          <iframe
            title={project.title}
            sandbox={PREVIEW_SANDBOX}
            srcDoc={buildPreviewDocument(project.code, project.language)}
            className="h-64 w-full border-0 bg-white sm:h-80"
          />
        </div>

        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg shadow-sm">
              {project.authorAvatar}
            </span>
            <span className="font-semibold text-slate-800">{project.authorName}</span>
            <Chip tone="violet">{t(`gallery.lang.${project.language}`)}</Chip>
          </div>

          <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900">{project.title}</h3>

          {project.description && (
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.description}</p>
          )}

          {extras.remixedFromTitle && (
            <p className="mt-2 text-xs text-slate-500">
              {t("gallery.remix.credit", {
                title: extras.remixedFromTitle,
                author: extras.remixedFromAuthor ?? "—",
              })}
            </p>
          )}

          <p className="mt-3 text-xs text-amber-700">{t("gallery.featured.note")}</p>

          <div className="mt-4">
            <ReactionBar
              extras={extras}
              options={reactionOptions}
              interactive={!isOwn}
              size="md"
              onReact={onReact}
            />
            {isOwn && (
              <p className="mt-2 text-xs text-slate-400">{t("gallery.reaction.ownNote")}</p>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
            <button type="button" onClick={onOpen} className="btn-secondary">
              {t("gallery.card.open")}
            </button>
            {!isOwn && <RemixButton projectId={project.id} remixProject={remixProject} />}
            <span className="ms-auto text-xs text-slate-400">
              {t("gallery.card.updated")} {formatDate(project.updated_at, lang)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
