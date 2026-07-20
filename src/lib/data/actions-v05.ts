"use server";

import { revalidatePath } from "next/cache";
import { getStore, nextId } from "./store";
import { logAi } from "./ai-log";
import { requireRole, requireSession } from "@/lib/auth/session";
import { findProfile, findStudentClass } from "./queries";
import {
  generateCompetition,
  generateLesson,
  generateQuizFromSource,
  type StudioBrief,
} from "@/lib/ai/studio";
import { SUPPORTED_UPLOAD_TYPES, type ClaudeAttachment } from "@/lib/ai/claude";
import type { CustomLesson, ExerciseCheck, Lang, Project, ReactionKind } from "@/types";

/**
 * v0.5: the teacher's content studio, and the gallery's social layer.
 *
 * The studio is the point where a teacher stops choosing from our curriculum
 * and starts adding to it — from a title and a topic, or from a photograph of
 * the page they're teaching tomorrow.
 */

// ── Uploads ────────────────────────────────────────────────────────────────

/**
 * 8 MB. Comfortably fits a phone photo of a textbook page or a short PDF, and
 * refuses the 60 MB scan that would time out on a school connection anyway.
 */
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

/**
 * Turns an uploaded file into something the model can read.
 *
 * PDFs and images go through natively rather than through a text extractor,
 * because the most likely upload from a Jordanian classroom is a phone
 * photograph of a page — and the second most likely is a scanned Arabic PDF,
 * which defeats most extraction libraries outright.
 */
const EXTENSION_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  txt: "text/plain",
  md: "text/markdown",
};

function guessTypeFromName(name: string): string {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return EXTENSION_TYPES[ext] ?? "application/octet-stream";
}

async function toAttachment(file: File | null): Promise<ClaudeAttachment | null> {
  if (!file || file.size === 0) return null;
  if (file.size > MAX_UPLOAD_BYTES) return null;

  // Phones frequently report an empty MIME type for a camera photo, and some
  // browsers do the same for .md — so fall back to the extension rather than
  // silently dropping the file the teacher just watched upload. The client
  // accepts on the same basis; the two must agree or the UI promises something
  // the server refuses.
  const type = (file.type || guessTypeFromName(file.name)).toLowerCase();
  if (!SUPPORTED_UPLOAD_TYPES.includes(type as (typeof SUPPORTED_UPLOAD_TYPES)[number])) return null;

  if (type === "text/plain" || type === "text/markdown") {
    // Bounded: a teacher pasting a whole book would blow the context window and
    // bury the actual topic in noise.
    return { kind: "text", data: (await file.text()).slice(0, 40_000), filename: file.name };
  }

  const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");

  return type === "application/pdf"
    ? { kind: "pdf", data: base64, filename: file.name }
    : { kind: "image", data: base64, mediaType: type, filename: file.name };
}

/** The brief every studio action shares, assembled from one form. */
async function readBrief(formData: FormData, lang: Lang): Promise<StudioBrief> {
  const attachment = await toAttachment(formData.get("file") as File | null);

  return {
    title: String(formData.get("title") ?? "").trim().slice(0, 120) || undefined,
    topic: String(formData.get("topic") ?? "").trim().slice(0, 800),
    gradeLevel: Math.max(5, Math.min(10, Number(formData.get("grade_level") ?? 7))),
    lang,
    attachments: attachment ? [attachment] : undefined,
  };
}

function scopedClass(classId: string, actor: { id: string; role: string; school_id: string }) {
  const klass = getStore().classes.find((c) => c.id === classId && c.school_id === actor.school_id);
  if (!klass) return null;
  return actor.role === "admin" || klass.teacher_id === actor.id ? klass : null;
}

// ── Lesson generator ───────────────────────────────────────────────────────

export interface LessonDraftView {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  difficulty: string;
  estimatedMinutes: number;
  icon: string;
  steps: { titleAr: string; bodyAr: string; type: string; code: string | null }[];
  exerciseTitleAr: string;
  exerciseInstructionsAr: string;
  exerciseLanguage: string;
  starterCode: string;
  sampleSolution: string;
  checks: { labelAr: string; hintAr: string }[];
  hintsAr: string[];
  questions: { promptAr: string; optionsAr: string[]; correctIndex: number; explanationAr: string }[];
  rejected: string[];
}

