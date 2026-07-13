import { LESSONS } from "@/lib/seed/lessons";
import { getStore } from "./store";
import {
  listAssignedLessons,
  listClassStudents,
  listClassesForSchool,
  listStudents,
  listSubmissionsForStudent,
  listQuizAttempts,
  listStudentBadges,
  findClass,
} from "./queries";
import type { Lesson, Profile } from "@/types";

/*
 * Derived numbers. Everything a dashboard shows is computed here rather than
 * stored, so the demo can't drift out of sync with itself.
 */

export interface StudentProgress {
  student: Profile;
  assignedCount: number;
  passedCount: number;
  /** 0–100. */
  percent: number;
  points: number;
  badgeCount: number;
  avgQuizPercent: number;
  lastActive: string | null;
}

export function studentProgress(studentId: string): StudentProgress | null {
  const store = getStore();
  const student = store.profiles.find((p) => p.id === studentId);
  if (!student) return null;

  const assigned = listAssignedLessons(studentId);
  const submissions = listSubmissionsForStudent(studentId);
  const attempts = listQuizAttempts(studentId);

  const passedCount = assigned.filter((l) =>
    submissions.some((s) => s.lesson_id === l.id && s.status === "passed"),
  ).length;

  const avgQuizPercent = attempts.length
    ? Math.round(
        (attempts.reduce((sum, a) => sum + (a.max_score ? a.score / a.max_score : 0), 0) / attempts.length) * 100,
      )
    : 0;

  const lastActive =
    [...submissions.map((s) => s.updated_at), ...attempts.map((a) => a.submitted_at)].sort().pop() ?? null;

  return {
    student,
    assignedCount: assigned.length,
    passedCount,
    percent: assigned.length ? Math.round((passedCount / assigned.length) * 100) : 0,
    points: student.points,
    badgeCount: listStudentBadges(studentId).length,
    avgQuizPercent,
    lastActive,
  };
}

/** The next lesson a student should open — powers the "Continue learning" button. */
export function nextLessonFor(studentId: string): Lesson | null {
  const submissions = listSubmissionsForStudent(studentId);
  const assigned = listAssignedLessons(studentId);

  const inProgress = assigned.find((l) =>
    submissions.some((s) => s.lesson_id === l.id && s.status === "in_progress"),
  );
  if (inProgress) return inProgress;

  const notStarted = assigned.find((l) => !submissions.some((s) => s.lesson_id === l.id));
  if (notStarted) return notStarted;

  // Everything assigned is done: send them on to the next lesson in the library.
  return LESSONS.find((l) => !submissions.some((s) => s.lesson_id === l.id && s.status === "passed")) ?? null;
}

export function lessonStatusFor(studentId: string, lessonId: string): "passed" | "in_progress" | "not_started" {
  const sub = listSubmissionsForStudent(studentId).find((s) => s.lesson_id === lessonId);
  return sub?.status ?? "not_started";
}

// ── Class-level ────────────────────────────────────────────────────────────

export interface ClassStats {
  id: string;
  name: string;
  grade_level: number;
  teacherName: string;
  studentCount: number;
  avgProgress: number;
  avgQuiz: number;
  lessonsCompleted: number;
}

export function classStats(classId: string): ClassStats | null {
  const klass = findClass(classId);
  if (!klass) return null;

  const store = getStore();
  const students = listClassStudents(classId);
  const progresses = students.map((s) => studentProgress(s.id)).filter(Boolean) as StudentProgress[];
  const teacher = store.profiles.find((p) => p.id === klass.teacher_id);

  const avg = (nums: number[]) => (nums.length ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length) : 0);

  return {
    id: klass.id,
    name: klass.name,
    grade_level: klass.grade_level,
    teacherName: teacher ? `${teacher.first_name} ${teacher.last_name ?? ""}`.trim() : "—",
    studentCount: students.length,
    avgProgress: avg(progresses.map((p) => p.percent)),
    avgQuiz: avg(progresses.filter((p) => p.avgQuizPercent > 0).map((p) => p.avgQuizPercent)),
    lessonsCompleted: progresses.reduce((sum, p) => sum + p.passedCount, 0),
  };
}

export function schoolClassStats(schoolId: string): ClassStats[] {
  return listClassesForSchool(schoolId)
    .map((c) => classStats(c.id))
    .filter(Boolean) as ClassStats[];
}

// ── School-level ───────────────────────────────────────────────────────────

export interface SchoolStats {
  totalStudents: number;
  totalTeachers: number;
  activeClasses: number;
  avgProgress: number;
  avgQuiz: number;
  lessonsCompleted: number;
}

