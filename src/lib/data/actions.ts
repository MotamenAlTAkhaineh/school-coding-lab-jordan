"use server";

import { revalidatePath } from "next/cache";
import { getStore, nextId } from "./store";
import { requireRole, requireSession } from "@/lib/auth/session";
import { findCompetition, findLesson, findStudentClass, getLessonById } from "./queries";
import { evaluateExercise } from "@/lib/exercise/checker";
import { LESSON_BADGE_MAP } from "@/lib/seed/badges";
import { getHint, explainCode, generateQuiz, simplifyLesson, type GeneratedQuestion } from "@/lib/ai/provider";
import { chatReply } from "@/lib/ai/chatbot";
import { logAi } from "./ai-log";
import { QUIZZES } from "@/lib/seed/lessons";
import type { ChatTurn, Lang, Profile } from "@/types";

/**
 * Streak bookkeeping: called from every graded action. One qualifying activity
 * per day keeps the flame; a missed day resets to 1, not 0 — today's work
 * always counts. (Research note: streaks are the most anxiety-prone mechanic
 * for this age group, so we keep it gentle and never show "you lost X days".)
 */
function touchStreak(profile: Profile | undefined): void {
  if (!profile) return;

  const today = new Date().toISOString().slice(0, 10);
  const last = profile.last_active_date?.slice(0, 10);
  if (last === today) return;

  const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
  profile.streak_days = last === yesterday ? profile.streak_days + 1 : 1;
  profile.last_active_date = new Date().toISOString();
}

/*
 * Write model. Server actions only — a student can never post a score directly,
 * because grading happens here, against the lesson's own checks, not against
 * whatever the client claims.
 */

// ── Exercises ──────────────────────────────────────────────────────────────

export interface CheckAnswerResult {
  allPassed: boolean;
  passedCount: number;
  totalCount: number;
  failedCheckIds: string[];
  pointsAwarded: number;
  newBadge: string | null;
}

/**
 * Grades a submission. The client also runs the same checks for instant visual
 * feedback, but this is the authoritative pass — the client's opinion of its own
 * score is never trusted.
 */
export async function checkAnswer(lessonSlug: string, code: string): Promise<CheckAnswerResult> {
  const session = await requireSession();
  const store = getStore();

  const lesson = findLesson(lessonSlug);
  if (!lesson?.exercise) {
    return { allPassed: false, passedCount: 0, totalCount: 0, failedCheckIds: [], pointsAwarded: 0, newBadge: null };
  }

  const result = evaluateExercise(code, lesson.exercise.checks);
  const failedCheckIds = result.results.filter((r) => !r.passed).map((r) => r.check.id);

  const existing = store.submissions.find(
    (s) => s.student_id === session.id && s.lesson_id === lesson.id,
  );
  const alreadyPassed = existing?.status === "passed";

  // Points are awarded once. Re-running a solved exercise is encouraged, but it
  // isn't a way to farm the leaderboard.
  const pointsAwarded = result.allPassed && !alreadyPassed ? lesson.exercise.points : 0;

  if (existing) {
    existing.code = code;
    existing.status = result.allPassed ? "passed" : "in_progress";
    existing.failed_check_ids = failedCheckIds;
    existing.attempts += 1;
    existing.score = Math.max(existing.score, result.allPassed ? lesson.exercise.points : 0);
    existing.updated_at = new Date().toISOString();
  } else {
    store.submissions.push({
      id: nextId("sub"),
      student_id: session.id,
      lesson_id: lesson.id,
      exercise_id: lesson.exercise.id,
      code,
      status: result.allPassed ? "passed" : "in_progress",
      failed_check_ids: failedCheckIds,
      score: result.allPassed ? lesson.exercise.points : 0,
      attempts: 1,
      updated_at: new Date().toISOString(),
    });
  }

  let newBadge: string | null = null;

  // Any real attempt — pass or fail — keeps the streak alive. Effort counts.
  touchStreak(store.profiles.find((p) => p.id === session.id));

  // A pass counts toward today's self-set goal. Only a first pass: re-running a
  // solved exercise shouldn't tick the box a second time.
  if (result.allPassed && !alreadyPassed) {
    const goal = store.dailyGoals.find(
      (g) => g.student_id === session.id && g.date === new Date().toISOString().slice(0, 10),
    );
    if (goal) goal.completed_exercises += 1;
  }

  if (pointsAwarded > 0) {
    const profile = store.profiles.find((p) => p.id === session.id);
    if (profile) profile.points += pointsAwarded;

    const badgeCode = LESSON_BADGE_MAP[lesson.id];
    const hasBadge = store.studentBadges.some(
      (b) => b.student_id === session.id && b.badge_code === badgeCode,
    );
    if (badgeCode && !hasBadge) {
      store.studentBadges.push({
        student_id: session.id,
        badge_code: badgeCode as never,
        earned_at: new Date().toISOString(),
      });
      newBadge = badgeCode;
    }
  }

  revalidatePath("/student");
  revalidatePath("/leaderboard");

  return {
    allPassed: result.allPassed,
    passedCount: result.passedCount,
    totalCount: result.totalCount,
    failedCheckIds,
    pointsAwarded,
    newBadge,
  };
}