/**
 * Generates a whole lesson and stashes it as a *draft*, keyed by the teacher.
 *
 * Nothing is published by generating. The teacher reads it — including which of
 * the model's own checks we ran and threw away — and publishes deliberately. A
 * generated lesson that lands in thirty students' libraries because somebody
 * clicked "generate" is exactly how a school stops trusting this.
 */
export async function generateLessonDraft(formData: FormData, lang: Lang): Promise<LessonDraftView | null> {
  const session = await requireRole("teacher", "admin");
  const brief = await readBrief(formData, lang);
  if (!brief.topic && !brief.attachments?.length) return null;

  const draft = await generateLesson(brief);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: null,
    feature: "lesson_generator",
    prompt: `${brief.title ?? ""} — ${brief.topic}`.slice(0, 300),
    response: draft
      ? `${draft.titleAr} — ${draft.exercise.checks.length} checks, ${draft.questions.length} questions`
      : "—",
  });

  if (!draft) return null;

  // Held server-side keyed to this teacher. The review below does send them the
  // sample solution and the answer key — they cannot review a draft they can't
  // read — but only the *draft* is exposed, and only to its author. The
  // published lesson's answer key follows the same rules as every other quiz.
  getStore().lessonDrafts.set(session.id, { draft, brief });

  return {
    titleAr: draft.titleAr,
    titleEn: draft.titleEn,
    descriptionAr: draft.descriptionAr,
    descriptionEn: draft.descriptionEn,
    difficulty: draft.difficulty,
    estimatedMinutes: draft.estimatedMinutes,
    icon: draft.icon,
    steps: draft.steps.map((s) => ({
      titleAr: s.title_ar,
      bodyAr: s.body_ar,
      type: s.type,
      code: s.example_code,
    })),
    exerciseTitleAr: draft.exercise.titleAr,
    exerciseInstructionsAr: draft.exercise.instructionsAr,
    exerciseLanguage: draft.exercise.language,
    starterCode: draft.exercise.starterCode,
    sampleSolution: draft.exercise.sampleSolution,
    checks: draft.exercise.checks.map((c) => ({ labelAr: c.label_ar, hintAr: c.hint_ar })),
    hintsAr: draft.exercise.hintsAr,
    questions: draft.questions.map((q) => ({
      promptAr: q.prompt_ar,
      optionsAr: q.options_ar,
      correctIndex: q.correct_index,
      explanationAr: q.explanation_ar,
    })),
    rejected: draft.rejected,
  };
}

/**
 * Publishes the teacher's held draft into the library.
 *
 * `classId` empty means school-wide. The lesson gets a slug derived from its own
 * id rather than its title, because two teachers naming a lesson «الحلقات» must
 * not collide — and a slug is a URL a student will bookmark.
 */