export function schoolStats(schoolId: string): SchoolStats {
  const store = getStore();
  const students = listStudents(schoolId);
  const classes = schoolClassStats(schoolId);
  const progresses = students.map((s) => studentProgress(s.id)).filter(Boolean) as StudentProgress[];

  const avg = (nums: number[]) => (nums.length ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length) : 0);

  return {
    totalStudents: students.length,
    totalTeachers: store.profiles.filter((p) => p.school_id === schoolId && p.role === "teacher").length,
    // "Active" = has at least one student. An empty class isn't running yet.
    activeClasses: classes.filter((c) => c.studentCount > 0).length,
    avgProgress: avg(progresses.map((p) => p.percent)),
    avgQuiz: avg(progresses.filter((p) => p.avgQuizPercent > 0).map((p) => p.avgQuizPercent)),
    lessonsCompleted: progresses.reduce((sum, p) => sum + p.passedCount, 0),
  };
}

// ── Leaderboard ────────────────────────────────────────────────────────────

export interface LeaderboardRow {
  rank: number;
  student: Profile;
  points: number;
  badgeCount: number;
  className: string;
}

export function leaderboard(
  schoolId: string,
  scope: { classId?: string; gradeLevel?: number } = {},
): LeaderboardRow[] {
  const store = getStore();
  let students = listStudents(schoolId);

  if (scope.classId) {
    const ids = listClassStudents(scope.classId).map((s) => s.id);
    students = students.filter((s) => ids.includes(s.id));
  }
  if (scope.gradeLevel) {
    students = students.filter((s) => s.grade_level === scope.gradeLevel);
  }

  return students
    .slice()
    .sort((a, b) => b.points - a.points || a.first_name.localeCompare(b.first_name))
    .map((student, i) => {
      const link = store.classStudents.find((cs) => cs.student_id === student.id);
      const klass = link ? store.classes.find((c) => c.id === link.class_id) : undefined;
      return {
        rank: i + 1,
        student,
        points: student.points,
        badgeCount: listStudentBadges(student.id).length,
        className: klass?.name ?? "—",
      };
    });
}

export function topStudents(schoolId: string, limit = 5): LeaderboardRow[] {
  return leaderboard(schoolId).slice(0, limit);
}

// ── Common mistakes ────────────────────────────────────────────────────────

export interface CommonMistake {
  checkId: string;
  lessonId: string;
  lessonTitleAr: string;
  lessonTitleEn: string;
  labelAr: string;
  labelEn: string;
  hintAr: string;
  hintEn: string;
  studentCount: number;
}

/**
 * Which individual exercise checks are failing, and for how many students. This
 * is the single most useful thing we can hand a teacher before their next class:
 * not "the class is at 60%", but "eleven of them forgot the closing tag".
 */
export function commonMistakes(classId: string, limit = 5): CommonMistake[] {
  const store = getStore();
  const studentIds = listClassStudents(classId).map((s) => s.id);
  const counts = new Map<string, { lessonId: string; students: Set<string> }>();

  for (const sub of store.submissions) {
    if (!studentIds.includes(sub.student_id)) continue;
    for (const checkId of sub.failed_check_ids) {
      const entry = counts.get(checkId) ?? { lessonId: sub.lesson_id, students: new Set<string>() };
      entry.students.add(sub.student_id);
      counts.set(checkId, entry);
    }
  }

  const mistakes: CommonMistake[] = [];
  for (const [checkId, { lessonId, students }] of counts) {
    const lesson = LESSONS.find((l) => l.id === lessonId);
    const check = lesson?.exercise?.checks.find((c) => c.id === checkId);
    if (!lesson || !check) continue;
    mistakes.push({
      checkId,
      lessonId,
      lessonTitleAr: lesson.title_ar,
      lessonTitleEn: lesson.title_en,
      labelAr: check.label_ar,
      labelEn: check.label_en,
      hintAr: check.hint_ar,
      hintEn: check.hint_en,
      studentCount: students.size,
    });
  }

  return mistakes.sort((a, b) => b.studentCount - a.studentCount).slice(0, limit);
}

// ── Lesson-level reporting ─────────────────────────────────────────────────

export interface LessonStats {
  lesson: Lesson;
  attempted: number;
  passed: number;
  passRate: number;
  avgAttempts: number;
}

export function lessonStats(schoolId: string): LessonStats[] {
  const store = getStore();
  const studentIds = listStudents(schoolId).map((s) => s.id);

  return LESSONS.map((lesson) => {
    const subs = store.submissions.filter(
      (s) => s.lesson_id === lesson.id && studentIds.includes(s.student_id),
    );
    const passed = subs.filter((s) => s.status === "passed").length;
    return {
      lesson,
      attempted: subs.length,
      passed,
      passRate: subs.length ? Math.round((passed / subs.length) * 100) : 0,
      avgAttempts: subs.length
        ? Math.round((subs.reduce((sum, s) => sum + s.attempts, 0) / subs.length) * 10) / 10
        : 0,
    };
  }).sort((a, b) => a.lesson.position - b.lesson.position);
}
