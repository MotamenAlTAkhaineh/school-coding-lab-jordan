"use server";

import { revalidatePath } from "next/cache";
import { getStore, nextId } from "./store";
import { logAi } from "./ai-log";
import { requireRole, requireSession } from "@/lib/auth/session";
import {
  TRACKS,
  countDueReviews,
  findStudentClass,
  getLessonById,
  listClassStudents,
  nextReviewSchedule,
  todayIso,
  trackProgress,
} from "./queries";
import { commonMistakes } from "./analytics";
import { diagnoseCode, generateLessonPlan, reviewProject } from "@/lib/ai/provider";
import type {
  BadgeCode,
  ExerciseLanguage,
  Klass,
  Lang,
  NotificationKind,
  Project,
  TrackCode,
} from "@/types";

/**
 * Write model for the v0.3 surfaces: the project gallery, the playground, the
 * review queue, certificates, lesson gating, roster import, teacher feedback,
 * and the two new AI features.
 *
 * Split from actions.ts purely for readability — the rule is unchanged and
 * absolute: pages read through queries.ts and write through a server action,
 * never anywhere else. Grading, point awards, and AI gating all happen on this
 * side of the wire, so a client's opinion of its own score is never trusted.
 */

// ── Tenant scoping ─────────────────────────────────────────────────────────

/**
 * Every id that arrives from a client is untrusted.
 *
 * `requireRole("teacher")` answers "is this person a teacher?" — it does not
 * answer "is this *their* class?". Without the checks below, a teacher at one
 * school could pass another school's class id and read its analytics, unlock
 * its lessons, or notify its students. Multi-tenancy is by school_id, and it
 * has to be re-established on every write, not assumed from the role.
 *
 * (Under Supabase the RLS policies in schema.sql enforce the same boundary at
 * the database. These functions are the Demo Mode equivalent — and belt and
 * braces for the live path.)
 */
function classInSchool(classId: string, schoolId: string): Klass | null {
  return getStore().classes.find((c) => c.id === classId && c.school_id === schoolId) ?? null;
}

function studentInSchool(studentId: string, schoolId: string): boolean {
  return getStore().profiles.some((p) => p.id === studentId && p.school_id === schoolId);
}

/**
 * A project the viewer is actually allowed to act on: their own, or published
 * work inside their school. Mirrors the read rule in `listGalleryProjects`.
 */
function visibleProject(projectId: string, viewer: { id: string; school_id: string }): Project | null {
  const project = getStore().projects.find((p) => p.id === projectId);
  if (!project) return null;
  if (project.student_id === viewer.id) return project;
  if (project.school_id === viewer.school_id && project.published) return project;
  return null;
}

// ── Small shared helpers ───────────────────────────────────────────────────

/**
 * Raises an in-app notification.
 *
 * Bilingual at *write* time rather than read time, because the author's
 * language and the reader's are not the same thing: a teacher writing in Arabic
 * must still reach a student who has flipped the interface to English.
 */
function notify(
  userId: string,
  kind: NotificationKind,
  titles: { ar: string; en: string },
  bodies: { ar: string; en: string },
  href: string | null = null,
): void {
  getStore().notifications.push({
    id: nextId("ntf"),
    user_id: userId,
    kind,
    title_ar: titles.ar,
    title_en: titles.en,
    body_ar: bodies.ar,
    body_en: bodies.en,
    href,
    read: false,
    created_at: new Date().toISOString(),
  });
}

/** Awards a badge once, and tells the student about it. No-op if already held. */
function awardBadge(studentId: string, code: BadgeCode, titles: { ar: string; en: string }): void {
  const store = getStore();
  if (store.studentBadges.some((b) => b.student_id === studentId && b.badge_code === code)) return;

  store.studentBadges.push({ student_id: studentId, badge_code: code, earned_at: new Date().toISOString() });
  notify(
    studentId,
    "badge",
    { ar: "شارة جديدة! 🏅", en: "New badge! 🏅" },
    { ar: titles.ar, en: titles.en },
    "/student",
  );
}