export async function publishLessonDraft(classId: string): Promise<{ ok: boolean; slug?: string }> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const held = store.lessonDrafts.get(session.id);
  if (!held) return { ok: false };

  const scoped = classId ? scopedClass(classId, session) : null;
  if (classId && !scoped) return { ok: false };

  const { draft, brief } = held;
  const lessonId = nextId("clsn");
  const quizId = `${lessonId}-quiz`;
  const now = new Date().toISOString();

  const lesson: CustomLesson = {
    id: lessonId,
    slug: `t-${lessonId.slice(-8)}`,
    title_ar: draft.titleAr,
    title_en: draft.titleEn,
    description_ar: draft.descriptionAr,
    description_en: draft.descriptionEn,
    difficulty: draft.difficulty,
    grade_level: brief.gradeLevel,
    estimated_minutes: draft.estimatedMinutes,
    // Sorts after the seeded curriculum rather than interleaving with it.
    position: 1000 + store.customLessons.length,
    icon: draft.icon,
    steps: draft.steps.map((step, index) => ({
      ...step,
      id: `${lessonId}-s${index + 1}`,
      lesson_id: lessonId,
      position: index + 1,
    })),
    exercise: {
      id: `${lessonId}-ex`,
      lesson_id: lessonId,
      language: draft.exercise.language,
      title_ar: draft.exercise.titleAr,
      title_en: draft.exercise.titleEn,
      instructions_ar: draft.exercise.instructionsAr,
      instructions_en: draft.exercise.instructionsEn,
      starter_code: draft.exercise.starterCode,
      checks: draft.exercise.checks as ExerciseCheck[],
      hints_ar: draft.exercise.hintsAr,
      hints_en: draft.exercise.hintsEn,
      points: draft.exercise.points,
    },
    quiz_id: draft.questions.length ? quizId : null,
    school_id: session.school_id,
    class_id: scoped?.id ?? null,
    created_by: session.id,
    created_at: now,
    source_note: `${brief.title ?? ""} — ${brief.topic}`.slice(0, 300),
  };

  store.customLessons.push(lesson);

  if (draft.questions.length) {
    store.classQuizzes.push({
      id: quizId,
      lesson_id: lessonId,
      class_id: scoped?.id ?? null,
      title_ar: `اختبار: ${draft.titleAr}`,
      title_en: `Quiz: ${draft.titleEn}`,
      due_at: null,
      created_by: session.id,
      // Re-key against the real quiz id. The generator mints placeholder ids,
      // and the review deck dedupes on question_id alone — two quizzes sharing
      // a question id would have a student reviewing a card from the wrong one.
      questions: draft.questions.map((q, i) => ({
        ...q,
        id: `${quizId}-q${i + 1}`,
        quiz_id: quizId,
        position: i + 1,
      })),
    });
  }

  store.lessonDrafts.delete(session.id);

  revalidatePath("/lessons");
  revalidatePath("/studio");
  return { ok: true, slug: lesson.slug };
}

export async function discardLessonDraft(): Promise<void> {
  const session = await requireRole("teacher", "admin");
  getStore().lessonDrafts.delete(session.id);
  revalidatePath("/studio");
}

// ── Quiz from a source ─────────────────────────────────────────────────────

export interface QuizDraftView {
  titleAr: string;
  questions: { promptAr: string; optionsAr: string[]; correctIndex: number; explanationAr: string }[];
}

/**
 * Builds a quiz from an upload or a topic and publishes it straight to a class.
 *
 * Unlike a lesson this saves immediately: a quiz is a single reviewable object
 * the teacher is looking at as they press the button, and it appears in the
 * students' upcoming list with a due date they can change.
 */
export async function generateQuizForClass(
  formData: FormData,
  classId: string,
  lang: Lang,
): Promise<QuizDraftView | null> {
  const session = await requireRole("teacher", "admin");

  const klass = scopedClass(classId, session);
  if (!klass) return null;

  const brief = await readBrief(formData, lang);
  if (!brief.topic && !brief.attachments?.length) return null;

  const draft = await generateQuizFromSource(brief);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId,
    feature: "quiz_generator",
    prompt: `${brief.title ?? ""} — ${brief.topic}`.slice(0, 300),
    response: draft ? `${draft.titleAr} — ${draft.questions.length} questions` : "—",
  });

  if (!draft) return null;

  const quizId = nextId("qz");
  getStore().classQuizzes.push({
    id: quizId,
    lesson_id: null,
    class_id: classId,
    title_ar: draft.titleAr,
    title_en: draft.titleEn,
    due_at: new Date(Date.now() + 7 * 86_400_000).toISOString(),
    created_by: session.id,
    questions: draft.questions.map((q, i) => ({
      ...q,
      id: `${quizId}-q${i + 1}`,
      quiz_id: quizId,
      position: i + 1,
    })),
  });

  revalidatePath("/teacher");
  revalidatePath("/student");

  return {
    titleAr: draft.titleAr,
    questions: draft.questions.map((q) => ({
      promptAr: q.prompt_ar,
      optionsAr: q.options_ar,
      correctIndex: q.correct_index,
      explanationAr: q.explanation_ar,
    })),
  };
}

// ── Competition ────────────────────────────────────────────────────────────

export interface CompetitionDraftView {
  titleAr: string;
  descriptionAr: string;
  language: string;
  checks: { labelAr: string }[];
  rejected: string[];
  days: number;
}

