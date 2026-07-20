"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, useTransition } from "react";
import { Plus, Sparkles, Trash2, Upload } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip, PageHeader } from "@/components/ui";
import { cn, formatDate } from "@/lib/utils";
import type { ProjectExtras, ProjectRow } from "@/lib/data/queries";
import type { ExerciseLanguage, Lang, ReactionKind, Role } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetail } from "./ProjectDetail";
import { FeaturedProject } from "./FeaturedProject";
import { EMPTY_EXTRAS, totalReactions, type ExtrasMap, type ReactionOption } from "./types";

type SortKey = "newest" | "reactions";
const LANGUAGES: ExerciseLanguage[] = ["html", "css", "javascript", "python"];

export function GalleryView({
  published,
  drafts,
  extras,
  reactionOptions,
  featuredId,
  viewerId,
  viewerRole,
  publishProject,
  deleteProject,
  requestProjectReview,
  setProjectReaction,
  remixProject,
  featureProject,
  commentOnProject,
}: {
  published: ProjectRow[];
  drafts: ProjectRow[];
  /** Reactions/comments/attribution, fetched server-side for every project. */
  extras: ExtrasMap;
  reactionOptions: ReactionOption[];
  featuredId: string | null;
  viewerId: string;
  viewerRole: Role;
  publishProject: (formData: FormData) => Promise<{ ok: boolean; id?: string }>;
  deleteProject: (projectId: string) => Promise<void>;
  requestProjectReview: (projectId: string, lang: Lang) => Promise<string>;
  setProjectReaction: (projectId: string, kind: ReactionKind | null) => Promise<{ ok: boolean }>;
  remixProject: (projectId: string) => Promise<{ ok: boolean; snippetId?: string }>;
  featureProject: (projectId: string) => Promise<{ ok: boolean }>;
  commentOnProject: (projectId: string, body: string) => Promise<{ ok: boolean }>;
}) {
  const { t, lang } = useI18n();
  const router = useRouter();
  const [openId, setOpenId] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [featurePendingId, setFeaturePendingId] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("newest");
  const [langFilter, setLangFilter] = useState<ExerciseLanguage | "all">("all");

  const isStaff = viewerRole === "teacher" || viewerRole === "admin";

  /**
   * Optimistic reactions layered over the server's truth rather than copied
   * from it. Keeping the server data as the base means a `router.refresh()`
   * anywhere on the page reconciles automatically — and one map (not per-card
   * state) is why the grid, the hero and the open dialog can never disagree
   * about the same project's counts.
   */
  const [overrides, setOverrides] = useState<ExtrasMap>({});

  // A fresh `extras` object identity means the server just answered; whatever we
  // guessed optimistically is now stale, so it goes.
  useEffect(() => setOverrides({}), [extras]);

  const extrasOf = (projectId: string): ProjectExtras =>
    overrides[projectId] ?? extras[projectId] ?? EMPTY_EXTRAS;

  const react = async (projectId: string, kind: ReactionKind) => {
    const current = extrasOf(projectId);
    // Tapping your own pick clears it; picking another replaces it. One
    // reaction per student per project, so the counts move by exactly one.
    const next = current.myReaction === kind ? null : kind;
    const counts = { ...current.reactions };
    if (current.myReaction) counts[current.myReaction] -= 1;
    if (next) counts[next] += 1;

    setOverrides((prev) => ({
      ...prev,
      [projectId]: { ...current, reactions: counts, myReaction: next },
    }));

    try {
      const result = await setProjectReaction(projectId, kind);
      if (!result.ok) throw new Error("rejected");
      router.refresh();
    } catch {
      setOverrides((prev) => {
        const rest = { ...prev };
        delete rest[projectId];
        return rest;
      });
    }
  };

  const toggleFeature = async (projectId: string) => {
    setFeaturePendingId(projectId);
    try {
      await featureProject(projectId);
      router.refresh();
    } finally {
      setFeaturePendingId(null);
    }
  };

  const publishDraft = (draft: ProjectRow) => {
    const formData = new FormData();
    formData.set("project_id", draft.id);
    formData.set("title", draft.title);
    formData.set("description", draft.description);
    formData.set("code", draft.code);
    formData.set("language", draft.language);
    formData.set("published", "true");
    // Carries the credit through publication — a remix that loses its
    // attribution on the way to the gallery is exactly the copying we said it
    // wasn't.
    if (draft.remixed_from) formData.set("remixed_from", draft.remixed_from);

    startTransition(async () => {
      await publishProject(formData);
      router.refresh();
    });
  };

  const removeDraft = (draft: ProjectRow) => {
    if (!window.confirm(t("gallery.drafts.deleteConfirm"))) return;
    startTransition(async () => {
      await deleteProject(draft.id);
      router.refresh();
    });
  };

  const featured = published.find((p) => p.id === featuredId) ?? null;

  // The hero already gives the featured project a whole section of its own;
  // repeating it in the grid below would read as a duplicate, not emphasis.
  const grid = useMemo(() => {
    const rest = published.filter((p) => p.id !== featured?.id);
    const filtered =
      langFilter === "all" ? rest : rest.filter((p) => p.language === langFilter);

    return sort === "reactions"
      ? [...filtered].sort((a, b) => {
          const diff = totalReactions(extrasOf(b.id)) - totalReactions(extrasOf(a.id));
          // Ties fall back to newest, so an all-zero gallery still reads
          // chronologically rather than in arbitrary insertion order.
          return diff !== 0 ? diff : b.updated_at.localeCompare(a.updated_at);
        })
      : filtered;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [published, featured?.id, langFilter, sort, extras, overrides]);

  const open = [...published, ...drafts].find((p) => p.id === openId);

  return (
    <div className="space-y-8">
      <PageHeader
        title={t("gallery.title")}
        subtitle={t("gallery.subtitle")}
        action={
          <Link href="/playground" className="btn-primary">
            <Plus className="h-4 w-4" />
            {t("gallery.publishCta")}
          </Link>
        }
      />

      {featured && (
        <FeaturedProject
          project={featured}
          extras={extrasOf(featured.id)}
          reactionOptions={reactionOptions}
          isOwn={featured.student_id === viewerId}
          isStaff={isStaff}
          featurePending={featurePendingId === featured.id}
          onOpen={() => setOpenId(featured.id)}
          onReact={(kind) => void react(featured.id, kind)}
          onToggleFeature={() => void toggleFeature(featured.id)}
          remixProject={remixProject}
        />
      )}

      {drafts.length > 0 && (
        <section className="space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-400">
            <Chip tone="amber">{t("gallery.drafts.title")}</Chip>
            <span className="text-slate-300">({drafts.length})</span>
          </h2>
          <p className="text-sm text-slate-500">{t("gallery.drafts.note")}</p>

          <div className="stagger grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {drafts.map((draft) => (
              <Card key={draft.id} className="flex h-full flex-col border-dashed">
                <div className="flex items-start justify-between gap-2">
                  <Chip tone="amber">{t("gallery.drafts.badge")}</Chip>
                  <Chip tone="violet">{t(`gallery.lang.${draft.language}`)}</Chip>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenId(draft.id)}
                  className="mt-3 text-start font-bold leading-snug text-slate-900 hover:text-brand-700"
                >
                  {draft.title}
                </button>

                {draft.description && (
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                    {draft.description}
                  </p>
                )}

                <p className="mt-auto pt-4 text-xs text-slate-400">
                  {t("gallery.card.updated")} {formatDate(draft.updated_at, lang)}
                </p>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => publishDraft(draft)}
                    disabled={pending}
                    className="btn-secondary flex-1"
                  >
                    <Upload className="h-4 w-4" />
                    {pending ? t("gallery.drafts.publishing") : t("gallery.drafts.publish")}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeDraft(draft)}
                    disabled={pending}
                    className="btn-ghost p-2.5 text-rose-500 hover:bg-rose-50"
                    aria-label={t("gallery.drafts.delete")}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {published.length === 0 ? (
        /* Day one at a new school this is the whole page, so it invites rather
           than apologises. */
        <Card className="flex flex-col items-center gap-3 py-12 text-center">
          <span className="animate-float text-5xl">🎨</span>
          <h2 className="text-lg font-bold text-slate-900">{t("gallery.empty.title")}</h2>
          <p className="max-w-md text-sm leading-relaxed text-slate-500">{t("gallery.empty.body")}</p>
          <Link href="/playground" className="btn-primary mt-2">
            <Sparkles className="h-4 w-4" />
            {t("gallery.empty.cta")}
          </Link>
        </Card>
      ) : (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-400">
              {t("gallery.count", { count: published.length })}
            </h2>

            {/* Sorting and filtering are what turn a wall into something you
                browse; both are client-side because the whole visible gallery
                is already on the page. */}
            <div className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="gallery-sort">
                {t("gallery.sort.label")}
              </label>
              <select
                id="gallery-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="field w-auto py-2 text-xs"
              >
                <option value="newest">{t("gallery.sort.newest")}</option>
                <option value="reactions">{t("gallery.sort.reactions")}</option>
              </select>

              <div className="flex flex-wrap items-center gap-1" role="group" aria-label={t("gallery.filter.label")}>
                {(["all", ...LANGUAGES] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLangFilter(option)}
                    aria-pressed={langFilter === option}
                    className={cn(
                      "chip transition motion-reduce:transition-none",
                      langFilter === option
                        ? "bg-brand-600 text-white"
                        : "bg-slate-100 text-slate-500 hover:bg-brand-50 hover:text-brand-700",
                    )}
                  >
                    {option === "all" ? t("gallery.filter.all") : t(`gallery.lang.${option}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {grid.length === 0 ? (
            <Card className="py-10 text-center text-sm text-slate-500">
              {t("gallery.filter.empty")}
            </Card>
          ) : (
            <div className="stagger grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {grid.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  extras={extrasOf(project.id)}
                  reactionOptions={reactionOptions}
                  isOwn={project.student_id === viewerId}
                  isStaff={isStaff}
                  featurePending={featurePendingId === project.id}
                  onOpen={() => setOpenId(project.id)}
                  onReact={(kind) => void react(project.id, kind)}
                  onToggleFeature={() => void toggleFeature(project.id)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {open && (
        <ProjectDetail
          project={open}
          extras={extrasOf(open.id)}
          reactionOptions={reactionOptions}
          isOwn={open.student_id === viewerId}
          isStaff={isStaff}
          featurePending={featurePendingId === open.id}
          onClose={() => setOpenId(null)}
          onReact={(kind) => void react(open.id, kind)}
          onToggleFeature={() => void toggleFeature(open.id)}
          onNotePosted={() => router.refresh()}
          requestProjectReview={requestProjectReview}
          remixProject={remixProject}
          commentOnProject={commentOnProject}
        />
      )}
    </div>
  );
}
