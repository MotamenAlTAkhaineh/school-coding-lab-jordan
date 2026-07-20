"use client";

import { Info, Lightbulb, MessageSquareQuote, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip } from "@/components/ui";
import { PrintButton, PrintFrame } from "./PrintFrame";

export interface DigestLesson {
  id: string;
  icon: string;
  titleAr: string;
  titleEn: string;
  /** The lesson's own plain-language description — already written for a non-programmer. */
  summaryAr: string;
  summaryEn: string;
}

export interface DigestBadge {
  code: string;
  icon: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
}

export interface DigestProject {
  id: string;
  title: string;
  description: string;
}

export interface DigestFeedback {
  id: string;
  teacherName: string;
  body: string;
  lessonTitleAr: string;
  lessonTitleEn: string;
  dateLabel: string;
}

export interface ParentDigestData {
  firstName: string;
  avatar: string;
  className: string | null;
  schoolName: string;
  gradeLevel: number | null;
  percent: number;
  points: number;
  streakDays: number;
  quizAverage: number;
  lessonsThisWeek: DigestLesson[];
  badges: DigestBadge[];
  projects: DigestProject[];
  feedback: DigestFeedback[];
}

/** One number and its label, sized for paper rather than for a dashboard. */
function Figure({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center">
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="mt-0.5 text-xs text-slate-500">{label}</p>
    </div>
  );
}

export function ParentDigest({ data }: { data: ParentDigestData }) {
  const { t, pick } = useI18n();

  const weekCount = data.lessonsThisWeek.length;

  /*
   * The opening sentence is the whole point of this page, so it is chosen from
   * what actually happened rather than being one generic greeting. A quiet week
   * still gets a true, specific, non-accusatory sentence — a parent digest that
   * reads as a complaint is one a teacher stops sending home.
   */
  const lead =
    weekCount > 0 && data.streakDays >= 3
      ? t("parents.lead.strong", { name: data.firstName, count: weekCount, streak: data.streakDays })
      : weekCount > 0
        ? t("parents.lead.some", { name: data.firstName, count: weekCount })
        : t("parents.lead.quiet", { name: data.firstName, percent: data.percent, points: data.points });

  return (
    <div className="space-y-5">
      <div className="no-print flex justify-end">
        <PrintButton label={t("parents.print")} />
      </div>

      <PrintFrame orientation="portrait">
        <div className="print-sheet mx-auto max-w-3xl space-y-4">
          <header className="rounded-2xl border border-brand-200 bg-brand-50/60 p-5">
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-card">
                {data.avatar}
              </span>
              <div className="min-w-0 flex-1">
                <h1 className="text-2xl font-bold text-slate-900">{t("parents.title")}</h1>
                <p className="mt-1 text-lg font-semibold text-slate-800">{data.firstName}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Chip tone="brand">
                    {t("parents.class")}: {data.className ?? t("parents.noClass")}
                  </Chip>
                  {data.gradeLevel !== null && (
                    <Chip tone="slate">
                      {t("common.grade")} {data.gradeLevel}
                    </Chip>
                  )}
                </div>
              </div>
            </div>

            {/* Said at the top, not in the small print: a parent needs to know
                where this page came from before they read a word of it. */}
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-slate-600">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              {t("parents.generatedBy", { school: data.schoolName })}
            </p>
          </header>

          <Card className="border-emerald-200 bg-emerald-50/50">
            <p className="text-base leading-relaxed text-slate-800">{lead}</p>
          </Card>

          <Card>
            <CardHeader title={t("parents.numbers")} icon={<Sparkles className="h-[18px] w-[18px]" />} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              <Figure value={`${data.percent}%`} label={t("parents.overall")} />
              <Figure value={String(data.points)} label={t("parents.points")} />
              <Figure value={String(data.streakDays)} label={t("parents.streak")} />
              <Figure value={data.quizAverage ? `${data.quizAverage}%` : "—"} label={t("parents.quizAvg")} />
              <Figure value={String(weekCount)} label={t("parents.lessonsThisWeek")} />
            </div>
          </Card>

          <Card>
            <CardHeader
              title={t("parents.learned", { name: data.firstName })}
              subtitle={weekCount > 0 ? t("parents.learnedNote") : undefined}
              icon={<Lightbulb className="h-[18px] w-[18px]" />}
            />

            {weekCount === 0 ? (
              <p className="text-sm leading-relaxed text-slate-600">
                {t("parents.learnedEmpty", { name: data.firstName })}
              </p>
            ) : (
              <ul className="space-y-3">
                {data.lessonsThisWeek.map((lesson) => (
                  <li key={lesson.id} className="flex gap-3 rounded-xl bg-slate-50 p-3">
                    <span className="text-xl">{lesson.icon}</span>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800">{pick(lesson.titleAr, lesson.titleEn)}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                        {pick(lesson.summaryAr, lesson.summaryEn)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader title={t("parents.badges")} icon={<Sparkles className="h-[18px] w-[18px]" />} />
              {data.badges.length === 0 ? (
                <p className="text-sm text-slate-600">{t("parents.badgesEmpty")}</p>
              ) : (
                <ul className="space-y-2">
                  {data.badges.map((badge) => (
                    <li key={badge.code} className="flex items-start gap-2">
                      <span className="text-lg">{badge.icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{pick(badge.nameAr, badge.nameEn)}</p>
                        <p className="text-xs text-slate-500">{pick(badge.descAr, badge.descEn)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card>
              <CardHeader
                title={t("parents.projects")}
                subtitle={data.projects.length > 0 ? t("parents.projectsNote", { name: data.firstName }) : undefined}
                icon={<Rocket className="h-[18px] w-[18px]" />}
              />
              {data.projects.length === 0 ? (
                <p className="text-sm text-slate-600">{t("parents.projectsEmpty")}</p>
              ) : (
                <ul className="space-y-2">
                  {data.projects.map((project) => (
                    <li key={project.id}>
                      <p className="text-sm font-semibold text-slate-800">{project.title}</p>
                      {project.description && <p className="text-xs text-slate-500">{project.description}</p>}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          <Card>
            <CardHeader title={t("parents.feedback")} icon={<MessageSquareQuote className="h-[18px] w-[18px]" />} />
            {data.feedback.length === 0 ? (
              <p className="text-sm text-slate-600">{t("parents.feedbackEmpty")}</p>
            ) : (
              <ul className="space-y-3">
                {data.feedback.map((note) => (
                  <li key={note.id} className="rounded-xl border-s-4 border-brand-300 bg-slate-50 p-3">
                    <p className="text-sm leading-relaxed text-slate-700">{note.body}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {note.teacherName} · {pick(note.lessonTitleAr, note.lessonTitleEn)} · {note.dateLabel}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="border-amber-200 bg-amber-50/50">
            <CardHeader title={t("parents.help")} icon={<Lightbulb className="h-[18px] w-[18px]" />} />
            <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
              <li>• {t("parents.help1")}</li>
              <li>• {t("parents.help2")}</li>
              <li>• {t("parents.help3")}</li>
            </ul>
          </Card>

          <p className="flex items-start gap-2 rounded-xl bg-slate-100 px-3 py-2 text-xs leading-relaxed text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            {t("parents.privacy")}
          </p>
        </div>
      </PrintFrame>
    </div>
  );
}
