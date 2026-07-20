import { LESSONS, QUIZZES, getLessonById } from "@/lib/seed/lessons";
import { challengesForLesson, getChallenge } from "@/lib/seed/challenges";
import { BADGES } from "@/lib/seed/badges";
import { getStore } from "./store";
import type {
  AiLog,
  Announcement,
  Certificate,
  Challenge,
  CustomLesson,
  ChallengeAttempt,
  Competition,
  CompetitionEntry,
  DailyGoal,
  Feedback,
  Klass,
  Lesson,
  Notification,
  Profile,
  Project,
  Quiz,
  QuizAttempt,
  QuizQuestion,
  ReactionKind,
  ReviewItem,
  Role,
  Snippet,
  Submission,
  TrackCode,
} from "@/types";

export interface AnnouncementRow extends Announcement {
  authorName: string;
  authorRole: Role;
  authorAvatar: string;
}

/*
 * Read model.
 *
 * Every page reads through this module, so swapping Demo Mode for Supabase is a
 * change here and nowhere else. The Supabase implementations live in
 * src/lib/supabase/queries.ts and return the same shapes.
 */

// ── Lessons ────────────────────────────────────────────────────────────────

export function listLessons(): Lesson[] {
  return [...LESSONS].sort((a, b) => a.position - b.position);
}

export function findLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function findQuiz(id: string): Quiz | undefined {
  // Lesson quizzes live in the static curriculum; teacher-created ones in the store.
  return QUIZZES.find((q) => q.id === id) ?? getStore().classQuizzes.find((q) => q.id === id);
}

/**
 * Whether a viewer may open a quiz.
 *
 * Lesson quizzes are part of the shared curriculum and open to anyone signed
 * in. A class quiz — teacher-created or generated — belongs to one class, and
 * it ships its own answer key to whoever loads it.
 */
export function quizVisibleTo(
  quiz: Quiz,
  viewer: { id: string; role: Role; school_id: string },
): boolean {
  if (quiz.class_id === null) return true;
  return visibleClassIds(viewer).includes(quiz.class_id);
}

export function listBadges() {
  return BADGES;
}

// ── People ─────────────────────────────────────────────────────────────────

export function findProfile(id: string): Profile | undefined {
  return getStore().profiles.find((p) => p.id === id);
}

export function listStudents(schoolId: string): Profile[] {
  return getStore().profiles.filter((p) => p.school_id === schoolId && p.role === "student");
}

export function listTeachers(schoolId: string): Profile[] {
  return getStore().profiles.filter((p) => p.school_id === schoolId && p.role === "teacher");
}

export function getSchool() {
  return getStore().school;
}

// ── Classes ────────────────────────────────────────────────────────────────

export function listClassesForTeacher(teacherId: string): Klass[] {
  return getStore().classes.filter((c) => c.teacher_id === teacherId);
}

export function listClassesForSchool(schoolId: string): Klass[] {
  return getStore().classes.filter((c) => c.school_id === schoolId);
}

export function findClass(id: string): Klass | undefined {
  return getStore().classes.find((c) => c.id === id);
}

export function listClassStudents(classId: string): Profile[] {
  const store = getStore();
  const ids = store.classStudents.filter((cs) => cs.class_id === classId).map((cs) => cs.student_id);
  return store.profiles.filter((p) => ids.includes(p.id));
}

/** The (single) class a student belongs to, if any. */
export function findStudentClass(studentId: string): Klass | undefined {
  const store = getStore();
  const link = store.classStudents.find((cs) => cs.student_id === studentId);
  if (!link) return undefined;
  return store.classes.find((c) => c.id === link.class_id);
}

// ── Assignments & submissions ──────────────────────────────────────────────

/** The lessons a student's class has been assigned, in curriculum order. */
export function listAssignedLessons(studentId: string): Lesson[] {
  const klass = findStudentClass(studentId);
  if (!klass) return listLessons();

  const lessonIds = getStore()
    .assignments.filter((a) => a.class_id === klass.id)
    .map((a) => a.lesson_id);

  return listLessons().filter((l) => lessonIds.includes(l.id));
}

export function listAssignmentsForClass(classId: string) {
  return getStore().assignments.filter((a) => a.class_id === classId);
}