// ── Quizzes ────────────────────────────────────────────────────────────────

export interface QuizResult {
  score: number;
  maxScore: number;
  correctIds: string[];
  pointsAwarded: number;
}

/** Grades a quiz attempt server-side and stores it. */
export async function submitQuiz(quizId: string, answers: Record<string, number>): Promise<QuizResult> {
  const session = await requireSession();
  const store = getStore();

  // Lesson quizzes live in the curriculum, teacher-approved ones in the store.
  const quiz = QUIZZES.find((q) => q.id === quizId) ?? store.classQuizzes.find((q) => q.id === quizId);
  if (!quiz) return { score: 0, maxScore: 0, correctIds: [], pointsAwarded: 0 };

  const correctIds: string[] = [];
  let score = 0;

  for (const q of quiz.questions) {
    if (answers[q.id] === q.correct_index) {
      score += q.points;
      correctIds.push(q.id);
    }
  }

  const maxScore = quiz.questions.reduce((sum, q) => sum + q.points, 0);
  const isFirstAttempt = !store.quizAttempts.some(
    (a) => a.student_id === session.id && a.quiz_id === quizId,
  );

  store.quizAttempts.push({
    id: nextId("att"),
    quiz_id: quizId,
    student_id: session.id,
    answers,
    score,
    max_score: maxScore,
    submitted_at: new Date().toISOString(),
  });

  // Every question they got wrong joins the spaced-repetition queue, due
  // tomorrow. This is the whole mechanism behind "المراجعة الذكية": a quiz
  // result that is only ever a number is a result nobody learns from, so a
  // wrong answer becomes a card that comes back rather than a mark that
  // doesn't.
  for (const question of quiz.questions) {
    if (correctIds.includes(question.id)) continue;

    const already = store.reviewItems.find(
      (r) => r.student_id === session.id && r.question_id === question.id,
    );
    if (already) {
      // Wrong again on a card already in the deck: reset it to tomorrow.
      already.times_wrong += 1;
      already.interval_days = 1;
      already.due_at = new Date(Date.now() + 86_400_000).toISOString();
      continue;
    }

    store.reviewItems.push({
      id: nextId("rev"),
      student_id: session.id,
      quiz_id: quiz.id,
      question_id: question.id,
      interval_days: 1,
      due_at: new Date(Date.now() + 86_400_000).toISOString(),
      times_correct: 0,
      times_wrong: 1,
    });
  }

  // Quiz points count toward the leaderboard on the first attempt only — retakes
  // are for learning, not for points.
  const pointsAwarded = isFirstAttempt ? score : 0;
  if (pointsAwarded > 0) {
    const profile = store.profiles.find((p) => p.id === session.id);
    if (profile) profile.points += pointsAwarded;
  }

  touchStreak(store.profiles.find((p) => p.id === session.id));

  revalidatePath("/student");
  revalidatePath("/leaderboard");

  return { score, maxScore, correctIds, pointsAwarded };
}

// ── Competitions ───────────────────────────────────────────────────────────

export async function joinCompetition(competitionId: string): Promise<void> {
  const session = await requireSession();
  const store = getStore();

  const already = store.competitionEntries.some(
    (e) => e.competition_id === competitionId && e.student_id === session.id,
  );
  if (already) return;

  store.competitionEntries.push({
    id: nextId("ent"),
    competition_id: competitionId,
    student_id: session.id,
    code: "",
    points: 0,
    passed: false,
    submitted_at: null,
    joined_at: new Date().toISOString(),
  });

  revalidatePath(`/competitions/${competitionId}`);
}

export interface CompetitionSubmitResult {
  passed: boolean;
  points: number;
  failedCheckIds: string[];
  message: "ok" | "not_active" | "failed_checks";
}

