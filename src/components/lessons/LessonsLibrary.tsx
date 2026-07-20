"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CheckCircle2, Circle, Clock, Lock, PlayCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip, EmptyState, PageHeader } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Difficulty, Lesson } from "@/types";

type Status = "passed" | "in_progress" | "not_started";

export function LessonsLibrary({
  lessons,
  statuses,
  assignedIds,
  showStatus,
  lockedIds = [],
}: {
  lessons: Lesson[];
  statuses: Record<string, Status>;
  assignedIds: string[];
  showStatus: boolean;
  /**
   * Lessons this student's teacher has not opened yet. Empty for staff, and
   * empty for any class whose teacher never switched pacing on — which is the
   * default, so most students never see a lock at all.
   */
  lockedIds?: string[];
}) {
  const { t, pick } = useI18n();
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [grade, setGrade] = useState<number | "all">("all");

  const grades = useMemo(
    () => [...new Set(lessons.map((l) => l.grade_level))].sort((a, b) => a - b),
    [lessons],
  );

  const filtered = lessons.filter(
    (l) =>
      (difficulty === "all" || l.difficulty === difficulty) &&
      (grade === "all" || l.grade_level === grade),
  );

  return (
    <div className="space-y-6">
      <PageHeader title={t("lessons.title")} subtitle={t("lessons.subtitle")} />

      <div className="flex flex-wrap items-center gap-4">
        <FilterGroup label={t("lessons.filterDifficulty")}>
          <FilterChip active={difficulty === "all"} onClick={() => setDifficulty("all")}>
            {t("lessons.all")}
          </FilterChip>
          {(["beginner", "intermediate"] as const).map((d) => (
            <FilterChip key={d} active={difficulty === d} onClick={() => setDifficulty(d)}>
              {t(`difficulty.${d}`)}
            </FilterChip>
          ))}
        </FilterGroup>

        <FilterGroup label={t("lessons.filterGrade")}>
          <FilterChip active={grade === "all"} onClick={() => setGrade("all")}>
            {t("lessons.all")}
          </FilterChip>
          {grades.map((g) => (
            <FilterChip key={g} active={grade === g} onClick={() => setGrade(g)}>
              {g}
            </FilterChip>
          ))}
        </FilterGroup>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="🔍" message={t("lessons.empty")} />
        </Card>
      ) : (
        <div className="stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((lesson) => {
            const status = statuses[lesson.id] ?? "not_started";
            const assigned = assignedIds.includes(lesson.id);
            const locked = lockedIds.includes(lesson.id);

            // A locked lesson is still listed, greyed and unclickable. Hiding it
            // entirely would make the curriculum look shorter than it is; the
            // student should be able to see what's coming.
            const card = (
                <Card hover={!locked} className={cn("h-full", locked && "opacity-60")}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-2xl">
                      {lesson.icon}
                    </span>

                    {locked ? (
                      <span title={t("lessons.locked")} className="text-slate-300">
                        <Lock className="h-5 w-5" />
                      </span>
                    ) : (
                      showStatus && <StatusIcon status={status} />
                    )}
                  </div>

                  <h3 className="mt-4 font-bold leading-snug text-slate-900">
                    <span className="text-slate-300">{lesson.position}.</span>{" "}
                    {pick(lesson.title_ar, lesson.title_en)}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                    {pick(lesson.description_ar, lesson.description_en)}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Chip tone={lesson.difficulty === "beginner" ? "emerald" : "amber"}>
                      {t(`difficulty.${lesson.difficulty}`)}
                    </Chip>
                    <Chip>
                      {t("common.grade")} {lesson.grade_level}
                    </Chip>
                    <Chip>
                      <Clock className="h-3 w-3" />
                      {lesson.estimated_minutes} {t("common.minutes")}
                    </Chip>
                    {assigned && showStatus && !locked && (
                      <Chip tone="brand">{t("student.assigned")}</Chip>
                    )}
                    {locked && <Chip>{t("lessons.locked")}</Chip>}
                  </div>
                </Card>
            );

            return locked ? (
              <div key={lesson.id} title={t("lessons.lockedHint")}>
                {card}
              </div>
            ) : (
              <Link key={lesson.id} href={`/lessons/${lesson.slug}`}>
                {card}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StatusIcon({ status }: { status: Status }) {
  const { t } = useI18n();

  if (status === "passed") {
    return (
      <span title={t("lesson.completed")} className="text-emerald-500">
        <CheckCircle2 className="h-6 w-6" />
      </span>
    );
  }
  if (status === "in_progress") {
    return (
      <span title={t("lesson.inProgress")} className="text-amber-500">
        <PlayCircle className="h-6 w-6" />
      </span>
    );
  }
  return (
    <span title={t("lesson.notStarted")} className="text-slate-200">
      <Circle className="h-6 w-6" />
    </span>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-slate-400">{label}:</span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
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
      onClick={onClick}
      className={cn(
        "rounded-lg px-3 py-1.5 text-xs font-semibold transition",
        active ? "bg-brand-600 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300",
      )}
    >
      {children}
    </button>
  );
}
