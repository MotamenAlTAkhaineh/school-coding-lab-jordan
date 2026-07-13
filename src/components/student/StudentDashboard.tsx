"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Flame, Medal, Play, Star, Trophy, ClipboardCheck, Lock } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, EmptyState, ProgressBar, StatCard } from "@/components/ui";
import { AnnouncementsCard } from "@/components/announcements/AnnouncementsCard";
import { cn, formatDate, timeUntil } from "@/lib/utils";
import type { Badge, Competition, Lesson, Quiz, SessionUser } from "@/types";
import type { AnnouncementRow } from "@/lib/data/queries";

type Status = "passed" | "in_progress" | "not_started";

interface Props {
  user: SessionUser;
  progress: {
    percent: number;
    points: number;
    badgeCount: number;
    passedCount: number;
    assignedCount: number;
    streak: number;
    rank: number | null;
  };
  className: string | null;
  lessons: Lesson[];
  statuses: Record<string, Status>;
  quizzes: { quiz: Quiz; lesson: Lesson }[];
  competitions: Competition[];
  allBadges: Badge[];
  earnedBadges: string[];
  nextLesson: Lesson | null;
  announcements: AnnouncementRow[];
}

export function StudentDashboard({
  user,
  progress,
  className,
  lessons,
  statuses,
  quizzes,
  competitions,
  allBadges,
  earnedBadges,
  nextLesson,
  announcements,
}: Props) {
  const { t, lang, pick, dir } = useI18n();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="space-y-6">
      {/* Greeting + the single most important button on the page. */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-gradient-to-l from-brand-600 to-brand-700 p-6 text-white shadow-lift">
        <div>
          <p className="text-xl font-bold">
            {t("student.welcome")} {user.avatar_emoji} {user.first_name}!
          </p>
          <p className="mt-1 text-brand-100">
            {t("student.welcomeBack")}
            {className && <span className="ms-2 opacity-75">· {className}</span>}
          </p>
        </div>

        {nextLesson && (
          <Link
            href={`/lessons/${nextLesson.slug}`}
            className="btn inline-flex bg-white px-5 py-3 text-brand-700 shadow-sm hover:bg-brand-50"
          >
            <Play className="h-4 w-4" />
            {t("student.continue")}
            <Arrow className="h-4 w-4" />
          </Link>
        )}
      </div>

      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t("student.progress")}
          value={`${progress.percent}%`}
          icon={<Play className="h-5 w-5" />}
          tone="brand"
        />
        <StatCard
          label={t("student.points")}
          value={progress.points}
          suffix={progress.rank ? `#${progress.rank}` : undefined}
          icon={<Star className="h-5 w-5" />}
          tone="amber"
        />
        <StatCard
          label={t("student.badges")}
          value={`${progress.badgeCount}/${allBadges.length}`}
          icon={<Medal className="h-5 w-5" />}
          tone="emerald"
        />
        <StatCard
          label={t("student.streak")}
          value={progress.streak}
          icon={<Flame className={cn("h-5 w-5", progress.streak > 0 && "animate-flame text-orange-500")} />}
          tone="violet"
        />
      </div>

      {announcements.length > 0 && <AnnouncementsCard items={announcements} />}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader
              title={t("student.assigned")}
              subtitle={`${progress.passedCount}/${progress.assignedCount} ${t("lesson.completed")}`}
              icon={<Play className="h-[18px] w-[18px]" />}
            />

            {lessons.length === 0 ? (
              <EmptyState icon="📚" message={t("lessons.empty")} />
            ) : (
              <div className="space-y-2">
                {lessons.map((lesson) => (
                  <LessonRow key={lesson.id} lesson={lesson} status={statuses[lesson.id] ?? "not_started"} />
                ))}
              </div>
            )}
          </Card>

          <Card>
            <CardHeader title={t("student.myBadges")} icon={<Medal className="h-[18px] w-[18px]" />} />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {allBadges.map((badge) => {
                const earned = earnedBadges.includes(badge.code);
                return (
                  <div
                    key={badge.code}
                    title={earned ? pick(badge.description_ar, badge.description_en) : t("student.locked")}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition",
                      earned
                        ? "border-amber-200 bg-amber-50/60"
                        : "border-slate-100 bg-slate-50 opacity-50 grayscale",
                    )}
                  >
                    <span className="text-3xl">{earned ? badge.icon : "🔒"}</span>
                    <span className="text-[11px] font-semibold leading-tight text-slate-600">
                      {pick(badge.name_ar, badge.name_en)}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader
              title={t("student.upcomingQuizzes")}
              icon={<ClipboardCheck className="h-[18px] w-[18px]" />}
            />

            {quizzes.length === 0 ? (
              <EmptyState icon="✅" message={t("student.noQuizzes")} />
            ) : (
              <div className="space-y-2">
                {quizzes.map(({ quiz, lesson }) => (
                  <Link
                    key={quiz.id}
                    href={`/quiz/${quiz.id}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-brand-200 hover:bg-brand-50/40"
                  >
                    <span className="text-xl">{lesson.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {pick(quiz.title_ar, quiz.title_en)}
                      </p>
                      <p className="text-xs text-slate-400">
                        {quiz.questions.length} {t("quiz.question")}
                        {quiz.due_at && (
                          <span className="text-amber-600">
                            {" "}
                            · {t("student.due")}: {formatDate(quiz.due_at, lang)}
                          </span>
                        )}
                      </p>
                    </div>
                    <span className="chip bg-brand-50 text-brand-700">{t("student.takeQuiz")}</span>
                  </Link>
                ))}
              </div>
            )}
          </Card>

          <Card>
            <CardHeader
              title={t("student.activeCompetitions")}
              icon={<Trophy className="h-[18px] w-[18px]" />}
            />

            {competitions.length === 0 ? (
              <EmptyState icon="🏆" message={t("student.noCompetitions")} />
            ) : (
              <div className="space-y-2">
                {competitions.map((c) => (
                  <Link
                    key={c.id}
                    href={`/competitions/${c.id}`}
                    className="block rounded-xl border border-amber-100 bg-amber-50/50 p-3 transition hover:border-amber-300"
                  >
                    <p className="text-sm font-semibold text-slate-800">{pick(c.title_ar, c.title_en)}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <Chip tone="amber">
                        ⏳ {t("comp.timeLeft")}: {timeUntil(c.ends_at, lang)}
                      </Chip>
                      <span className="text-xs font-semibold text-amber-700">
                        {c.base_points} {t("common.points")}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

function LessonRow({ lesson, status }: { lesson: Lesson; status: Status }) {
  const { t, pick, lang } = useI18n();

  const chips = {
    passed: { tone: "emerald" as const, label: t("lesson.completed"), cta: t("student.review") },
    in_progress: { tone: "amber" as const, label: t("lesson.inProgress"), cta: t("student.continueLesson") },
    not_started: { tone: "slate" as const, label: t("lesson.notStarted"), cta: t("student.startLesson") },
  }[status];

  return (
    <Link
      href={`/lessons/${lesson.slug}`}
      className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-brand-200 hover:bg-brand-50/40"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xl">
        {lesson.icon}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-slate-800">
          {pick(lesson.title_ar, lesson.title_en)}
        </p>
        <p className="mt-0.5 text-xs text-slate-400">
          {lesson.estimated_minutes} {t("common.minutes")} · {t(`difficulty.${lesson.difficulty}`)}
          {lesson.exercise && ` · ${lesson.exercise.points} ${t("common.points")}`}
        </p>
      </div>

      <Chip tone={chips.tone} className="hidden sm:inline-flex">
        {chips.label}
      </Chip>
      <span className="chip bg-white text-xs font-semibold text-brand-600">{chips.cta}</span>
      <span className="sr-only">{lang}</span>
    </Link>
  );
}
