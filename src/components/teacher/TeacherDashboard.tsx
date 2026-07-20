"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  AlertTriangle,
  Bot,
  Check,
  ClipboardCheck,
  FileCode2,
  Megaphone,
  Plus,
  Sparkles,
  Users,
  Wand2,
  X,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, EmptyState, PageHeader, PlaceholderNote, ProgressBar, StatCard } from "@/components/ui";
import { AnnouncementsCard } from "@/components/announcements/AnnouncementsCard";
import { RosterImportPanel } from "./RosterImportPanel";
import { LessonGatingPanel } from "./LessonGatingPanel";
import { LessonPlanPanel } from "./LessonPlanPanel";
import { SubmissionFeedbackForm } from "./SubmissionFeedbackForm";
import { cn, formatDate } from "@/lib/utils";
import type { AiFeature, Feedback, Klass, Lang, Lesson, Role, Submission } from "@/types";
import type { AnnouncementRow } from "@/lib/data/queries";
import type { ClassStats, CommonMistake, StudentProgress } from "@/lib/data/analytics";
import type { GeneratedQuestion } from "@/lib/ai/provider";
import type { ImportResult } from "@/lib/data/actions-v03";

interface SubmissionRow {
  submission: Submission;
  studentName: string;
  studentAvatar: string;
  lessonTitleAr: string;
  lessonTitleEn: string;
  feedback: Feedback | null;
}

interface AiLogRow {
  id: string;
  feature: AiFeature;
  prompt: string;
  response: string;
  created_at: string;
  userName: string;
  userRole: Role;
}

interface Detail {
  klass: Klass;
  stats: ClassStats;
  students: StudentProgress[];
  submissions: SubmissionRow[];
  mistakes: CommonMistake[];
  assignedLessonIds: string[];
  unlockedLessonIds: string[];
}

interface Actions {
  createClass: (formData: FormData) => Promise<void>;
  addStudent: (formData: FormData) => Promise<void>;
  assignLesson: (formData: FormData) => Promise<void>;
  toggleClassAiHints: (classId: string, enabled: boolean) => Promise<void>;
  requestQuizGeneration: (
    lessonId: string,
    lang: "ar" | "en",
  ) => Promise<{ questions: GeneratedQuestion[]; note: string }>;
  requestLessonSimplification: (lessonId: string, lang: "ar" | "en") => Promise<string>;
  approveGeneratedQuiz: (lessonId: string, classId: string) => Promise<{ ok: boolean }>;
  createAnnouncement: (formData: FormData) => Promise<void>;
  importRosterCsv: (classId: string, csv: string) => Promise<ImportResult>;
  toggleLessonGating: (classId: string, enabled: boolean) => Promise<void>;
  setLessonUnlocked: (classId: string, lessonId: string, unlocked: boolean) => Promise<void>;
  leaveFeedback: (formData: FormData) => Promise<{ ok: boolean }>;
  requestLessonPlan: (lessonId: string, classId: string | null, lang: Lang) => Promise<string>;
}