/**
 * Streak bookkeeping, mirroring actions.ts: one qualifying activity per day
 * keeps the flame, and a missed day resets to 1 rather than 0 — today's work
 * always counts for something.
 */
function touchStreak(studentId: string): void {
  const profile = getStore().profiles.find((p) => p.id === studentId);
  if (!profile) return;

  const today = todayIso();
  if (profile.last_active_date?.slice(0, 10) === today) return;

  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  profile.streak_days = profile.last_active_date?.slice(0, 10) === yesterday ? profile.streak_days + 1 : 1;
  profile.last_active_date = new Date().toISOString();

  if (profile.streak_days >= 7) {
    awardBadge(studentId, "streak_7", {
      ar: "سبعة أيام متتالية من التعلّم 🔥",
      en: "Seven days of learning in a row 🔥",
    });
  }
}

// ── Notifications ──────────────────────────────────────────────────────────

export async function markNotificationsRead(): Promise<void> {
  const session = await requireSession();
  for (const n of getStore().notifications) {
    if (n.user_id === session.id) n.read = true;
  }
  revalidatePath("/", "layout");
}

// ── Playground snippets ────────────────────────────────────────────────────

/**
 * The free playground: an editor with no exercise attached and nothing to pass.
 * It exists because the fastest way to lose a curious student is to only ever
 * let them write code somebody else specified.
 */
export async function saveSnippet(
  snippetId: string | null,
  title: string,
  language: ExerciseLanguage,
  code: string,
): Promise<{ id: string }> {
  const session = await requireSession();
  const store = getStore();
  const now = new Date().toISOString();
  const clean = title.trim().slice(0, 80) || "مشروع بلا عنوان";

  const existing = snippetId
    ? store.snippets.find((s) => s.id === snippetId && s.student_id === session.id)
    : undefined;

  if (existing) {
    Object.assign(existing, { title: clean, language, code, updated_at: now });
    revalidatePath("/playground");
    return { id: existing.id };
  }

  const id = nextId("snp");
  store.snippets.push({ id, student_id: session.id, title: clean, language, code, updated_at: now });
  revalidatePath("/playground");
  return { id };
}

export async function deleteSnippet(snippetId: string): Promise<void> {
  const session = await requireSession();
  const store = getStore();
  const index = store.snippets.findIndex((s) => s.id === snippetId && s.student_id === session.id);
  if (index !== -1) store.snippets.splice(index, 1);
  revalidatePath("/playground");
}

// ── Project gallery ────────────────────────────────────────────────────────

/**
 * Publishes a student's own work to their class gallery.
 *
 * `published: false` is a real state and not a formality — a half-finished idea
 * a student isn't ready to show anyone still deserves to be saved.
 */
export async function publishProject(formData: FormData): Promise<{ ok: boolean; id?: string }> {
  const session = await requireSession();
  const store = getStore();

  const title = String(formData.get("title") ?? "").trim().slice(0, 80);
  const description = String(formData.get("description") ?? "").trim().slice(0, 240);
  const code = String(formData.get("code") ?? "");
  const language = String(formData.get("language") ?? "html") as ExerciseLanguage;
  const publish = String(formData.get("published") ?? "true") !== "false";
  const projectId = String(formData.get("project_id") ?? "");
  // Lineage comes from what the server recorded at remix time, keyed by the
  // snippet this was published from — never from a form field the client could
  // simply assert about somebody else's project.
  const snippetId = String(formData.get("snippet_id") ?? "");
  const remixedFrom = snippetId ? (store.remixOrigins.get(snippetId) ?? "") : "";

  if (!title || !code.trim()) return { ok: false };

  const now = new Date().toISOString();
  const existing = projectId
    ? store.projects.find((p) => p.id === projectId && p.student_id === session.id)
    : undefined;

  if (existing) {
    Object.assign(existing, { title, description, code, language, published: publish, updated_at: now });
    revalidatePath("/gallery");
    return { ok: true, id: existing.id };
  }

  const id = nextId("prj");
  store.projects.push({
    id,
    school_id: session.school_id,
    class_id: findStudentClass(session.id)?.id ?? null,
    student_id: session.id,
    title,
    description,
    language,
    code,
    published: publish,
    featured: false,
    remixed_from: remixedFrom || null,
    created_at: now,
    updated_at: now,
  });

  // A first publication is a bigger milestone than passing an exercise someone
  // else set, because the student chose to do it.
  if (publish && store.projects.filter((p) => p.student_id === session.id && p.published).length === 1) {
    awardBadge(session.id, "project_builder", {
      ar: "نشرت أول مشروع لك في المعرض 🚀",
      en: "You published your first project to the gallery 🚀",
    });
  }

  revalidatePath("/gallery");
  revalidatePath("/student");
  return { ok: true, id };
}