export function findSubmission(studentId: string, lessonId: string): Submission | undefined {
  return getStore().submissions.find((s) => s.student_id === studentId && s.lesson_id === lessonId);
}

export function listSubmissionsForStudent(studentId: string): Submission[] {
  return getStore().submissions.filter((s) => s.student_id === studentId);
}

export function listSubmissionsForClass(classId: string): Submission[] {
  const studentIds = listClassStudents(classId).map((s) => s.id);
  return getStore()
    .submissions.filter((s) => studentIds.includes(s.student_id))
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
}

// ── Quizzes ────────────────────────────────────────────────────────────────

export function listQuizAttempts(studentId: string): QuizAttempt[] {
  return getStore().quizAttempts.filter((a) => a.student_id === studentId);
}

export function findLatestAttempt(studentId: string, quizId: string): QuizAttempt | undefined {
  return getStore()
    .quizAttempts.filter((a) => a.student_id === studentId && a.quiz_id === quizId)
    .sort((a, b) => b.submitted_at.localeCompare(a.submitted_at))[0];
}

/**
 * What the dashboard calls "upcoming": teacher-created class quizzes first
 * (they have real due dates), then lesson quizzes the student hasn't attempted.
 */
export function listUpcomingQuizzes(
  studentId: string,
): { quiz: Quiz; lesson: Lesson | null }[] {
  const attempted = new Set(listQuizAttempts(studentId).map((a) => a.quiz_id));
  const klass = findStudentClass(studentId);

  const store = getStore();

  // A class quiz may hang off a seeded lesson, off a teacher-authored one, or
  // off nothing at all (generated straight from an uploaded worksheet). Looking
  // it up in the seeded curriculum alone silently dropped every generated quiz
  // — they were created, revalidated, and then never shown to a single student.
  const classQuizzes = store.classQuizzes
    .filter((q) => q.class_id && q.class_id === klass?.id && !attempted.has(q.id))
    .sort((a, b) => (a.due_at ?? "").localeCompare(b.due_at ?? ""))
    .map((q) => ({
      quiz: q,
      lesson:
        (q.lesson_id
          ? LESSONS.find((l) => l.id === q.lesson_id) ??
            store.customLessons.find((l) => l.id === q.lesson_id)
          : undefined) ?? null,
    }));

  const lessonQuizzes = listAssignedLessons(studentId)
    .filter((l) => l.quiz_id && !attempted.has(l.quiz_id))
    .map((l) => ({ quiz: findQuiz(l.quiz_id!)!, lesson: l }))
    .filter((x) => Boolean(x.quiz));

  return [...classQuizzes, ...lessonQuizzes].slice(0, 4);
}

// ── Announcements ──────────────────────────────────────────────────────────

/** School-wide notices plus (optionally) one class's, newest first. */
export function listAnnouncements(
  schoolId: string,
  opts: { classId?: string | null; limit?: number } = {},
): (AnnouncementRow)[] {
  const store = getStore();
  return store.announcements
    .filter(
      (a) =>
        a.school_id === schoolId &&
        (a.class_id === null || (opts.classId !== undefined && a.class_id === opts.classId)),
    )
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, opts.limit ?? 5)
    .map((a) => {
      const author = store.profiles.find((p) => p.id === a.author_id);
      return {
        ...a,
        authorName: author ? `${author.first_name} ${author.last_name ?? ""}`.trim() : "—",
        authorRole: author?.role ?? "teacher",
        authorAvatar: author?.avatar_emoji ?? "🙂",
      };
    });
}

// ── Competitions ───────────────────────────────────────────────────────────

/** Recomputes status from the clock — stored status is only a seed convenience. */
function withLiveStatus(c: Competition): Competition {
  const now = Date.now();
  const starts = new Date(c.starts_at).getTime();
  const ends = new Date(c.ends_at).getTime();
  const status: Competition["status"] = now < starts ? "upcoming" : now > ends ? "ended" : "active";
  return { ...c, status };
}

export function listCompetitions(schoolId: string): Competition[] {
  const order = { active: 0, upcoming: 1, ended: 2 };
  return getStore()
    .competitions.filter((c) => c.school_id === schoolId)
    .map(withLiveStatus)
    .sort((a, b) => order[a.status] - order[b.status] || a.starts_at.localeCompare(b.starts_at));
}

