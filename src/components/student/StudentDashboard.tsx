"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  Flame,
  Images,
  Medal,
  MessageSquareQuote,
  Play,
  Star,
  Target,
  Trophy,
  ClipboardCheck,
  Lock,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, EmptyState, ProgressBar, StatCard } from "@/components/ui";
import { AnnouncementsCard } from "@/components/announcements/AnnouncementsCard";
import { setDailyGoal } from "@/lib/data/actions-v03";
import { cn, formatDate, timeUntil } from "@/lib/utils";
import type { Badge, Certificate, Competition, DailyGoal, Lesson, Quiz, SessionUser, TrackCode } from "@/types";
import type { AnnouncementRow, FeedbackRow } from "@/lib/data/queries";

type Status = "passed" | "in_progress" | "not_started";

interface TrackRow {
  code: TrackCode;
  name_ar: string;
  name_en: string;
  icon: string;
  done: number;
  total: number;
  earned: boolean;
}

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
  /**
   * `lesson` is null for a quiz a teacher generated straight from a worksheet —
   * it belongs to a class, not to a lesson in the curriculum.
   */
  quizzes: { quiz: Quiz; lesson: Lesson | null }[];
  competitions: Competition[];
  allBadges: Badge[];
  earnedBadges: string[];
  nextLesson: Lesson | null;
  announcements: AnnouncementRow[];
  dailyGoal: DailyGoal | null;
  dueReviews: number;
  tracks: TrackRow[];
  certificates: Certificate[];
  feedback: FeedbackRow[];
  publishedProjects: number;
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
  dailyGoal,
  dueReviews,
  tracks,
  certificates,
  feedback,
  publishedProjects,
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

      <div className="stagger grid gap-4 lg:grid-cols-2">
        <DailyGoalCard goal={dailyGoal} />
        <ReviewCard due={dueReviews} />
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

          <FeedbackCard items={feedback} />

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
          <TracksCard tracks={tracks} certificates={certificates} />

          <ProjectsCard published={publishedProjects} />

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
                    <span className="text-xl">{lesson?.icon ?? "📝"}</span>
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

const GOAL_CHOICES = [1, 2, 3, 4, 5];

/**
 * The student's own target for today.
 *
 * Everything here is phrased as an invitation rather than an assignment, and
 * there is no failure state: a goal that hasn't been met yet gets the same warm
 * copy as one that has. A self-chosen number that occasionally goes unmet is
 * still doing its job; a number that makes a twelve-year-old feel watched is
 * not.
 */
