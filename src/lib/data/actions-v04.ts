"use server";

import { revalidatePath } from "next/cache";
import { getStore, nextId } from "./store";
import { logAi } from "./ai-log";
import { requireRole, requireSession } from "@/lib/auth/session";
import {
  challengeVisibleTo,
  findProfile,
  findStudentClass,
  getLessonById,
  listClassStudents,
  listSubmissionsForStudent,
} from "./queries";
import { classStats, commonMistakes } from "./analytics";
import { classSkillMastery, skillMastery, skillName, skillsForLesson } from "./skills";
import { gradeChallenge, challengeXp, type ChallengeSubmission } from "@/lib/exercise/challenge";
import {
  classInsights,
  diagnoseStudent,
  draftParentMessage,
  generateChallenge,
  generateExercise,
} from "@/lib/ai/teacher";
import { LESSONS } from "@/lib/seed/lessons";
import type { ChallengeKind, Lang } from "@/types";

/**
 * v0.4: the challenge arcade and the teacher copilot.
 *
 * Two boundaries this file holds, both of which the client could otherwise walk
 * straight through:
 *
 *  1. **The answer never leaves the server.** Challenge payloads are sent to the
 *     player with their solutions intact today only because the player needs to
 *     render them — but grading happens here, against the stored challenge, so
 *     a forged submission is graded on its merits like any other.
 *  2. **Teacher tools are tenant-scoped, not just role-scoped.** Being a teacher
 *     somewhere is not permission to read a class, diagnose a student, or draft
 *     a parent letter anywhere.
 */

// ── Challenges ─────────────────────────────────────────────────────────────

export interface ChallengeResultView {
  correct: boolean;
  accuracy: number;
  /** Real slots asked for — the result screen's denominator. See ChallengeResult. */
  slots: number;
  detail: Record<string, boolean>;
  xpAwarded: number;
  /** Revealed only after an attempt — never sent with the challenge itself. */
  explanation: string | null;
}

/**
 * Grades one challenge attempt.
 *
 * XP settles rather than gating: a student may replay a challenge as often as
 * they like — repetition is the point of the arcade — and each attempt pays
 * only the improvement over what this challenge has already given them, so
 * replaying a near-miss earns nothing while finally getting it right pays the
 * difference. Every attempt, replays included, still counts as evidence toward
 * skill mastery: a second correct answer a week later is exactly the signal
 * mastery should be reading.
 */
export async function submitChallenge(
  challengeId: string,
  submission: ChallengeSubmission,
  seconds: number,
  lang: Lang = "ar",
): Promise<ChallengeResultView | null> {
  const session = await requireSession();
  const store = getStore();

  // Resolve through the shared access check rather than the raw lookup. The
  // arcade page already refused another school's generated challenge by never
  // listing it; without this the action happily graded one posted directly,
  // and handed back its explanation.
  const challenge = challengeVisibleTo(challengeId, session);
  if (!challenge) return null;

  const result = gradeChallenge(challenge, submission);

  // Settle against what this challenge has already paid out, so replaying a
  // near-miss earns nothing while finally getting it right still pays the
  // difference.
  const alreadyEarned = store.challengeAttempts
    .filter((a) => a.student_id === session.id && a.challenge_id === challengeId)
    .reduce((sum, a) => sum + a.xp_awarded, 0);

  const xp = challengeXp(challenge, result, alreadyEarned);

  store.challengeAttempts.push({
    id: nextId("cha"),
    challenge_id: challengeId,
    student_id: session.id,
    correct: result.correct,
    accuracy: result.accuracy,
    seconds: Math.max(0, Math.min(3600, Math.round(seconds))),
    xp_awarded: xp,
    attempted_at: new Date().toISOString(),
  });

  if (xp > 0) {
    const profile = store.profiles.find((p) => p.id === session.id);
    if (profile) profile.points += xp;
  }

  // Practice counts as showing up.
  touchStreak(session.id);

  revalidatePath("/challenges");
  revalidatePath("/student");

  // The explanation is the whole payoff of predict-output, and it is released
  // only now — sending it alongside the question would put the answer in the
  // page source.
  const explanation =
    challenge.payload.kind === "predict_output"
      ? lang === "ar"
        ? challenge.payload.data.explanation_ar
        : challenge.payload.data.explanation_en
      : challenge.payload.kind === "bug_hunt"
        ? lang === "ar"
          ? challenge.payload.data.why_ar
          : challenge.payload.data.why_en
        : null;

  return { ...result, xpAwarded: xp, explanation };
}