/**
 * Scores a competition entry.
 *
 * Correctness gates everything: a solution that fails a check scores zero, no
 * matter how fast it arrived. Among correct solutions, earlier is better — the
 * penalty is small and capped so a student who submits on the last day of a
 * week-long contest still keeps most of the points.
 */
export async function submitCompetitionEntry(
  competitionId: string,
  code: string,
): Promise<CompetitionSubmitResult> {
  const session = await requireSession();
  const store = getStore();

  const competition = findCompetition(competitionId);
  if (!competition || competition.status !== "active") {
    return { passed: false, points: 0, failedCheckIds: [], message: "not_active" };
  }

  const result = evaluateExercise(code, competition.checks);
  const failedCheckIds = result.results.filter((r) => !r.passed).map((r) => r.check.id);

  if (!result.allPassed) {
    return { passed: false, points: 0, failedCheckIds, message: "failed_checks" };
  }

  const startedAt = new Date(competition.starts_at).getTime();
  const endsAt = new Date(competition.ends_at).getTime();
  const elapsed = Math.max(0, Date.now() - startedAt);
  const window = Math.max(1, endsAt - startedAt);

  // Up to 40% of the base can be lost to lateness — enough to reward speed,
  // never enough to make a correct late answer worthless.
  const timePenalty = Math.round(competition.base_points * 0.4 * Math.min(1, elapsed / window));
  const points = Math.max(competition.base_points - timePenalty, Math.round(competition.base_points * 0.6));

  const entry = store.competitionEntries.find(
    (e) => e.competition_id === competitionId && e.student_id === session.id,
  );

  if (entry) {
    // Keep their best result — resubmitting can only help them.
    if (points > entry.points) {
      entry.points = points;
      entry.submitted_at = new Date().toISOString();
    }
    entry.code = code;
    entry.passed = true;
  } else {
    store.competitionEntries.push({
      id: nextId("ent"),
      competition_id: competitionId,
      student_id: session.id,
      code,
      points,
      passed: true,
      submitted_at: new Date().toISOString(),
      joined_at: new Date().toISOString(),
    });
  }

  const profile = store.profiles.find((p) => p.id === session.id);
  if (profile) profile.points += points;

  revalidatePath(`/competitions/${competitionId}`);
  revalidatePath("/leaderboard");

  return { passed: true, points, failedCheckIds: [], message: "ok" };
}

export async function createCompetition(formData: FormData): Promise<void> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const days = Number(formData.get("days") ?? 7);
  const now = Date.now();

  store.competitions.push({
    id: nextId("cmp"),
    school_id: session.school_id,
    created_by: session.id,
    title_ar: String(formData.get("title_ar") ?? "مسابقة جديدة"),
    title_en: String(formData.get("title_en") ?? "New competition"),
    description_ar: String(formData.get("description_ar") ?? ""),
    description_en: String(formData.get("description_en") ?? ""),
    language: "html",
    starter_code: "<h1>...</h1>\n<p>...</p>\n",
    checks: [
      {
        id: nextId("cc"),
        kind: "regex",
        pattern: "<h1>\\s*[^\\s.<][\\s\\S]*?</h1>",
        label_ar: "عنوان <h1> غير فارغ",
        label_en: "A non-empty <h1>",
        hint_ar: "أضف عنواناً بين <h1> و </h1>.",
        hint_en: "Add a heading between <h1> and </h1>.",
      },
      {
        id: nextId("cc"),
        kind: "regex",
        pattern: "<p>\\s*[^\\s.<][\\s\\S]*?</p>",
        label_ar: "فقرة <p> غير فارغة",
        label_en: "A non-empty <p>",
        hint_ar: "أضف فقرة بين <p> و </p>.",
        hint_en: "Add a paragraph between <p> and </p>.",
      },
    ],
    starts_at: new Date(now).toISOString(),
    ends_at: new Date(now + days * 24 * 60 * 60 * 1000).toISOString(),
    base_points: Number(formData.get("base_points") ?? 100),
    status: "active",
  });

  revalidatePath("/competitions");
}

// ── Teacher: classes & students ────────────────────────────────────────────

export async function createClass(formData: FormData): Promise<void> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  store.classes.push({
    id: nextId("cls"),
    school_id: session.school_id,
    teacher_id: session.id,
    name: String(formData.get("name") ?? "شعبة جديدة"),
    grade_level: Number(formData.get("grade_level") ?? 6),
    ai_hints_enabled: true,
    // Off by default: the whole library stays open until a teacher deliberately
    // chooses to pace the class lesson by lesson.
    lesson_gating_enabled: false,
    created_at: new Date().toISOString(),
  });

  revalidatePath("/teacher");
}