export async function deleteProject(projectId: string): Promise<void> {
  const session = await requireSession();
  const store = getStore();

  const index = store.projects.findIndex((p) => p.id === projectId && p.student_id === session.id);
  if (index === -1) return;
  store.projects.splice(index, 1);

  // Don't leave reactions or notes pointing at a project that no longer exists.
  for (let i = store.projectReactions.length - 1; i >= 0; i -= 1) {
    if (store.projectReactions[i].project_id === projectId) store.projectReactions.splice(i, 1);
  }
  for (let i = store.projectComments.length - 1; i >= 0; i -= 1) {
    if (store.projectComments[i].project_id === projectId) store.projectComments.splice(i, 1);
  }

  revalidatePath("/gallery");
}

/** AI feedback on a project. Encouraging by prompt, not by accident. */
export async function requestProjectReview(projectId: string, lang: Lang): Promise<string> {
  const session = await requireSession();

  const project = visibleProject(projectId, session);
  if (!project) return "";

  const result = await reviewProject(project.title, project.code, project.language, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: findStudentClass(session.id)?.id ?? null,
    feature: "code_review",
    prompt: `${lang === "ar" ? "راجع مشروع" : "Review project"}: ${project.title}`,
    response: result.text.slice(0, 400),
  });

  return result.text;
}

// ── Error doctor ───────────────────────────────────────────────────────────

/**
 * "لماذا لا يعمل كودي؟"
 *
 * Subject to the same per-class kill switch as hints, because a teacher who
 * switched AI off during an assessment meant *off* — not "off except for the
 * button with a different label on it".
 */
export async function requestErrorDiagnosis(
  code: string,
  language: ExerciseLanguage,
  lang: Lang,
  expectation?: string,
): Promise<{ text: string; disabled: boolean }> {
  const session = await requireSession();
  const klass = findStudentClass(session.id);

  if (session.role === "student" && klass && !klass.ai_hints_enabled) {
    return {
      text:
        lang === "ar"
          ? "أوقف معلمك المساعدة الذكية لهذه الشعبة حالياً. اقرأ رسالة الخطأ في الأسفل — هي دائماً تقول أين المشكلة."
          : "Your teacher has switched AI help off for this class. Read the error message below — it always says where the problem is.",
      disabled: true,
    };
  }

  const result = await diagnoseCode(code.slice(0, 4000), language, lang, expectation);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: klass?.id ?? null,
    feature: "error_doctor",
    prompt: code.slice(0, 400),
    response: result.text.slice(0, 400),
  });

  return { text: result.text, disabled: false };
}

// ── Teacher: lesson plan ───────────────────────────────────────────────────