function touchStreak(studentId: string): void {
  const profile = getStore().profiles.find((p) => p.id === studentId);
  if (!profile) return;

  const today = new Date().toISOString().slice(0, 10);
  if (profile.last_active_date?.slice(0, 10) === today) return;

  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  profile.streak_days = profile.last_active_date?.slice(0, 10) === yesterday ? profile.streak_days + 1 : 1;
  profile.last_active_date = new Date().toISOString();
}

// ── Teacher copilot: tenant scoping ────────────────────────────────────────

/**
 * Scoping for the copilot, and it is stricter than "same school".
 *
 * The class and student ids all arrive from the client. `/copilot` narrows its
 * dropdowns to the teacher's own classes, but a dropdown is a suggestion, not a
 * boundary — and what these tools return is not a page of aggregates. A
 * diagnosis is a paragraph about one named child's attempt counts, failing
 * checks and quiz scores. A teacher who does not teach that child has no reason
 * to be handed it, and a school would be right to expect us to enforce that.
 *
 * A teacher is scoped to the classes they teach. An admin is scoped to the
 * school, because an admin teaches nothing and is the person piloting these
 * tools across it.
 */
type Actor = { id: string; role: string; school_id: string };

function scopedClass(classId: string, actor: Actor) {
  const klass = getStore().classes.find((c) => c.id === classId && c.school_id === actor.school_id);
  if (!klass) return null;
  if (actor.role === "admin") return klass;
  return klass.teacher_id === actor.id ? klass : null;
}

function scopedStudent(studentId: string, actor: Actor) {
  const profile = findProfile(studentId);
  if (!profile || profile.role !== "student" || profile.school_id !== actor.school_id) return null;
  if (actor.role === "admin") return profile;

  // A teacher reaches a student only through a class they teach.
  const klass = findStudentClass(studentId);
  return klass && klass.teacher_id === actor.id ? profile : null;
}

// ── Teacher copilot: exercise generator ────────────────────────────────────

export interface GeneratedExerciseView {
  titleAr: string;
  titleEn: string;
  instructionsAr: string;
  instructionsEn: string;
  language: string;
  starterCode: string;
  points: number;
  checks: { labelAr: string; labelEn: string; hintAr: string; hintEn: string }[];
  hintsAr: string[];
  hintsEn: string[];
  /** Checks the model produced that we threw away, and why. */
  rejected: string[];
  /** Shown to the teacher only, clearly labelled. Never reaches a student. */
  sampleSolution: string;
}

/**
 * "بدي تمرين على الحلقات لصف ثامن" → a complete, verified, auto-graded exercise.
 *
 * The result is deliberately returned as a *preview* rather than saved: the
 * teacher reads it, sees which of the model's checks we rejected and why, and
 * decides. Auto-publishing generated content into a classroom would be the one
 * shortcut that makes this feature untrustworthy.
 */
export async function generateExerciseDraft(
  brief: string,
  gradeLevel: number,
  lang: Lang,
): Promise<GeneratedExerciseView | null> {
  const session = await requireRole("teacher", "admin");

  const generated = await generateExercise(brief.slice(0, 600), gradeLevel, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: null,
    feature: "exercise_generator",
    prompt: brief.slice(0, 300),
    response: generated ? `${generated.exercise.title_ar} — ${generated.exercise.checks.length} checks` : "—",
  });

  if (!generated) return null;

  return {
    titleAr: generated.exercise.title_ar,
    titleEn: generated.exercise.title_en,
    instructionsAr: generated.exercise.instructions_ar,
    instructionsEn: generated.exercise.instructions_en,
    language: generated.exercise.language,
    starterCode: generated.exercise.starter_code,
    points: generated.exercise.points,
    checks: generated.exercise.checks.map((c) => ({
      labelAr: c.label_ar,
      labelEn: c.label_en,
      hintAr: c.hint_ar,
      hintEn: c.hint_en,
    })),
    hintsAr: generated.exercise.hints_ar,
    hintsEn: generated.exercise.hints_en,
    rejected: generated.rejected,
    sampleSolution: generated.sampleSolution,
  };
}

// ── Teacher copilot: challenge generator ───────────────────────────────────

/**
 * Generates a challenge and publishes it to one class. Unlike the exercise
 * generator this saves directly, because a challenge is low-stakes practice
 * rather than graded work — and because every kind is validated structurally
 * before it gets here (see ai/teacher.ts).
 */