export function findCompetition(id: string): Competition | undefined {
  const c = getStore().competitions.find((x) => x.id === id);
  return c ? withLiveStatus(c) : undefined;
}

export function listCompetitionEntries(competitionId: string): CompetitionEntry[] {
  return getStore()
    .competitionEntries.filter((e) => e.competition_id === competitionId)
    .sort(
      (a, b) =>
        b.points - a.points ||
        // Tie-break on speed: whoever got there first ranks higher.
        (a.submitted_at ?? "").localeCompare(b.submitted_at ?? ""),
    );
}

export function findCompetitionEntry(competitionId: string, studentId: string): CompetitionEntry | undefined {
  return getStore().competitionEntries.find(
    (e) => e.competition_id === competitionId && e.student_id === studentId,
  );
}

// ── Badges ─────────────────────────────────────────────────────────────────

export function listStudentBadges(studentId: string): string[] {
  return getStore()
    .studentBadges.filter((b) => b.student_id === studentId)
    .map((b) => b.badge_code);
}

// ── AI logs ────────────────────────────────────────────────────────────────

export function listAiLogs(schoolId: string, limit = 20): (AiLog & { user?: Profile })[] {
  const store = getStore();
  return store.aiLogs
    .filter((l) => l.school_id === schoolId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, limit)
    .map((l) => ({ ...l, user: store.profiles.find((p) => p.id === l.user_id) }));
}

// ── Lesson gating ──────────────────────────────────────────────────────────

/**
 * Whether a student may open a lesson right now.
 *
 * The default is *open*. Gating only applies when a teacher has deliberately
 * switched `lesson_gating_enabled` on for the class — a teacher who never finds
 * this feature never has a student blocked by it, which is the behaviour that
 * keeps a pilot from generating support calls in week one.
 */
export function isLessonUnlocked(studentId: string, lessonId: string): boolean {
  const klass = findStudentClass(studentId);
  if (!klass?.lesson_gating_enabled) return true;

  // A lesson the teacher wrote for this class is open by definition — they
  // made it and published it to these students. Requiring a second, separate
  // unlock click would just be a way to forget.
  const store = getStore();
  const authored = store.customLessons.find((l) => l.id === lessonId);
  if (authored && (authored.class_id === null || authored.class_id === klass.id)) return true;

  return store.lessonUnlocks.some((u) => u.class_id === klass.id && u.lesson_id === lessonId);
}

export function listUnlockedLessonIds(classId: string): string[] {
  return getStore()
    .lessonUnlocks.filter((u) => u.class_id === classId)
    .map((u) => u.lesson_id);
}

// ── Projects (the class gallery) ───────────────────────────────────────────

export interface ProjectRow extends Project {
  authorName: string;
  authorAvatar: string;
}

function decorateProject(project: Project, _viewerId: string): ProjectRow {
  const author = getStore().profiles.find((p) => p.id === project.student_id);
  return {
    ...project,
    authorName: author?.first_name ?? "—",
    authorAvatar: author?.avatar_emoji ?? "🙂",
  };
}

/**
 * The gallery a viewer is allowed to see: published work from their own class,
 * plus (for staff) everything in the school. Drafts are visible only to their
 * author, so a student can save an unfinished idea without exposing it.
 */
export function listGalleryProjects(viewer: { id: string; role: Role; school_id: string }): ProjectRow[] {
  const store = getStore();
  const klass = findStudentClass(viewer.id);

  return store.projects
    .filter((p) => {
      if (p.school_id !== viewer.school_id) return false;
      if (p.student_id === viewer.id) return true;
      if (!p.published) return false;
      if (viewer.role === "student") return p.class_id === klass?.id;
      return true;
    })
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
    .map((p) => decorateProject(p, viewer.id));
}

export function listProjectsByStudent(studentId: string): ProjectRow[] {
  return getStore()
    .projects.filter((p) => p.student_id === studentId)
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
    .map((p) => decorateProject(p, studentId));
}

// ── Notifications ──────────────────────────────────────────────────────────

export function listNotifications(userId: string, limit = 12): Notification[] {
  return getStore()
    .notifications.filter((n) => n.user_id === userId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, limit);
}