export async function requestLessonPlan(
  lessonId: string,
  classId: string | null,
  lang: Lang,
): Promise<string> {
  const session = await requireRole("teacher", "admin");
  const lesson = getLessonById(lessonId);
  if (!lesson) return "";

  // A class id from the client is untrusted: without this, the plan would
  // happily summarise another school's analytics back to the caller.
  const scopedClassId = classId && classInSchool(classId, session.school_id) ? classId : null;

  // Ground the plan in this room's real failures rather than a template.
  const mistakes = scopedClassId
    ? commonMistakes(scopedClassId, 4).map(
        (m) =>
          `${lang === "ar" ? m.labelAr : m.labelEn} — ${m.studentCount} ${
            lang === "ar" ? "طالباً" : "students"
          }`,
      )
    : [];

  const result = await generateLessonPlan(lesson, mistakes, lang);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: scopedClassId,
    feature: "lesson_plan",
    prompt: `${lang === "ar" ? "خطة حصة لدرس" : "Lesson plan for"}: ${
      lang === "ar" ? lesson.title_ar : lesson.title_en
    }`,
    response: result.text.slice(0, 400),
  });

  return result.text;
}

// ── Teacher: feedback on a submission ──────────────────────────────────────

/**
 * A teacher's written note on one student's work, with an optional score
 * override.
 *
 * The override exists because auto-grading here is text assertion: a student
 * can satisfy every check without understanding a thing, and a student can
 * write something better than the checks anticipated. The teacher outranks the
 * grader in both directions, and the platform should say so out loud.
 */
export async function leaveFeedback(formData: FormData): Promise<{ ok: boolean }> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const submissionId = String(formData.get("submission_id") ?? "");
  const body = String(formData.get("body") ?? "").trim().slice(0, 600);
  const rawScore = String(formData.get("score_override") ?? "").trim();

  const submission = store.submissions.find((s) => s.id === submissionId);
  if (!submission || !body) return { ok: false };

  // Being a teacher somewhere is not permission to grade a child anywhere.
  if (!studentInSchool(submission.student_id, session.school_id)) return { ok: false };

  const parsed = rawScore === "" ? null : Number(rawScore);
  const scoreOverride =
    parsed !== null && Number.isFinite(parsed) ? Math.max(0, Math.min(100, Math.round(parsed))) : null;

  store.feedback.push({
    id: nextId("fb"),
    submission_id: submissionId,
    student_id: submission.student_id,
    teacher_id: session.id,
    body,
    score_override: scoreOverride,
    created_at: new Date().toISOString(),
  });

  if (scoreOverride !== null) submission.score = scoreOverride;

  const teacher = store.profiles.find((p) => p.id === session.id);
  notify(
    submission.student_id,
    "feedback",
    { ar: "ملاحظة من معلمك ✍️", en: "A note from your teacher ✍️" },
    {
      ar: `علّق ${teacher?.first_name ?? "معلمك"} على حلّك.`,
      en: `${teacher?.first_name ?? "Your teacher"} commented on your work.`,
    },
    "/student",
  );

  revalidatePath("/teacher");
  revalidatePath("/student");
  return { ok: true };
}

// ── Teacher: lesson gating ─────────────────────────────────────────────────

export async function toggleLessonGating(classId: string, enabled: boolean): Promise<void> {
  const session = await requireRole("teacher", "admin");

  const klass = classInSchool(classId, session.school_id);
  if (klass) klass.lesson_gating_enabled = enabled;

  revalidatePath("/teacher");
  revalidatePath("/lessons");
}