/**
 * Adds a student by first name and school ID — and nothing else. The form has no
 * field for a surname, a birthdate, or a personal email, because we don't want
 * that data anywhere near this system.
 */
export async function addStudent(formData: FormData): Promise<void> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const classId = String(formData.get("class_id") ?? "");
  const klass = store.classes.find((c) => c.id === classId);
  if (!klass) return;

  const firstName = String(formData.get("first_name") ?? "").trim();
  const studentId = String(formData.get("school_student_id") ?? "").trim();
  if (!firstName || !studentId) return;

  const id = nextId("usr");
  store.profiles.push({
    id,
    school_id: session.school_id,
    role: "student",
    first_name: firstName,
    last_name: null,
    school_student_id: studentId,
    email: null,
    grade_level: klass.grade_level,
    avatar_emoji: "🙂",
    points: 0,
    streak_days: 0,
    last_active_date: null,
    created_at: new Date().toISOString(),
  });

  store.classStudents.push({
    class_id: classId,
    student_id: id,
    joined_at: new Date().toISOString(),
  });

  revalidatePath("/teacher");
}

export async function assignLesson(formData: FormData): Promise<void> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const classId = String(formData.get("class_id") ?? "");
  const lessonId = String(formData.get("lesson_id") ?? "");
  if (!classId || !lessonId) return;

  const already = store.assignments.some((a) => a.class_id === classId && a.lesson_id === lessonId);
  if (already) return;

  store.assignments.push({
    id: nextId("asg"),
    class_id: classId,
    lesson_id: lessonId,
    assigned_by: session.id,
    due_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    created_at: new Date().toISOString(),
  });

  revalidatePath("/teacher");
  revalidatePath("/student");
}

/** The per-class AI kill switch. */
export async function toggleClassAiHints(classId: string, enabled: boolean): Promise<void> {
  await requireRole("teacher", "admin");
  const store = getStore();

  const klass = store.classes.find((c) => c.id === classId);
  if (klass) klass.ai_hints_enabled = enabled;

  revalidatePath("/teacher");
}

// ── AI ─────────────────────────────────────────────────────────────────────

export interface HintResult {
  text: string;
  disabled: boolean;
  exhausted: boolean;
}

/**
 * The student-facing AI hint. Two hard rules live here:
 *   1. If the student's teacher has disabled hints for their class, we refuse.
 *   2. The response is logged, always, with the student's id attached.
 */
export async function requestHint(
  lessonSlug: string,
  hintIndex: number,
  lang: Lang,
  /** The student's current editor contents, so a live model can hint at the
   *  actual mistake rather than at the exercise in the abstract. */
  studentCode?: string,
): Promise<HintResult> {
  const session = await requireSession();

  const klass = findStudentClass(session.id);
  if (klass && !klass.ai_hints_enabled) {
    return {
      text:
        lang === "ar"
          ? "أوقف معلمك التلميحات الذكية لهذه الشعبة."
          : "Your teacher has turned AI hints off for this class.",
      disabled: true,
      exhausted: false,
    };
  }

  const lesson = findLesson(lessonSlug);
  if (!lesson) return { text: "", disabled: false, exhausted: true };

  const hints = lang === "ar" ? lesson.exercise?.hints_ar : lesson.exercise?.hints_en;
  const exhausted = hintIndex >= (hints?.length ?? 0);

  const result = await getHint(lesson, hintIndex, lang, studentCode);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: klass?.id ?? null,
    feature: "hint",
    prompt: `${lang === "ar" ? "تمرين" : "Exercise"}: ${lang === "ar" ? lesson.title_ar : lesson.title_en} — ${
      lang === "ar" ? "طلب تلميح رقم" : "hint request"
    } ${hintIndex + 1}`,
    response: result.text,
  });

  return { text: result.text, disabled: false, exhausted };
}

export async function requestCodeExplanation(code: string, lang: Lang): Promise<string> {
  const session = await requireSession();
  const klass = findStudentClass(session.id);
  const result = await explainCode(code, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: klass?.id ?? null,
    feature: "code_explanation",
    prompt: code.slice(0, 400),
    response: result.text,
  });

  return result.text;
}