export async function generateCompetitionForSchool(
  formData: FormData,
  days: number,
  lang: Lang,
): Promise<CompetitionDraftView | null> {
  const session = await requireRole("teacher", "admin");

  const brief = await readBrief(formData, lang);
  if (!brief.topic && !brief.attachments?.length) return null;

  const draft = await generateCompetition(brief);

  logAi({
    schoolId: session.school_id,
    userId: session.id,
    classId: null,
    feature: "competition_generator",
    prompt: `${brief.title ?? ""} — ${brief.topic}`.slice(0, 300),
    response: draft ? draft.titleAr : "—",
  });

  if (!draft) return null;

  const span = Math.max(1, Math.min(30, Math.round(days)));
  const now = Date.now();

  getStore().competitions.push({
    id: nextId("cmp"),
    school_id: session.school_id,
    created_by: session.id,
    title_ar: draft.titleAr,
    title_en: draft.titleEn,
    description_ar: draft.descriptionAr,
    description_en: draft.descriptionEn,
    language: draft.language,
    starter_code: draft.starterCode,
    checks: draft.checks,
    starts_at: new Date(now).toISOString(),
    ends_at: new Date(now + span * 86_400_000).toISOString(),
    base_points: draft.basePoints,
    status: "active",
  });

  revalidatePath("/competitions");

  return {
    titleAr: draft.titleAr,
    descriptionAr: draft.descriptionAr,
    language: draft.language,
    checks: draft.checks.map((c) => ({ labelAr: c.label_ar })),
    rejected: draft.rejected,
    days: span,
  };
}

// ── Gallery: reactions, remix, featured, teacher comments ──────────────────

/**
 * A project the viewer may act on — matching `listGalleryProjects`'s read rule
 * exactly, because an action that is more permissive than the list is a way to
 * reach what the list deliberately hid.
 *
 * A student sees published work from their own class. Staff see their school.
 * Everyone sees their own drafts. Without the class check, a student could post
 * another class's project id to `remixProject` and receive its full source.
 */
function visibleProject(
  projectId: string,
  viewer: { id: string; role: string; school_id: string },
): Project | null {
  const project = getStore().projects.find((p) => p.id === projectId);
  if (!project) return null;

  if (project.student_id === viewer.id) return project;
  if (project.school_id !== viewer.school_id || !project.published) return null;
  if (viewer.role !== "student") return project;

  const klass = findStudentClass(viewer.id);
  return project.class_id && project.class_id === klass?.id ? project : null;
}

/**
 * Sets or clears this student's reaction.
 *
 * One reaction per student per project — picking a second replaces the first
 * rather than stacking. Four fixed kinds and no free text: the moderation
 * argument against comments still holds, but a single "like" was too blunt to
 * say anything, and none of these four can be used as an insult.
 */
export async function setProjectReaction(
  projectId: string,
  kind: ReactionKind | null,
): Promise<{ ok: boolean }> {
  const session = await requireSession();
  const store = getStore();

  const project = visibleProject(projectId, session);
  if (!project) return { ok: false };

  const index = store.projectReactions.findIndex(
    (r) => r.project_id === projectId && r.student_id === session.id,
  );
  const previous = index === -1 ? null : store.projectReactions[index].kind;

  if (index !== -1) store.projectReactions.splice(index, 1);

  // Tapping the same reaction again clears it — the toggle a student expects.
  if (kind && kind !== previous) {
    store.projectReactions.push({
      project_id: projectId,
      student_id: session.id,
      kind,
      created_at: new Date().toISOString(),
    });

    if (project.student_id !== session.id) {
      const actor = store.profiles.find((p) => p.id === session.id);
      store.notifications.push({
        id: nextId("ntf"),
        user_id: project.student_id,
        kind: "project_like",
        title_ar: "تفاعل جديد على مشروعك 🎉",
        title_en: "A new reaction on your project 🎉",
        body_ar: `${actor?.first_name ?? "زميلك"} تفاعل مع «${project.title}».`,
        body_en: `${actor?.first_name ?? "A classmate"} reacted to "${project.title}".`,
        href: "/gallery",
        read: false,
        created_at: new Date().toISOString(),
      });
    }
  }

  revalidatePath("/gallery");
  return { ok: true };
}

/**
 * Copies a classmate's project into the student's own playground as a snippet.
 *
 * Reading and extending someone else's code is how people actually learn to
 * program, so this is encouraged rather than treated as copying — and the new
 * project keeps a `remixed_from` link, so the original author is credited by
 * the system instead of having to complain.
 */