export async function generateChallengeForClass(
  lessonId: string,
  kind: ChallengeKind,
  classId: string,
  lang: Lang,
): Promise<{ ok: boolean; title?: string }> {
  const session = await requireRole("teacher", "admin");

  const klass = scopedClass(classId, session);
  const lesson = getLessonById(lessonId);
  if (!klass || !lesson) return { ok: false };

  const generated = await generateChallenge(lesson, kind, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId,
    feature: "challenge_generator",
    prompt: `${kind} — ${lesson.title_ar}`,
    response: generated ? generated.title_ar : "—",
  });

  if (!generated) return { ok: false };

  getStore().classChallenges.push({
    ...generated,
    id: nextId("chl"),
    // The generator doesn't pick skills; the lesson already knows them, and a
    // model guessing at our taxonomy would quietly corrupt the mastery map.
    skills: skillsForLesson(lessonId),
    created_by: session.id,
    class_id: classId,
  });

  revalidatePath("/challenges");
  revalidatePath("/teacher");
  return { ok: true, title: generated.title_ar };
}

// ── Teacher copilot: class insights ────────────────────────────────────────

/**
 * Builds the context from real data, then asks what to do about it.
 *
 * Note what gets sent: aggregates and first names. There is no surname, email,
 * or free-text student writing in this payload, because there is none in the
 * database to send.
 */
export async function requestClassInsights(classId: string, lang: Lang): Promise<string | null> {
  const session = await requireRole("teacher", "admin");

  const klass = scopedClass(classId, session);
  if (!klass) return null;

  const stats = classStats(classId);
  const students = listClassStudents(classId);
  const mistakes = commonMistakes(classId, 6);
  const mastery = classSkillMastery(students.map((s) => s.id)).filter((m) => !m.unproven);

  // "Struggling" here means low completion, which is a signal to look — not a
  // verdict. The prompt is told to treat it that way.
  const struggling = students
    .map((student) => {
      const subs = listSubmissionsForStudent(student.id);
      const passed = subs.filter((s) => s.status === "passed").length;
      return { name: student.first_name, passed, started: subs.length };
    })
    .filter((s) => s.started > 0 && s.passed / Math.max(1, s.started) < 0.5)
    .slice(0, 6);

  const context = [
    `${lang === "ar" ? "الشعبة" : "Class"}: ${klass.name} (${lang === "ar" ? "الصف" : "grade"} ${klass.grade_level})`,
    `${lang === "ar" ? "عدد الطلاب" : "Students"}: ${students.length}`,
    stats
      ? `${lang === "ar" ? "نسبة الإكمال" : "Completion"}: ${stats.avgProgress}% · ${
          lang === "ar" ? "متوسط الاختبارات" : "Quiz average"
        }: ${stats.avgQuiz}%`
      : "",
    "",
    `${lang === "ar" ? "الفحوصات التي رسب فيها الطلاب" : "Checks students failed"}:`,
    ...mistakes.map(
      (m) => `- ${lang === "ar" ? m.labelAr : m.labelEn}: ${m.studentCount} ${lang === "ar" ? "طالباً" : "students"}`,
    ),
    "",
    `${lang === "ar" ? "إتقان المهارات" : "Skill mastery"}:`,
    ...mastery.map((m) => `- ${skillName(m.skill, lang)}: ${m.mastery}%`),
    "",
    struggling.length
      ? `${lang === "ar" ? "طلاب أنجزوا أقل من نصف ما بدأوه" : "Students who finished under half of what they started"}:\n${struggling
          .map((s) => `- ${s.name}: ${s.passed}/${s.started}`)
          .join("\n")}`
      : lang === "ar"
        ? "لا يوجد طالب متأخّر بوضوح."
        : "No student is clearly behind.",
  ]
    .filter(Boolean)
    .join("\n");

  const text = await classInsights(context, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId,
    feature: "class_insights",
    prompt: `${lang === "ar" ? "تحليل الشعبة" : "Class insights"}: ${klass.name}`,
    response: (text ?? "—").slice(0, 400),
  });

  return text;
}

// ── Teacher copilot: student diagnosis ─────────────────────────────────────