export async function requestQuizGeneration(
  lessonId: string,
  lang: Lang,
): Promise<{ questions: GeneratedQuestion[]; note: string }> {
  const session = await requireRole("teacher", "admin");
  const lesson = getLessonById(lessonId);
  const { questions, response } = await generateQuiz(lessonId, lang, lesson);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: null,
    feature: "quiz_generator",
    prompt: `${lang === "ar" ? "ولّد اختباراً من درس" : "Generate a quiz from"}: ${
      lesson ? (lang === "ar" ? lesson.title_ar : lesson.title_en) : lessonId
    }`,
    response: response.text,
  });

  return { questions, note: response.text };
}

/**
 * "Approve as class quiz": takes the reviewed generator output and publishes it
 * to a class with a one-week deadline. The MVP generator drafts from the
 * lesson's own bank, so publishing copies those (bilingual) questions — the
 * review-then-approve workflow is the part that must survive a live model.
 */
export async function approveGeneratedQuiz(lessonId: string, classId: string): Promise<{ ok: boolean }> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const lesson = getLessonById(lessonId);
  const source = QUIZZES.find((q) => q.id === lesson?.quiz_id);
  const klass = store.classes.find((c) => c.id === classId);
  if (!lesson || !source || !klass) return { ok: false };

  const quizId = nextId("qz");
  store.classQuizzes.push({
    id: quizId,
    lesson_id: lesson.id,
    class_id: classId,
    title_ar: `اختبار الشعبة: ${lesson.title_ar}`,
    title_en: `Class quiz: ${lesson.title_en}`,
    due_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    created_by: session.id,
    questions: source.questions.map((q, i) => ({ ...q, id: `${quizId}-q${i + 1}`, quiz_id: quizId })),
  });

  revalidatePath("/teacher");
  revalidatePath("/student");
  return { ok: true };
}

// ── Announcements ──────────────────────────────────────────────────────────

export async function createAnnouncement(formData: FormData): Promise<void> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  if (!title) return;

  // A teacher posts to one of their classes; "school" (admins, or a teacher's
  // explicit choice) means class_id null — visible to every student.
  const rawClassId = String(formData.get("class_id") ?? "");
  const classId = rawClassId && rawClassId !== "school" ? rawClassId : null;

  store.announcements.push({
    id: nextId("ann"),
    school_id: session.school_id,
    class_id: classId,
    author_id: session.id,
    title,
    body,
    created_at: new Date().toISOString(),
  });

  revalidatePath("/teacher");
  revalidatePath("/student");
  revalidatePath("/admin");
}

// ── Chatbot ────────────────────────────────────────────────────────────────

export interface ChatResponse {
  text: string;
  engine: "claude" | "openai" | "demo";
  disabled: boolean;
}

/**
 * The role-scoped educational chatbot. Hard rules, enforced here and not in
 * the client:
 *  1. Students in a class whose teacher switched AI off get a refusal.
 *  2. Every exchange is logged to ai_logs under the asking user's id.
 *  3. Input is capped, so nobody pastes a novel (or a jailbreak scroll) in.
 */
export async function sendChatMessage(turns: ChatTurn[], lang: Lang): Promise<ChatResponse> {
  const session = await requireSession();

  const klass = findStudentClass(session.id);
  if (session.role === "student" && klass && !klass.ai_hints_enabled) {
    return {
      text:
        lang === "ar"
          ? "أوقف معلمك المساعد الذكي لهذه الشعبة حالياً. اسأل معلمك مباشرة — أو راجع الدرس، فكل الشرح موجود هناك 📚"
          : "Your teacher has switched the AI assistant off for this class right now. Ask your teacher directly — or revisit the lesson, everything is explained there 📚",
      engine: "demo",
      disabled: true,
    };
  }

  const sanitized: ChatTurn[] = turns.slice(-10).map((t) => ({
    role: t.role === "assistant" ? "assistant" : "user",
    content: String(t.content ?? "").slice(0, 1000),
  }));

  const lastUser = sanitized.filter((t) => t.role === "user").at(-1);
  const reply = await chatReply(session.role, sanitized, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: klass?.id ?? null,
    feature: "chatbot",
    prompt: lastUser?.content ?? "",
    response: reply.text,
  });

  return { text: reply.text, engine: reply.engine, disabled: false };
}

export async function requestLessonSimplification(lessonId: string, lang: Lang): Promise<string> {
  const session = await requireRole("teacher", "admin");
  const lesson = getLessonById(lessonId);
  if (!lesson) return "";

  const result = await simplifyLesson(lesson, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: null,
    feature: "lesson_simplifier",
    prompt: `${lang === "ar" ? "بسّط درس" : "Simplify"}: ${lang === "ar" ? lesson.title_ar : lesson.title_en}`,
    response: result.text.slice(0, 200),
  });

  return result.text;
}