export function TeacherDashboard({
  classes,
  detail,
  lessons,
  announcements,
  aiLogs,
  actions,
}: {
  classes: Klass[];
  detail: Detail | null;
  lessons: Lesson[];
  announcements: AnnouncementRow[];
  aiLogs: AiLogRow[];
  actions: Actions;
}) {
  const { t, pick } = useI18n();
  const router = useRouter();
  const [modal, setModal] = useState<null | "class" | "student" | "assign" | "quiz" | "simplify" | "announce">(
    null,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("teacher.title")}
        subtitle={t("teacher.subtitle")}
        action={
          <button onClick={() => setModal("class")} className="btn-primary">
            <Plus className="h-4 w-4" />
            {t("teacher.createClass")}
          </button>
        }
      />

      {/* Class picker. A teacher usually has two or three, so tabs beat a dropdown. */}
      {classes.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {classes.map((c) => (
            <Link
              key={c.id}
              href={`/teacher?class=${c.id}`}
              className={cn(
                "rounded-xl border px-4 py-2 text-sm font-semibold transition",
                detail?.klass.id === c.id
                  ? "border-brand-300 bg-brand-50 text-brand-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-brand-200",
              )}
            >
              {c.name}
              <span className="ms-2 text-xs font-normal text-slate-400">
                {t("common.grade")} {c.grade_level}
              </span>
            </Link>
          ))}
        </div>
      )}

      {!detail ? (
        <Card>
          <EmptyState icon="🏫" message={t("teacher.noStudents")} />
          <div className="flex justify-center">
            <button onClick={() => setModal("class")} className="btn-primary">
              <Plus className="h-4 w-4" />
              {t("teacher.createClass")}
            </button>
          </div>
        </Card>
      ) : (
        <>
          <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label={t("common.students")}
              value={detail.stats.studentCount}
              icon={<Users className="h-5 w-5" />}
            />
            <StatCard
              label={t("teacher.avgProgress")}
              value={`${detail.stats.avgProgress}%`}
              icon={<ClipboardCheck className="h-5 w-5" />}
              tone="emerald"
            />
            <StatCard
              label={t("admin.avgQuiz")}
              value={`${detail.stats.avgQuiz}%`}
              icon={<FileCode2 className="h-5 w-5" />}
              tone="amber"
            />
            <StatCard
              label={t("admin.lessonsDone")}
              value={detail.stats.lessonsCompleted}
              icon={<Sparkles className="h-5 w-5" />}
              tone="violet"
            />
          </div>

          {/* The teacher's four verbs, one row. */}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setModal("student")} className="btn-secondary">
              <Plus className="h-4 w-4" />
              {t("teacher.addStudent")}
            </button>
            <button onClick={() => setModal("assign")} className="btn-secondary">
              <Plus className="h-4 w-4" />
              {t("teacher.assignLesson")}
            </button>
            <button onClick={() => setModal("quiz")} className="btn-ai">
              <Wand2 className="h-4 w-4" />
              {t("teacher.aiQuizGen")}
            </button>
            <button onClick={() => setModal("simplify")} className="btn-ai">
              <Bot className="h-4 w-4" />
              {t("teacher.aiSimplify")}
            </button>
            <button onClick={() => setModal("announce")} className="btn-secondary">
              <Megaphone className="h-4 w-4" />
              {t("ann.new")}
            </button>

            <AiHintsToggle
              classId={detail.klass.id}
              enabled={detail.klass.ai_hints_enabled}
              onToggle={actions.toggleClassAiHints}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader title={t("teacher.studentProgress")} icon={<Users className="h-[18px] w-[18px]" />} />

              {detail.students.length === 0 ? (
                <EmptyState icon="🙋" message={t("teacher.noStudents")} />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 text-xs text-slate-400">
                        <th className="pb-2 text-start font-medium">{t("common.name")}</th>
                        <th className="pb-2 text-start font-medium">{t("common.progress")}</th>
                        <th className="pb-2 text-start font-medium">{t("common.points")}</th>
                        <th className="hidden pb-2 text-start font-medium sm:table-cell">
                          {t("admin.avgQuiz")}
                        </th>
                        <th className="hidden pb-2 text-start font-medium lg:table-cell">
                          {t("teacher.lastActive")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {detail.students.map((p) => (
                        <tr key={p.student.id} className="hover:bg-slate-50/60">
                          <td className="py-2.5">
                            <span className="flex items-center gap-2">
                              <span className="text-lg">{p.student.avatar_emoji}</span>
                              <span className="font-medium text-slate-800">{p.student.first_name}</span>
                              <span className="text-xs text-slate-300">{p.student.school_student_id}</span>
                            </span>
                          </td>
                          <td className="py-2.5">
                            <div className="flex w-32 items-center gap-2">
                              <ProgressBar percent={p.percent} showLabel />
                            </div>
                          </td>
                          <td className="py-2.5 font-semibold text-slate-700">{p.points}</td>
                          <td className="hidden py-2.5 sm:table-cell">
                            {p.avgQuizPercent ? (
                              <Chip tone={p.avgQuizPercent >= 70 ? "emerald" : "amber"}>{p.avgQuizPercent}%</Chip>
                            ) : (
                              <span className="text-slate-300">—</span>
                            )}
                          </td>
                          <td className="hidden py-2.5 text-xs text-slate-400 lg:table-cell">
                            {p.lastActive ? formatDate(p.lastActive, "en") : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>

            <Card>
              <CardHeader
                title={t("teacher.commonMistakes")}
                icon={<AlertTriangle className="h-[18px] w-[18px]" />}
              />

              {detail.mistakes.length === 0 ? (
                <EmptyState icon="🎉" message={t("common.none")} />
              ) : (
                <div className="space-y-3">
                  {detail.mistakes.map((m) => (
                    <div key={m.checkId} className="rounded-xl border border-rose-100 bg-rose-50/50 p-3">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-800">{pick(m.labelAr, m.labelEn)}</p>
                        <Chip tone="rose" className="shrink-0">
                          {m.studentCount}
                        </Chip>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">{pick(m.lessonTitleAr, m.lessonTitleEn)}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">{pick(m.hintAr, m.hintEn)}</p>
                    </div>
                  ))}
                  <p className="text-xs text-slate-400">{t("teacher.mistakeCount")}</p>
                </div>
              )}
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader title={t("teacher.submissions")} icon={<FileCode2 className="h-[18px] w-[18px]" />} />

              {detail.submissions.length === 0 ? (
                <EmptyState icon="📝" message={t("teacher.noSubmissions")} />
              ) : (
                <div className="space-y-2">
                  {detail.submissions.map((row) => (
                    <SubmissionItem
                      key={row.submission.id}
                      row={row}
                      leaveFeedback={actions.leaveFeedback}
                    />
                  ))}
                </div>
              )}
            </Card>

            <Card>
              <CardHeader
                title={t("teacher.aiLogs")}
                subtitle={t("teacher.aiLogsNote")}
                icon={<Bot className="h-[18px] w-[18px]" />}
              />

              {aiLogs.length === 0 ? (
                <EmptyState icon="🤖" message={t("common.none")} />
              ) : (
                <div className="space-y-2">
                  {aiLogs.map((log) => (
                    <div key={log.id} className="rounded-xl border border-slate-100 p-3">
                      <div className="flex items-center gap-2">
                        <Chip tone="violet">{log.feature}</Chip>
                        <span className="text-xs font-medium text-slate-600">{log.userName}</span>
                        <span className="ms-auto text-xs text-slate-300">{formatDate(log.created_at, "en")}</span>
                      </div>
                      <p className="mt-2 line-clamp-1 text-xs text-slate-500">{log.prompt}</p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-700">{log.response}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          <LessonPlanPanel
            lessons={lessons}
            classId={detail.klass.id}
            requestPlan={actions.requestLessonPlan}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <LessonGatingPanel
              classId={detail.klass.id}
              enabled={detail.klass.lesson_gating_enabled}
              lessons={lessons}
              unlockedLessonIds={detail.unlockedLessonIds}
              toggleGating={actions.toggleLessonGating}
              setUnlocked={actions.setLessonUnlocked}
            />

            <RosterImportPanel
              classes={classes}
              selectedClassId={detail.klass.id}
              importRoster={actions.importRosterCsv}
            />
          </div>

          <AnnouncementsCard
            items={announcements}
            action={
              <button onClick={() => setModal("announce")} className="btn-ghost text-sm">
                <Plus className="h-4 w-4" />
                {t("ann.new")}
              </button>
            }
          />
        </>
      )}

      {modal === "class" && (
        <Modal title={t("teacher.createClass")} onClose={() => setModal(null)}>
          <form
            action={async (fd) => {
              await actions.createClass(fd);
              setModal(null);
              router.refresh();
            }}
            className="space-y-4"
          >
            <div>
              <label className="label" htmlFor="name">
                {t("teacher.className")}
              </label>
              <input id="name" name="name" required placeholder="السادس - أ" className="field" />
            </div>
            <div>
              <label className="label" htmlFor="grade_level">
                {t("common.grade")}
              </label>
              <select id="grade_level" name="grade_level" className="field" defaultValue="6">
                {[5, 6, 7, 8, 9, 10].map((g) => (
                  <option key={g} value={g}>
                    {t("common.grade")} {g}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-primary w-full">
              {t("common.create")}
            </button>
          </form>
        </Modal>
      )}

      {modal === "student" && detail && (
        <Modal title={t("teacher.addStudent")} onClose={() => setModal(null)}>
          <form
            action={async (fd) => {
              await actions.addStudent(fd);
              setModal(null);
              router.refresh();
            }}
            className="space-y-4"
          >
            <input type="hidden" name="class_id" value={detail.klass.id} />
            <div>
              <label className="label" htmlFor="first_name">
                {t("teacher.studentFirstName")}
              </label>
              <input id="first_name" name="first_name" required placeholder="ليان" className="field" />
            </div>
            <div>
              <label className="label" htmlFor="school_student_id">
                {t("teacher.studentId")}
              </label>
              <input id="school_student_id" name="school_student_id" required placeholder="S-1025" className="field" dir="ltr" />
            </div>

            {/* Deliberately no surname, no birthdate, no personal email field. */}
            <PlaceholderNote>{t("ai.safety.1")}</PlaceholderNote>

            <button type="submit" className="btn-primary w-full">
              {t("common.add")}
            </button>
          </form>
        </Modal>
      )}

      {modal === "assign" && detail && (
        <Modal title={t("teacher.assignLesson")} onClose={() => setModal(null)}>
          <form
            action={async (fd) => {
              await actions.assignLesson(fd);
              setModal(null);
              router.refresh();
            }}
            className="space-y-4"
          >
            <input type="hidden" name="class_id" value={detail.klass.id} />
            <div>
              <label className="label" htmlFor="lesson_id">
                {t("teacher.selectLesson")}
              </label>
              <select id="lesson_id" name="lesson_id" className="field">
                {lessons.map((l) => (
                  <option key={l.id} value={l.id} disabled={detail.assignedLessonIds.includes(l.id)}>
                    {l.position}. {pick(l.title_ar, l.title_en)}
                    {detail.assignedLessonIds.includes(l.id) ? " ✓" : ""}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-primary w-full">
              {t("teacher.assignLesson")}
            </button>
          </form>
        </Modal>
      )}

      {modal === "quiz" && (
        <Modal title={t("teacher.aiQuizGen")} onClose={() => setModal(null)} wide>
          <QuizGenerator
            lessons={lessons}
            classId={detail?.klass.id ?? null}
            generate={actions.requestQuizGeneration}
            approve={actions.approveGeneratedQuiz}
          />
        </Modal>
      )}

      {modal === "announce" && (
        <Modal title={t("ann.new")} onClose={() => setModal(null)}>
          <form
            action={async (fd) => {
              await actions.createAnnouncement(fd);
              setModal(null);
              router.refresh();
            }}
            className="space-y-4"
          >
            <div>
              <label className="label" htmlFor="ann_title">
                {t("ann.titleField")}
              </label>
              <input id="ann_title" name="title" required className="field" />
            </div>
            <div>
              <label className="label" htmlFor="ann_body">
                {t("ann.bodyField")}
              </label>
              <textarea id="ann_body" name="body" rows={4} className="field resize-none" />
            </div>
            <div>
              <label className="label" htmlFor="ann_class">
                {t("ann.audience")}
              </label>
              <select id="ann_class" name="class_id" className="field" defaultValue={detail?.klass.id ?? "school"}>
                <option value="school">{t("ann.school")}</option>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-primary w-full">
              <Megaphone className="h-4 w-4" />
              {t("ann.post")}
            </button>
          </form>
        </Modal>
      )}

      {modal === "simplify" && (
        <Modal title={t("ai.simplify.title")} onClose={() => setModal(null)} wide>
          <LessonSimplifier lessons={lessons} simplify={actions.requestLessonSimplification} />
        </Modal>
      )}
    </div>
  );
}

function SubmissionItem({
  row,
  leaveFeedback,
}: {
  row: SubmissionRow;
  leaveFeedback: (formData: FormData) => Promise<{ ok: boolean }>;
}) {
  const { t, pick } = useI18n();
  const [open, setOpen] = useState(false);
  const passed = row.submission.status === "passed";

  return (
    <div className="rounded-xl border border-slate-100">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 p-3 text-start transition hover:bg-slate-50/60"
      >
        <span className="text-lg">{row.studentAvatar}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-800">{row.studentName}</p>
          <p className="truncate text-xs text-slate-400">{pick(row.lessonTitleAr, row.lessonTitleEn)}</p>
        </div>
        <Chip tone={passed ? "emerald" : "amber"}>
          {passed ? t("lesson.completed") : t("lesson.inProgress")}
        </Chip>
        <span className="hidden text-xs text-slate-300 sm:inline">
          {t("ex.attempts")}: {row.submission.attempts}
        </span>
      </button>

      {open && (
        <>
          <pre className="code-ltr max-h-48 overflow-auto border-t border-slate-100 bg-slate-900 p-3 text-xs leading-relaxed text-slate-200">
            {row.submission.code || "—"}
          </pre>

          {/* Feedback lives behind the same disclosure as the code, because a
              note written without reading the work is worth nothing. */}
          <SubmissionFeedbackForm
            submissionId={row.submission.id}
            existing={row.feedback}
            leaveFeedback={leaveFeedback}
          />
        </>
      )}
    </div>
  );
}

function AiHintsToggle({
  classId,
  enabled,
  onToggle,
}: {
  classId: string;
  enabled: boolean;
  onToggle: (classId: string, enabled: boolean) => Promise<void>;
}) {
  const { t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [on, setOn] = useState(enabled);

  return (
    <button
      disabled={pending}
      onClick={() => {
        const next = !on;
        setOn(next);
        startTransition(async () => {
          await onToggle(classId, next);
          router.refresh();
        });
      }}
      className={cn(
        "btn ms-auto border",
        on
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
          : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100",
      )}
      title={t("teacher.aiHintsToggle")}
    >
      <Sparkles className="h-4 w-4" />
      {t("teacher.aiHintsToggle")}:{" "}
      <span className="font-bold">{on ? t("teacher.aiHintsOn") : t("teacher.aiHintsOff")}</span>
    </button>
  );
}

function QuizGenerator({
  lessons,
  classId,
  generate,
  approve,
}: {
  lessons: Lesson[];
  classId: string | null;
  generate: (lessonId: string, lang: "ar" | "en") => Promise<{ questions: GeneratedQuestion[]; note: string }>;
  approve: (lessonId: string, classId: string) => Promise<{ ok: boolean }>;
}) {
  const { t, lang, pick } = useI18n();
  const router = useRouter();
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? "");
  const [result, setResult] = useState<{ questions: GeneratedQuestion[]; note: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [approving, setApproving] = useState(false);
  const [approved, setApproved] = useState(false);

  async function run() {
    setLoading(true);
    setApproved(false);
    setResult(await generate(lessonId, lang));
    setLoading(false);
  }

  async function publish() {
    if (!classId) return;
    setApproving(true);
    const { ok } = await approve(lessonId, classId);
    setApproved(ok);
    setApproving(false);
    if (ok) router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[200px] flex-1">
          <label className="label" htmlFor="quiz_lesson">
            {t("teacher.selectLesson")}
          </label>
          <select
            id="quiz_lesson"
            value={lessonId}
            onChange={(e) => setLessonId(e.target.value)}
            className="field"
          >
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.position}. {pick(l.title_ar, l.title_en)}
              </option>
            ))}
          </select>
        </div>

        <button onClick={run} disabled={loading} className="btn-ai">
          <Wand2 className="h-4 w-4" />
          {loading ? t("teacher.generating") : t("teacher.generate")}
        </button>
      </div>

      <PlaceholderNote>{t("teacher.quizGenNote")}</PlaceholderNote>

      {result && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-violet-700">{result.note}</p>

            {/* The review-then-approve step: publishing is deliberate, never automatic. */}
            {classId &&
              (approved ? (
                <p className="flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
                  <Check className="h-4 w-4" />
                  {t("teacher.quizApproved")}
                </p>
              ) : (
                <button onClick={publish} disabled={approving} className="btn-primary">
                  <Check className="h-4 w-4" />
                  {approving ? t("common.loading") : t("teacher.approveQuiz")}
                </button>
              ))}
          </div>

          {result.questions.map((q, i) => (
            <div key={i} className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-start gap-2">
                <Chip tone="violet">{i + 1}</Chip>
                <p className="flex-1 text-sm font-semibold text-slate-800">{q.prompt}</p>
              </div>

              {q.code_snippet && (
                <pre className="code-ltr mt-3 overflow-x-auto rounded-lg bg-slate-900 p-3 text-xs text-slate-200">
                  {q.code_snippet}
                </pre>
              )}

              <ul className="mt-3 space-y-1.5">
                {q.options.map((opt, oi) => (
                  <li
                    key={oi}
                    className={cn(
                      "rounded-lg px-3 py-1.5 text-sm",
                      oi === q.correct_index
                        ? "bg-emerald-50 font-medium text-emerald-700"
                        : "bg-slate-50 text-slate-600",
                    )}
                  >
                    {opt}
                  </li>
                ))}
              </ul>

              <p className="mt-2 text-xs text-slate-500">{q.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function LessonSimplifier({
  lessons,
  simplify,
}: {
  lessons: Lesson[];
  simplify: (lessonId: string, lang: "ar" | "en") => Promise<string>;
}) {
  const { t, lang, pick } = useI18n();
  const [lessonId, setLessonId] = useState(lessons[0]?.id ?? "");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    setText(await simplify(lessonId, lang));
    setLoading(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[200px] flex-1">
          <label className="label" htmlFor="simplify_lesson">
            {t("teacher.selectLesson")}
          </label>
          <select
            id="simplify_lesson"
            value={lessonId}
            onChange={(e) => setLessonId(e.target.value)}
            className="field"
          >
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.position}. {pick(l.title_ar, l.title_en)}
              </option>
            ))}
          </select>
        </div>

        <button onClick={run} disabled={loading} className="btn-ai">
          <Bot className="h-4 w-4" />
          {loading ? t("ai.thinking") : t("ai.simplify.action")}
        </button>
      </div>

      <PlaceholderNote>{t("ai.panel.placeholder")}</PlaceholderNote>

      {text && (
        <div className="whitespace-pre-wrap rounded-xl border border-violet-100 bg-violet-50/50 p-4 text-sm leading-relaxed text-slate-700">
          {text}
        </div>
      )}
    </div>
  );
}

function Modal({
  title,
  onClose,
  children,
  wide = false,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4 py-10">
      <div
        className={cn(
          "w-full rounded-2xl bg-white p-6 shadow-xl",
          wide ? "max-w-2xl" : "max-w-md",
        )}
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <button onClick={onClose} className="btn-ghost p-2" aria-label="close">
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