export async function setLessonUnlocked(
  classId: string,
  lessonId: string,
  unlocked: boolean,
): Promise<void> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  // Unlocking notifies every student in the class, so an unchecked class id
  // here is a way to push messages into another school.
  if (!classInSchool(classId, session.school_id)) return;

  const index = store.lessonUnlocks.findIndex(
    (u) => u.class_id === classId && u.lesson_id === lessonId,
  );

  if (!unlocked) {
    if (index !== -1) store.lessonUnlocks.splice(index, 1);
  } else if (index === -1) {
    store.lessonUnlocks.push({
      class_id: classId,
      lesson_id: lessonId,
      unlocked_at: new Date().toISOString(),
      unlocked_by: session.id,
    });

    // Unlocking is the teacher setting the pace of the room — the students
    // should hear about it without having to go looking.
    const lesson = getLessonById(lessonId);
    for (const student of listClassStudents(classId)) {
      notify(
        student.id,
        "lesson_unlocked",
        { ar: "درس جديد متاح 🔓", en: "A new lesson is open 🔓" },
        {
          ar: `فتح معلمك درس «${lesson?.title_ar ?? ""}».`,
          en: `Your teacher unlocked "${lesson?.title_en ?? ""}".`,
        },
        lesson ? `/lessons/${lesson.slug}` : "/lessons",
      );
    }
  }

  revalidatePath("/teacher");
  revalidatePath("/lessons");
}

// ── Teacher: CSV roster import ─────────────────────────────────────────────

export interface ImportResult {
  added: number;
  skipped: number;
  errors: string[];
}

const ROSTER_AVATARS = ["🦊", "🐼", "🦁", "🐧", "🦉", "🐨", "🐯", "🦄", "🐸", "🐙", "🦕", "🐝"];

/**
 * Bulk-adds students from a pasted CSV — the cheap first step long before
 * anyone builds a Google Classroom integration, and the thing a teacher
 * actually needs in the first week of term when they already have thirty names
 * in a spreadsheet.
 *
 * The format is `first name, school id` per line, with an optional header row.
 * Deliberately two columns and no more: there is nowhere in this system to put
 * a child's surname, so there is no third column to offer.
 */