export function countUnreadNotifications(userId: string): number {
  return getStore().notifications.filter((n) => n.user_id === userId && !n.read).length;
}

// ── Teacher feedback ───────────────────────────────────────────────────────

export interface FeedbackRow extends Feedback {
  teacherName: string;
  lessonTitleAr: string;
  lessonTitleEn: string;
}

export function listFeedbackForStudent(studentId: string): FeedbackRow[] {
  const store = getStore();
  return store.feedback
    .filter((f) => f.student_id === studentId)
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map((f) => {
      const teacher = store.profiles.find((p) => p.id === f.teacher_id);
      const submission = store.submissions.find((s) => s.id === f.submission_id);
      const lesson = LESSONS.find((l) => l.id === submission?.lesson_id);
      return {
        ...f,
        teacherName: teacher ? `${teacher.first_name} ${teacher.last_name ?? ""}`.trim() : "—",
        lessonTitleAr: lesson?.title_ar ?? "—",
        lessonTitleEn: lesson?.title_en ?? "—",
      };
    });
}

export function findFeedbackForSubmission(submissionId: string): Feedback | undefined {
  return getStore().feedback.find((f) => f.submission_id === submissionId);
}

// ── Certificates ───────────────────────────────────────────────────────────

export function listCertificates(studentId: string): Certificate[] {
  return getStore()
    .certificates.filter((c) => c.student_id === studentId)
    .sort((a, b) => b.issued_at.localeCompare(a.issued_at));
}

export function findCertificate(id: string): Certificate | undefined {
  return getStore().certificates.find((c) => c.id === id);
}

/**
 * The lessons that make up each printable track. Kept here rather than on the
 * lesson rows so adding a lesson to a track is one edit, not ten.
 */
export const TRACKS: { code: TrackCode; lessonIds: string[]; name_ar: string; name_en: string; icon: string }[] = [
  {
    code: "web_basics",
    lessonIds: ["lsn-1", "lsn-2", "lsn-3", "lsn-4"],
    name_ar: "أساسيات الويب",
    name_en: "Web Basics",
    icon: "🌐",
  },
  {
    code: "javascript",
    lessonIds: ["lsn-5", "lsn-6", "lsn-7", "lsn-8"],
    name_ar: "برمجة JavaScript",
    name_en: "JavaScript Programming",
    icon: "⚡",
  },
  {
    code: "ai_literacy",
    lessonIds: ["lsn-9", "lsn-10"],
    name_ar: "الذكاء الاصطناعي الآمن",
    name_en: "Safe AI Literacy",
    icon: "🤖",
  },
  {
    code: "python",
    lessonIds: ["lsn-11", "lsn-12", "lsn-13", "lsn-14", "lsn-15", "lsn-16"],
    name_ar: "مسار بايثون",
    name_en: "Python Track",
    icon: "🐍",
  },
];

/**
 * A track is earned when every lesson in it that *has* an exercise has been
 * passed. Lessons without an exercise (the discussion lesson on safe AI) count
 * as complete once the track's other work is done — inventing busywork just to
 * make a certificate issuable would be the wrong trade.
 */
export function trackProgress(studentId: string, track: TrackCode): { done: number; total: number; earned: boolean } {
  const definition = TRACKS.find((t) => t.code === track);
  if (!definition) return { done: 0, total: 0, earned: false };

  const store = getStore();

  // A lesson counts if it can be completed *somehow* — by its exercise or, for
  // the discussion lessons that deliberately have none, by its quiz. Counting
  // only exercises made the two-lesson AI track render "0 / 1", which reads to
  // a student like half their track went missing. Inventing busywork so every
  // lesson has an exercise would have been the worse fix.
  const completable = definition.lessonIds
    .map((id) => LESSONS.find((l) => l.id === id))
    .filter((l): l is Lesson => Boolean(l && (l.exercise || l.quiz_id)));

  const done = completable.filter((lesson) => {
    if (lesson.exercise) {
      return store.submissions.some(
        (s) => s.student_id === studentId && s.lesson_id === lesson.id && s.status === "passed",
      );
    }
    return store.quizAttempts.some((a) => a.student_id === studentId && a.quiz_id === lesson.quiz_id);
  });

  return {
    done: done.length,
    total: completable.length,
    earned: completable.length > 0 && done.length === completable.length,
  };
}