function DailyGoalCard({ goal }: { goal: DailyGoal | null }) {
  const { t } = useI18n();
  const [pending, startTransition] = useTransition();
  const [editing, setEditing] = useState(false);

  const choose = (target: number) => {
    setEditing(false);
    // 15 minutes per exercise is the median from the lesson estimates — the
    // student picks a count, not a stopwatch.
    startTransition(() => void setDailyGoal(target, target * 15));
  };

  if (!goal || editing) {
    return (
      <Card>
        <CardHeader title={t("home.goal.title")} icon={<Target className="h-[18px] w-[18px]" />} />
        <p className="text-sm text-slate-600">{t("home.goal.ask")}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {GOAL_CHOICES.map((n) => (
            <button
              key={n}
              type="button"
              disabled={pending}
              onClick={() => choose(n)}
              className={cn(
                "h-11 w-11 rounded-xl border text-base font-bold transition",
                goal?.target_exercises === n
                  ? "border-brand-300 bg-brand-50 text-brand-700"
                  : "border-slate-200 text-slate-600 hover:border-brand-300 hover:bg-brand-50/50 hover:text-brand-700",
                pending && "opacity-50",
              )}
            >
              {n}
            </button>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-400">
          {pending ? t("home.goal.saving") : t("home.goal.private")}
        </p>
      </Card>
    );
  }

  const percent = (goal.completed_exercises / Math.max(1, goal.target_exercises)) * 100;
  const reached = goal.completed_exercises >= goal.target_exercises;

  return (
    <Card>
      <CardHeader
        title={t("home.goal.title")}
        icon={<Target className="h-[18px] w-[18px]" />}
        action={
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="text-xs font-semibold text-brand-600 hover:text-brand-700"
          >
            {t("home.goal.change")}
          </button>
        }
      />

      <p className="text-2xl font-bold text-slate-900">
        {t("home.goal.count", { done: goal.completed_exercises, target: goal.target_exercises })}
        <span className="ms-2 text-sm font-medium text-slate-400">{t("home.goal.exercises")}</span>
      </p>

      <ProgressBar percent={percent} className="mt-3" />

      <p className="mt-3 text-sm text-slate-500">
        {reached ? t("home.goal.reached") : t("home.goal.onTrack")}
      </p>
    </Card>
  );
}

/** Spaced repetition, surfaced only when there is genuinely something due. */
function ReviewCard({ due }: { due: number }) {
  const { t } = useI18n();

  if (due === 0) {
    return (
      <Card className="flex items-center justify-center">
        <p className="text-sm text-slate-400">{t("home.review.none")}</p>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader title={t("home.review.title")} icon={<Brain className="h-[18px] w-[18px]" />} />
      <p className="text-2xl font-bold text-slate-900">{t("home.review.due", { count: due })}</p>
      <p className="mt-2 text-sm text-slate-500">{t("home.review.hint")}</p>
      <Link href="/review" className="btn-ghost mt-3 inline-flex text-sm font-semibold text-brand-600">
        {t("home.review.start")}
      </Link>
    </Card>
  );
}

function TracksCard({ tracks, certificates }: { tracks: TrackRow[]; certificates: Certificate[] }) {
  const { t, pick } = useI18n();

  return (
    <Card>
      <CardHeader
        title={t("home.tracks.title")}
        subtitle={t("home.tracks.subtitle")}
        icon={<Award className="h-[18px] w-[18px]" />}
      />

      <div className="space-y-3">
        {tracks.map((track) => (
          <div key={track.code}>
            <div className="flex items-center gap-2">
              <span className="text-base">{track.icon}</span>
              <span className="flex-1 truncate text-sm font-semibold text-slate-800">
                {pick(track.name_ar, track.name_en)}
              </span>
              {track.earned && <Chip tone="emerald">{t("home.tracks.ready")}</Chip>}
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <ProgressBar percent={(track.done / Math.max(1, track.total)) * 100} className="flex-1" />
              <span className="shrink-0 text-xs text-slate-400">
                {t("home.tracks.lessons", { done: track.done, total: track.total })}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        {certificates.length > 0
          ? `🎓 ${certificates.length} ${t("home.tracks.earned")}`
          : t("home.tracks.noneYet")}
      </p>

      <Link
        href="/certificates"
        className="mt-2 inline-flex text-sm font-semibold text-brand-600 hover:text-brand-700"
      >
        {t("home.tracks.myCertificates")}
      </Link>
    </Card>
  );
}

function FeedbackCard({ items }: { items: FeedbackRow[] }) {
  const { t, lang, pick } = useI18n();

  return (
    <Card>
      <CardHeader
        title={t("home.feedback.title")}
        icon={<MessageSquareQuote className="h-[18px] w-[18px]" />}
      />

      {items.length === 0 ? (
        <EmptyState icon="✍️" message={t("home.feedback.empty")} />
      ) : (
        <div className="space-y-3">
          {items.map((f) => (
            // `border-s` puts the quote rule on the side the text starts from.
            <div key={f.id} className="rounded-xl border-s-2 border-brand-200 bg-slate-50/60 p-3">
              <p className="text-sm leading-relaxed text-slate-700">{f.body}</p>
              <p className="mt-2 text-xs text-slate-400">
                {f.teacherName} · {t("home.feedback.on")} {pick(f.lessonTitleAr, f.lessonTitleEn)} ·{" "}
                {formatDate(f.created_at, lang)}
              </p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

function ProjectsCard({ published }: { published: number }) {
  const { t } = useI18n();

  return (
    <Card>
      <CardHeader title={t("home.projects.title")} icon={<Images className="h-[18px] w-[18px]" />} />

      {published > 0 ? (
        <p className="text-2xl font-bold text-slate-900">
          {published}
          <span className="ms-2 text-sm font-medium text-slate-400">{t("home.projects.published")}</span>
        </p>
      ) : (
        <p className="text-sm leading-relaxed text-slate-500">{t("home.projects.none")}</p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <Link href="/playground" className="chip bg-brand-50 font-semibold text-brand-700 hover:bg-brand-100">
          {t("home.projects.start")}
        </Link>
        <Link href="/gallery" className="chip bg-slate-100 font-semibold text-slate-600 hover:bg-slate-200">
          {t("home.projects.gallery")}
        </Link>
      </div>
    </Card>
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