export async function importRosterCsv(classId: string, csv: string): Promise<ImportResult> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const klass = classInSchool(classId, session.school_id);
  if (!klass) return { added: 0, skipped: 0, errors: ["class not found"] };

  const result: ImportResult = { added: 0, skipped: 0, errors: [] };
  const lines = csv.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  for (const [index, line] of lines.entries()) {
    const cells = line.split(/[,;\t]/).map((c) => c.trim().replace(/^["']|["']$/g, ""));
    const [name, studentId] = cells;

    // Tolerate a header row rather than making the teacher delete it first.
    if (index === 0 && /^(الاسم|الاسم الأول|name|first[_ ]?name)$/i.test(name ?? "")) continue;

    if (!name || !studentId) {
      result.errors.push(`${index + 1}: ${line.slice(0, 40)}`);
      continue;
    }

    // Re-importing the same sheet after adding three names must add three
    // names, not thirty-three duplicates.
    const duplicate = store.profiles.some(
      (p) => p.school_id === session.school_id && p.school_student_id === studentId,
    );
    if (duplicate) {
      result.skipped += 1;
      continue;
    }

    const profileId = nextId("usr");
    store.profiles.push({
      id: profileId,
      school_id: session.school_id,
      role: "student",
      first_name: name.slice(0, 40),
      last_name: null,
      school_student_id: studentId.slice(0, 20),
      email: null,
      grade_level: klass.grade_level,
      avatar_emoji: ROSTER_AVATARS[store.profiles.length % ROSTER_AVATARS.length],
      points: 0,
      streak_days: 0,
      last_active_date: null,
      created_at: new Date().toISOString(),
    });
    store.classStudents.push({
      class_id: classId,
      student_id: profileId,
      joined_at: new Date().toISOString(),
    });
    result.added += 1;
  }

  revalidatePath("/teacher");
  return result;
}

// ── Certificates ───────────────────────────────────────────────────────────

/**
 * Issues a printable certificate for a completed track.
 *
 * The student's name and the school's are copied in at issue time, so a
 * certificate printed and stuck on a fridge never silently disagrees with the
 * database behind it.
 */
export async function issueCertificate(track: TrackCode): Promise<{ ok: boolean; id?: string }> {
  const session = await requireSession();
  const store = getStore();

  if (!trackProgress(session.id, track).earned) return { ok: false };

  const already = store.certificates.find((c) => c.student_id === session.id && c.track === track);
  if (already) return { ok: true, id: already.id };

  const definition = TRACKS.find((t) => t.code === track);
  const student = store.profiles.find((p) => p.id === session.id);

  // The score is the average across the track's graded exercises, so the
  // certificate says something more specific than "finished".
  const scores = (definition?.lessonIds ?? [])
    .map((lessonId) =>
      store.submissions.find(
        (s) => s.student_id === session.id && s.lesson_id === lessonId && s.status === "passed",
      ),
    )
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => s.score);
  const average = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 100;

  const id = nextId("crt");
  store.certificates.push({
    id,
    student_id: session.id,
    track,
    student_name: student?.first_name ?? "",
    school_name: store.school.name_ar,
    score_percent: Math.min(100, average),
    issued_at: new Date().toISOString(),
    serial: `SCL-${track.slice(0, 3).toUpperCase()}-${id.slice(-6).toUpperCase()}`,
  });

  notify(
    session.id,
    "certificate",
    { ar: "شهادة جديدة! 🎓", en: "New certificate! 🎓" },
    {
      ar: `أنهيت «${definition?.name_ar ?? ""}» — شهادتك جاهزة للطباعة.`,
      en: `You finished "${definition?.name_en ?? ""}" — your certificate is ready to print.`,
    },
    `/certificates/${id}`,
  );

  revalidatePath("/student");
  revalidatePath("/certificates");
  return { ok: true, id };
}

// ── Daily goal ─────────────────────────────────────────────────────────────

/**
 * The student sets their own target.
 *
 * Self-chosen goals work at this age where imposed quotas backfire, so there is
 * deliberately no way for a teacher to set one on a student's behalf — and the
 * ceiling is low enough (10 exercises, two hours) that the feature can't be
 * turned into a stick.
 */
export async function setDailyGoal(targetExercises: number, targetMinutes: number): Promise<void> {
  const session = await requireSession();
  const store = getStore();
  const date = todayIso();

  const exercises = Math.max(1, Math.min(10, Math.round(targetExercises)));
  const minutes = Math.max(5, Math.min(120, Math.round(targetMinutes)));

  const existing = store.dailyGoals.find((g) => g.student_id === session.id && g.date === date);
  if (existing) {
    existing.target_exercises = exercises;
    existing.target_minutes = minutes;
  } else {
    store.dailyGoals.push({
      student_id: session.id,
      date,
      target_exercises: exercises,
      target_minutes: minutes,
      completed_exercises: 0,
      created_at: new Date().toISOString(),
    });
  }

  revalidatePath("/student");
}

// ── Smart review (spaced repetition) ───────────────────────────────────────

/**
 * Answers one review card and reschedules it.
 *
 * The arithmetic is `nextReviewSchedule` in queries.ts, shared with the deck UI
 * so the "we'll show you this again in four days" line the student reads cannot
 * disagree with the row we write.
 *
 * There is no score and no penalty here on purpose: this is practice, not
 * assessment, and the moment it starts feeling like a test students stop
 * opening it.
 */
export async function answerReviewCard(itemId: string, correct: boolean): Promise<{ remaining: number }> {
  const session = await requireSession();
  const store = getStore();

  const index = store.reviewItems.findIndex((r) => r.id === itemId && r.student_id === session.id);
  if (index !== -1) {
    const item = store.reviewItems[index];
    const next = nextReviewSchedule(item, correct);

    if (correct) item.times_correct += 1;
    else item.times_wrong += 1;

    if (next.retired) {
      store.reviewItems.splice(index, 1);
    } else {
      item.interval_days = next.intervalDays;
      item.due_at = new Date(Date.now() + next.intervalDays * 86_400_000).toISOString();
    }
  }

  // Reviewing counts as showing up, so it keeps the streak alive.
  touchStreak(session.id);

  revalidatePath("/review");
  revalidatePath("/student");
  return { remaining: countDueReviews(session.id) };
}
