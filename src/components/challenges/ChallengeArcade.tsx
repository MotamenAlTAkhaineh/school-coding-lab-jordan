"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Gamepad2, Sparkles, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { ChallengeKind } from "@/types";
import { AccuracyRing } from "./AccuracyRing";
import { KIND_ORDER, KIND_STYLES } from "./kinds";
import type { ArcadeCard } from "./types";

/**
 * The arcade: every challenge open to this student, grouped by the lesson it
 * belongs to.
 *
 * Grouping by lesson rather than by type is the pedagogical choice. A student
 * who has just finished loops wants the loop challenges, not "all the Parsons
 * problems in the curriculum"; the type filter exists on top of that for the
 * student who has decided they want to drill one skill.
 */
export function ChallengeArcade({ cards, totalXp }: { cards: ArcadeCard[]; totalXp: number }) {
  const { t, pick } = useI18n();
  const [filter, setFilter] = useState<ChallengeKind | "all">("all");

  const visible = useMemo(
    () => (filter === "all" ? cards : cards.filter((c) => c.kind === filter)),
    [cards, filter],
  );

  // Lesson order is whatever the server sent (curriculum order); a Map keeps it.
  const groups = useMemo(() => {
    const byLesson = new Map<string, ArcadeCard[]>();
    for (const card of visible) {
      const existing = byLesson.get(card.lessonId);
      if (existing) existing.push(card);
      else byLesson.set(card.lessonId, [card]);
    }
    return [...byLesson.values()];
  }, [visible]);

  if (cards.length === 0) return <ArcadeEmpty />;

  const mastered = cards.filter((c) => c.mastered).length;

  return (
    <div className="space-y-6">
      <header className="rounded-2xl bg-gradient-to-l from-violet-600 to-brand-600 p-6 text-white shadow-lift sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
              <Gamepad2 className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">{t("chl.title")}</h1>
              <p className="mt-1 max-w-xl text-sm leading-relaxed opacity-90">{t("chl.subtitle")}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-3xl font-bold" dir="ltr">
                {totalXp}
              </p>
              <p className="text-xs opacity-80">{t("chl.xp.total")}</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold" dir="ltr">
                {mastered}
                <span className="opacity-60">/{cards.length}</span>
              </p>
              <p className="text-xs opacity-80">{t("chl.mastered")}</p>
            </div>
          </div>
        </div>
      </header>

      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label={t("chl.filter.label")}
      >
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
          {t("chl.filter.all")}
        </FilterChip>

        {KIND_ORDER.filter((kind) => cards.some((c) => c.kind === kind)).map((kind) => {
          const Icon = KIND_STYLES[kind].icon;
          return (
            <FilterChip key={kind} active={filter === kind} onClick={() => setFilter(kind)}>
              <Icon className="h-3.5 w-3.5" />
              {t(`chl.kind.${kind}`)}
            </FilterChip>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <Card>
          <p className="py-6 text-center text-sm text-slate-500">{t("chl.filterEmpty")}</p>
        </Card>
      ) : (
        groups.map((group) => (
          <section key={group[0].lessonId} className="space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              {pick(group[0].lessonTitleAr, group[0].lessonTitleEn)}
            </h2>

            <div className="stagger grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {group.map((card) => (
                <ArcadeTile key={card.id} card={card} />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "chip border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
        active
          ? "border-brand-600 bg-brand-600 text-white"
          : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700",
      )}
    >
      {children}
    </button>
  );
}

function ArcadeTile({ card }: { card: ArcadeCard }) {
  const { t, pick } = useI18n();
  const style = KIND_STYLES[card.kind];
  const Icon = style.icon;

  const cta = card.mastered ? t("chl.again") : card.bestAccuracy === null ? t("chl.start") : t("chl.improve");

  return (
    <Link
      href={`/challenges/${card.id}`}
      className="group relative block overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 motion-reduce:hover:translate-y-0"
    >
      {/* Kind accent on the start edge — the fastest signal on the card. */}
      <span className={cn("absolute inset-y-0 start-0 w-1", style.accent)} aria-hidden />

      <div className="flex items-start gap-3">
        <span className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", style.tile)}>
          <Icon className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          <Chip tone={style.tone}>{t(`chl.kind.${card.kind}`)}</Chip>
          <h3 className="mt-2 font-semibold leading-snug text-slate-900">
            {pick(card.titleAr, card.titleEn)}
          </h3>
        </div>

        {card.bestAccuracy !== null && (
          <AccuracyRing
            percent={card.bestAccuracy}
            mastered={card.mastered}
            label={`${t("chl.best")} ${card.bestAccuracy}%`}
          />
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
          <Zap className="h-3.5 w-3.5" />
          <span dir="ltr">{card.xp}</span> {t("chl.xp.unit")}
        </span>

        <span className="text-xs font-medium text-slate-400">
          {card.mastered ? (
            <span className="font-semibold text-emerald-600">{t("chl.mastered")}</span>
          ) : card.bestAccuracy === null ? (
            t("chl.notYet")
          ) : (
            `${t("chl.best")} ${card.bestAccuracy}%`
          )}
        </span>
      </div>

      <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition group-hover:text-brand-700">
        {cta}
        {/* `flip-x` mirrors the arrow in RTL, so "forward" is forward in both. */}
        <ArrowRight className="h-4 w-4 flip-x transition group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
      </p>
    </Link>
  );
}

/** Nothing here yet means the curriculum hasn't opened, not that the student failed. */
function ArcadeEmpty() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-lg space-y-6 pt-6">
      <Card className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-500">
          <Sparkles className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-xl font-bold text-slate-900">{t("chl.empty.title")}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{t("chl.empty.body")}</p>
      </Card>

      <div className="flex justify-center">
        <Link href="/lessons" className="btn-primary">
          {t("chl.empty.action")}
        </Link>
      </div>
    </div>
  );
}
