import { LESSONS, QUIZZES, getLessonById } from "@/lib/seed/lessons";
import { BADGES } from "@/lib/seed/badges";
import { getStore } from "./store";
import type {
  AiLog,
  Announcement,
  Competition,
  CompetitionEntry,
  Klass,
  Lesson,
  Profile,
  Quiz,
  QuizAttempt,
  Role,
  Submission,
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
export function listUpcomingQuizzes(studentId: string): { quiz: Quiz; lesson: Lesson }[] {
  const attempted = new Set(listQuizAttempts(studentId).map((a) => a.quiz_id));
  const klass = findStudentClass(studentId);

  const classQuizzes = getStore()
    .classQuizzes.filter((q) => q.class_id && q.class_id === klass?.id && !attempted.has(q.id))
    .sort((a, b) => (a.due_at ?? "").localeCompare(b.due_at ?? ""))
    .map((q) => ({ quiz: q, lesson: LESSONS.find((l) => l.id === q.lesson_id)! }))
    .filter((x) => Boolean(x.lesson));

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

export { getLessonById };