// ── Daily goal ─────────────────────────────────────────────────────────────

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function findTodaysGoal(studentId: string): DailyGoal | undefined {
  return getStore().dailyGoals.find((g) => g.student_id === studentId && g.date === todayIso());
}

// ── Smart review (spaced repetition) ───────────────────────────────────────

/**
 * The scheduler, in one place.
 *
 * It lives here — a plain module both the server action and the deck UI import
 * — because the student is shown when a card will return *before* the write
 * round-trips. Two copies of this arithmetic would drift, and the drift would
 * be silent: the screen would promise "in four days" while the row said two.
 *
 * A card retires after three correct answers, so the intervals a student
 * actually experiences are 1 → 2 → 4 days. Wrong at any point resets to
 * tomorrow, with no penalty carried forward.
 */
export const REVIEW_RETIRE_AFTER = 3;

export function nextReviewSchedule(
  item: Pick<ReviewItem, "interval_days" | "times_correct">,
  correct: boolean,
): { retired: boolean; intervalDays: number } {
  if (!correct) return { retired: false, intervalDays: 1 };
  if (item.times_correct + 1 >= REVIEW_RETIRE_AFTER) return { retired: true, intervalDays: 0 };
  return { retired: false, intervalDays: Math.min(16, item.interval_days * 2) };
}

export interface ReviewCard {
  item: ReviewItem;
  question: QuizQuestion;
  quizTitleAr: string;
  quizTitleEn: string;
}

/**
 * The questions this student got wrong and are due again today. Cards the
 * student has already answered correctly twice drop out of the queue entirely
 * — a review deck that never shrinks is a review deck nobody opens.
 */
export function listDueReviewCards(studentId: string, limit = 10): ReviewCard[] {
  const now = new Date().toISOString();

  return getStore()
    .reviewItems.filter((r) => r.student_id === studentId && r.due_at <= now)
    .sort((a, b) => a.due_at.localeCompare(b.due_at))
    .slice(0, limit)
    .map((item) => {
      const quiz = findQuiz(item.quiz_id);
      const question = quiz?.questions.find((q) => q.id === item.question_id);
      if (!quiz || !question) return null;
      return { item, question, quizTitleAr: quiz.title_ar, quizTitleEn: quiz.title_en };
    })
    .filter((c): c is ReviewCard => c !== null);
}

export function countDueReviews(studentId: string): number {
  return listDueReviewCards(studentId, 999).length;
}

// ── Playground snippets ────────────────────────────────────────────────────

export function listSnippets(studentId: string): Snippet[] {
  return getStore()
    .snippets.filter((s) => s.student_id === studentId)
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
}

export { getLessonById };

// ── Challenges ─────────────────────────────────────────────────────────────

/**
 * The class ids whose generated challenges a viewer may see.
 *
 * A student: the one class they're in. A teacher: every class they teach, which
 * is what makes "generate a challenge, then go and look at it" actually work —
 * a teacher has no `class_students` row, so keying this off `findStudentClass`
 * alone silently hid every challenge they had just created. An admin: their
 * whole school, since they pilot the tools without teaching a class.
 */
export function visibleClassIds(viewer: { id: string; role: Role; school_id: string }): string[] {
  if (viewer.role === "student") {
    const klass = findStudentClass(viewer.id);
    return klass ? [klass.id] : [];
  }
  if (viewer.role === "teacher") {
    return listClassesForTeacher(viewer.id).map((c) => c.id);
  }
  return listClassesForSchool(viewer.school_id).map((c) => c.id);
}

/**
 * The challenge bank for one lesson: the shared library, plus anything
 * generated for a class the viewer can see. A teacher-made challenge is scoped
 * to its class and never leaks into another one's arcade.
 */
export function listChallengesForLesson(lessonId: string, classIds: string[]): Challenge[] {
  const generated = getStore().classChallenges.filter(
    (c) => c.lesson_id === lessonId && (c.class_id === null || classIds.includes(c.class_id)),
  );
  return [...challengesForLesson(lessonId), ...generated];
}

