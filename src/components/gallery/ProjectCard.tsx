"use client";

import { GitBranch, Star } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import type { ProjectExtras, ProjectRow } from "@/lib/data/queries";
import type { ReactionKind } from "@/types";
import { ReactionBar } from "./ReactionBar";
import { FeatureStar } from "./FeatureStar";
import type { ReactionOption } from "./types";

export function ProjectCard({
  project,
  extras,
  reactionOptions,
  isOwn,
  isStaff,
  featurePending,
  onOpen,
  onReact,
  onToggleFeature,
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
}) {
  const { t, lang } = useI18n();

  return (
    <Card hover className="flex h-full flex-col p-0">
      {/* The whole card is the open affordance, but the reactions live inside
          it — so the card is a button and the reactions are siblings, not
          nested buttons, which no browser allows. */}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${t("gallery.card.open")}: ${project.title}`}
        className="flex flex-1 flex-col p-5 text-start"
      >
        <div className="flex items-start justify-between gap-2">
          <span className="flex items-center gap-2 text-sm text-slate-500">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-lg">
              {project.authorAvatar}
            </span>
            <span className="font-medium text-slate-700">{project.authorName}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5">
            {project.featured && (
              <Chip tone="amber">
                <Star className="h-3 w-3 fill-current" />
                {t("gallery.featured.badge")}
              </Chip>
            )}
            <Chip tone="violet">{t(`gallery.lang.${project.language}`)}</Chip>
          </span>
        </div>

        <h3 className="mt-4 font-bold leading-snug text-slate-900">{project.title}</h3>

        {project.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {project.description}
          </p>
        )}

        {/* Attribution on the card, not buried in the detail view: the credit
            only does its job if the original author's name travels with the
            project everywhere it's seen. */}
        {extras.remixedFromTitle && (
          <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-slate-500">
            <GitBranch className="mt-0.5 h-3 w-3 shrink-0" />
            <span>
              {t("gallery.remix.credit", {
                title: extras.remixedFromTitle,
                author: extras.remixedFromAuthor ?? "—",
              })}
            </span>
          </p>
        )}

        <p className="mt-auto pt-4 text-xs text-slate-400">
          {t("gallery.card.updated")} {formatDate(project.updated_at, lang)}
        </p>
      </button>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-5 py-3">
        <ReactionBar
          extras={extras}
          options={reactionOptions}
          interactive={!isOwn}
          onReact={onReact}
        />

        <span className="flex shrink-0 items-center gap-1">
          {isOwn && <Chip tone="brand">{t("gallery.card.yours")}</Chip>}
          {isStaff && (
            <FeatureStar
              featured={project.featured}
              pending={featurePending}
              onToggle={onToggleFeature}
            />
          )}
        </span>
      </div>
    </Card>
  );
}