export async function remixProject(projectId: string): Promise<{ ok: boolean; snippetId?: string }> {
  const session = await requireSession();
  const store = getStore();

  const project = visibleProject(projectId, session);
  if (!project || project.student_id === session.id) return { ok: false };

  const author = store.profiles.find((p) => p.id === project.student_id);
  const id = nextId("snp");

  store.snippets.push({
    id,
    student_id: session.id,
    title: `${project.title} — نسخة ${author ? `عن ${author.first_name}` : ""}`.trim().slice(0, 80),
    language: project.language,
    code: project.code,
    updated_at: new Date().toISOString(),
  });

  // Record the lineage now, keyed by the snippet, so publishing it later
  // credits the original author without the student having to declare it — and
  // without us trusting a `remixed_from` the client could simply assert.
  store.remixOrigins.set(id, project.id);

  if (project.student_id !== session.id) {
    store.notifications.push({
      id: nextId("ntf"),
      user_id: project.student_id,
      kind: "project_like",
      title_ar: "أحدهم بنى على مشروعك 🚀",
      title_en: "Someone built on your project 🚀",
      body_ar: `أخذ زميلك «${project.title}» ليطوّره. هذا أفضل إطراء في البرمجة.`,
      body_en: `A classmate took "${project.title}" to build on. That's the best compliment in programming.`,
      href: "/gallery",
      read: false,
      created_at: new Date().toISOString(),
    });
  }

  revalidatePath("/playground");
  return { ok: true, snippetId: id };
}

/** A teacher's pick for the class gallery. One per class at a time. */
export async function featureProject(projectId: string): Promise<{ ok: boolean }> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  const project = store.projects.find((p) => p.id === projectId);
  if (!project || project.school_id !== session.school_id || !project.published) return { ok: false };

  const wasFeatured = project.featured;

  // Scope the un-feature sweep to this school. Class ids are not globally
  // unique, and a project with `class_id: null` would otherwise clear the
  // featured flag on every school-wide project in the entire database.
  for (const other of store.projects) {
    if (other.school_id === project.school_id && other.class_id === project.class_id) {
      other.featured = false;
    }
  }

  project.featured = !wasFeatured;

  if (project.featured) {
    store.notifications.push({
      id: nextId("ntf"),
      user_id: project.student_id,
      kind: "project_like",
      title_ar: "مشروعك اختير من معلمك ⭐",
      title_en: "Your teacher featured your project ⭐",
      body_ar: `«${project.title}» صار مشروع الشعبة المميّز.`,
      body_en: `"${project.title}" is now the class's featured project.`,
      href: "/gallery",
      read: false,
      created_at: new Date().toISOString(),
    });
  }

  revalidatePath("/gallery");
  return { ok: true };
}

/**
 * A teacher's public note on a project.
 *
 * Teacher-only: it is the one comment surface that is moderated by definition,
 * because the person writing it is accountable for it in a way a classmate
 * isn't.
 */
export async function commentOnProject(projectId: string, body: string): Promise<{ ok: boolean }> {
  const session = await requireRole("teacher", "admin");
  const store = getStore();

  // Published work only. A draft is work a student deliberately hasn't shown
  // anyone; commenting on it — and notifying them about it — would be a
  // teacher reading over their shoulder.
  const project = store.projects.find((p) => p.id === projectId);
  if (!project || project.school_id !== session.school_id || !project.published) {
    return { ok: false };
  }

  const text = body.trim().slice(0, 400);
  if (!text) return { ok: false };

  store.projectComments.push({
    id: nextId("pc"),
    project_id: projectId,
    teacher_id: session.id,
    body: text,
    created_at: new Date().toISOString(),
  });

  const teacher = findProfile(session.id);
  store.notifications.push({
    id: nextId("ntf"),
    user_id: project.student_id,
    kind: "feedback",
    title_ar: "علّق معلمك على مشروعك ✍️",
    title_en: "Your teacher commented on your project ✍️",
    body_ar: `${teacher?.first_name ?? "معلمك"} كتب ملاحظة على «${project.title}».`,
    body_en: `${teacher?.first_name ?? "Your teacher"} left a note on "${project.title}".`,
    href: "/gallery",
    read: false,
    created_at: new Date().toISOString(),
  });

  revalidatePath("/gallery");
  return { ok: true };
}