/**
 * Resolve a challenge by id **with no access check**.
 *
 * Callers must decide for themselves whether the viewer may see it — use
 * `challengeVisibleTo` unless you genuinely want the raw row.
 */
export function findChallenge(id: string): Challenge | undefined {
  return getChallenge(id) ?? getStore().classChallenges.find((c) => c.id === id);
}

/**
 * The access check for a single challenge, in one place so every entry point
 * agrees.
 *
 * Without this, a student could post another school's teacher-generated
 * challenge id to the grading action and read back its explanation — private
 * authored content belonging to a different school. The arcade page already
 * resolved access correctly by listing; the server action did not, and the two
 * must not be able to drift apart again.
 */
export function challengeVisibleTo(
  challengeId: string,
  viewer: { id: string; role: Role; school_id: string },
): Challenge | undefined {
  const challenge = findChallenge(challengeId);
  if (!challenge) return undefined;

  // Challenges inherit their lesson's lock: the arcade is not a side door
  // around a teacher's pacing.
  if (viewer.role === "student" && !isLessonUnlocked(viewer.id, challenge.lesson_id)) return undefined;

  // The shared library is open to everyone signed in.
  if (challenge.class_id === null) return challenge;

  return visibleClassIds(viewer).includes(challenge.class_id) ? challenge : undefined;
}

export function listChallengeAttempts(studentId: string): ChallengeAttempt[] {
  return getStore()
    .challengeAttempts.filter((a) => a.student_id === studentId)
    .sort((a, b) => b.attempted_at.localeCompare(a.attempted_at));
}

export function bestChallengeAttempt(studentId: string, challengeId: string): ChallengeAttempt | undefined {
  return getStore()
    .challengeAttempts.filter((a) => a.student_id === studentId && a.challenge_id === challengeId)
    .sort((a, b) => b.accuracy - a.accuracy)[0];
}

export interface ChallengeCard {
  challenge: Challenge;
  best: ChallengeAttempt | undefined;
  lessonTitleAr: string;
  lessonTitleEn: string;
}

/**
 * Every challenge available to a student, newest lessons last, with their own
 * best result attached.
 *
 * Challenges from locked lessons are filtered out: a class being paced through
 * the curriculum shouldn't be able to walk around the pacing through the arcade
 * door.
 */
export function listChallengesForStudent(viewer: {
  id: string;
  role: Role;
  school_id: string;
}): ChallengeCard[] {
  const classIds = visibleClassIds(viewer);

  return listLessons()
    .filter((lesson) => viewer.role !== "student" || isLessonUnlocked(viewer.id, lesson.id))
    .flatMap((lesson) =>
      listChallengesForLesson(lesson.id, classIds).map((challenge) => ({
        challenge,
        best: bestChallengeAttempt(viewer.id, challenge.id),
        lessonTitleAr: lesson.title_ar,
        lessonTitleEn: lesson.title_en,
      })),
    );
}

/** Total XP a student has earned from challenges. Separate from lesson points. */
export function challengeXpTotal(studentId: string): number {
  return listChallengeAttempts(studentId).reduce((sum, a) => sum + a.xp_awarded, 0);
}

// ── Teacher-authored lessons ───────────────────────────────────────────────

/**
 * Lessons a teacher generated, visible to this viewer.
 *
 * A teacher-made lesson is scoped to the class it was made for, unless the
 * teacher published it school-wide (`class_id: null`). Staff see everything
 * their school made, so a colleague's work is discoverable rather than siloed.
 */