export async function requestStudentDiagnosis(studentId: string, lang: Lang): Promise<string | null> {
  const session = await requireRole("teacher", "admin");

  const student = scopedStudent(studentId, session);
  if (!student) return null;

  const submissions = listSubmissionsForStudent(studentId);
  const store = getStore();

  const lines = submissions.map((s) => {
    const lesson = LESSONS.find((l) => l.id === s.lesson_id);
    const title = lang === "ar" ? lesson?.title_ar : lesson?.title_en;
    const failed = s.failed_check_ids.length;
    return `- ${title ?? s.lesson_id}: ${s.status}, ${s.attempts} ${
      lang === "ar" ? "محاولة" : "attempts"
    }${failed ? `, ${failed} ${lang === "ar" ? "فحصاً راسباً" : "checks failing"}` : ""}`;
  });

  const attempts = store.quizAttempts.filter((a) => a.student_id === studentId);
  const mastery = skillMastery(studentId).filter((m) => !m.unproven);

  const context = [
    `${lang === "ar" ? "الطالب" : "Student"}: ${student.first_name} (${lang === "ar" ? "الصف" : "grade"} ${student.grade_level})`,
    "",
    `${lang === "ar" ? "التمارين" : "Exercises"}:`,
    ...(lines.length ? lines : [lang === "ar" ? "- لم يبدأ أي تمرين بعد." : "- Hasn't started any exercise."]),
    "",
    `${lang === "ar" ? "الاختبارات" : "Quizzes"}: ${
      attempts.length
        ? attempts.map((a) => `${a.score}/${a.max_score}`).join(", ")
        : lang === "ar"
          ? "لا توجد محاولات"
          : "none"
    }`,
    "",
    `${lang === "ar" ? "إتقان المهارات" : "Skill mastery"}:`,
    ...(mastery.length
      ? mastery.map((m) => `- ${skillName(m.skill, lang)}: ${m.mastery}%`)
      : [lang === "ar" ? "- لا توجد أدلة كافية بعد." : "- Not enough evidence yet."]),
  ].join("\n");

  const text = await diagnoseStudent(context, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: findStudentClass(studentId)?.id ?? null,
    feature: "student_diagnosis",
    prompt: `${lang === "ar" ? "تشخيص" : "Diagnose"}: ${student.first_name}`,
    response: (text ?? "—").slice(0, 400),
  });

  return text;
}

// ── Teacher copilot: parent message ────────────────────────────────────────

export async function requestParentMessage(studentId: string, lang: Lang): Promise<string | null> {
  const session = await requireRole("teacher", "admin");

  const student = scopedStudent(studentId, session);
  if (!student) return null;

  const submissions = listSubmissionsForStudent(studentId);
  const passed = submissions.filter((s) => s.status === "passed");

  // Describe what they *learned*, using each lesson's own description — which
  // is already authored for a non-programmer — rather than lesson titles a
  // parent can't decode.
  const learned = passed
    .map((s) => LESSONS.find((l) => l.id === s.lesson_id))
    .filter(Boolean)
    .slice(-4)
    .map((l) => `- ${lang === "ar" ? l!.description_ar : l!.description_en}`);

  const weak = skillMastery(studentId)
    .filter((m) => !m.unproven && m.mastery < 60)
    .slice(0, 2)
    .map((m) => skillName(m.skill, lang));

  const context = [
    `${lang === "ar" ? "اسم الطالب" : "Student's first name"}: ${student.first_name}`,
    `${lang === "ar" ? "الصف" : "Grade"}: ${student.grade_level}`,
    `${lang === "ar" ? "أنهى" : "Completed"}: ${passed.length}/${submissions.length} ${
      lang === "ar" ? "من التمارين التي بدأها" : "of the exercises started"
    }`,
    `${lang === "ar" ? "سلسلة الأيام" : "Streak"}: ${student.streak_days}`,
    "",
    learned.length
      ? `${lang === "ar" ? "ما تعلّمه مؤخراً" : "Recently learned"}:\n${learned.join("\n")}`
      : lang === "ar"
        ? "لم يُكمل تمريناً بعد."
        : "Hasn't completed an exercise yet.",
    "",
    weak.length
      ? `${lang === "ar" ? "ما يحتاج تمريناً أكثر" : "Needs more practice"}: ${weak.join("، ")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n");

  const text = await draftParentMessage(context, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: findStudentClass(studentId)?.id ?? null,
    feature: "parent_message",
    prompt: `${lang === "ar" ? "رسالة لولي أمر" : "Parent message"}: ${student.first_name}`,
    response: (text ?? "—").slice(0, 400),
  });

  return text;
}