export function listCustomLessons(viewer: { id: string; role: Role; school_id: string }): CustomLesson[] {
  return getStore()
    .customLessons.filter((lesson) => canSeeCustomLesson(lesson, viewer))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/**
 * The full library for one viewer: the seeded curriculum plus their own
 * school's authored lessons.
 *
 * Deliberately separate from `listLessons()`, which stays pure-seed. Analytics,
 * certificates and the skill map all reason about the *shared* curriculum — a
 * school-wide "lesson pass rate" that silently included one teacher's private
 * lesson would compare things that aren't comparable.
 */
export function listLessonsFor(viewer: { id: string; role: Role; school_id: string }): Lesson[] {
  return [...listLessons(), ...listCustomLessons(viewer)];
}

/**
 * Slug lookup across the seeded curriculum and authored lessons, **scoped to
 * the viewer**.
 *
 * The seeded curriculum is global and open to anyone signed in. An authored
 * lesson is not: it belongs to a school, and often to one class. Resolving it
 * by slug alone made the library the only thing standing between a student and
 * another school's lesson — and a library is not an access control, because a
 * URL is not a link somebody had to click.
 */
export function findLessonAnywhere(
  slug: string,
  viewer: { id: string; role: Role; school_id: string },
): Lesson | undefined {
  const seeded = findLesson(slug);
  if (seeded) return seeded;

  const authored = getStore().customLessons.find((l) => l.slug === slug);
  if (!authored) return undefined;

  return canSeeCustomLesson(authored, viewer) ? authored : undefined;
}

export function findLessonByIdAnywhere(
  id: string,
  viewer: { id: string; role: Role; school_id: string },
): Lesson | undefined {
  const seeded = getLessonById(id);
  if (seeded) return seeded;

  const authored = getStore().customLessons.find((l) => l.id === id);
  if (!authored) return undefined;

  return canSeeCustomLesson(authored, viewer) ? authored : undefined;
}

/** The single rule for authored-lesson visibility, shared by list and lookup. */
function canSeeCustomLesson(
  lesson: CustomLesson,
  viewer: { id: string; role: Role; school_id: string },
): boolean {
  if (lesson.school_id !== viewer.school_id) return false;
  if (viewer.role !== "student") return true;
  return lesson.class_id === null || visibleClassIds(viewer).includes(lesson.class_id);
}

// ── Gallery: reactions, comments, featured ─────────────────────────────────

export const REACTIONS: { kind: ReactionKind; emoji: string }[] = [
  { kind: "love", emoji: "❤️" },
  { kind: "clever", emoji: "🧠" },
  { kind: "beautiful", emoji: "🎨" },
  { kind: "funny", emoji: "😄" },
];

export interface ProjectExtras {
  /** Count per reaction kind, and which one this viewer picked. */
  reactions: Record<ReactionKind, number>;
  myReaction: ReactionKind | null;
  comments: { id: string; body: string; teacherName: string; created_at: string }[];
  /** The project this one was remixed from, if any. */
  remixedFromTitle: string | null;
  remixedFromAuthor: string | null;
}

export function projectExtras(projectId: string, viewerId: string): ProjectExtras {
  const store = getStore();

  const counts = { love: 0, clever: 0, beautiful: 0, funny: 0 } as Record<ReactionKind, number>;
  let mine: ReactionKind | null = null;

  for (const reaction of store.projectReactions) {
    if (reaction.project_id !== projectId) continue;
    counts[reaction.kind] += 1;
    if (reaction.student_id === viewerId) mine = reaction.kind;
  }

  const comments = store.projectComments
    .filter((c) => c.project_id === projectId)
    .sort((a, b) => a.created_at.localeCompare(b.created_at))
    .map((c) => {
      const teacher = store.profiles.find((p) => p.id === c.teacher_id);
      return {
        id: c.id,
        body: c.body,
        teacherName: teacher ? `${teacher.first_name} ${teacher.last_name ?? ""}`.trim() : "—",
        created_at: c.created_at,
      };
    });

  // Resolve the remix source inside the viewer's own school. `remixed_from`
  // arrives from a form, so an unscoped lookup here would render another
  // school's project title and a real child's first name to anyone who guessed
  // an id.
  const self = store.projects.find((p) => p.id === projectId);
  const source =
    self?.remixed_from
      ? store.projects.find((p) => p.id === self.remixed_from && p.school_id === self.school_id)
      : undefined;
  const sourceAuthor = source ? store.profiles.find((p) => p.id === source.student_id) : undefined;

  return {
    reactions: counts,
    myReaction: mine,
    comments,
    remixedFromTitle: source?.title ?? null,
    remixedFromAuthor: sourceAuthor?.first_name ?? null,
  };
}

/** The teacher's featured pick for a class, if there is one. */
export function featuredProject(classId: string | null | undefined): Project | undefined {
  return getStore().projects.find((p) => p.featured && p.published && p.class_id === classId);
}
