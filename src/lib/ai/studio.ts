import { callClaude, type ClaudeAttachment } from "./claude";
import {
  competitionGeneratorSystemPrompt,
  gradeProfile,
  lessonGeneratorSystemPrompt,
  quizFromSourceSystemPrompt,
} from "./prompts-studio";
import { evaluateExercise } from "@/lib/exercise/checker";
import type {
  Difficulty,
  ExerciseCheck,
  ExerciseLanguage,
  Lang,
  LessonStep,
  QuestionType,
  QuizQuestion,
} from "@/types";

/**
 * The content studio: whole lessons, quizzes and competitions, generated from a
 * teacher's brief and optionally from a file they uploaded.
 *
 * Same contract as the rest of the copilot — nothing reaches a teacher without
 * being validated, and generated *checks* are validated by being run, not by
 * being read. A lesson that looks plausible and grades wrongly is worse than no
 * lesson, because the teacher will have assigned it to thirty children before
 * anybody finds out.
 */

function parseJson<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start === -1 || end <= start) return null;
    return JSON.parse(raw.slice(start, end + 1)) as T;
  } catch {
    return null;
  }
}

const isText = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;

/** First user-perceived character, so a ZWJ emoji survives intact. */
function firstGrapheme(value: string): string {
  const segmenter =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
      : null;

  if (segmenter) {
    for (const { segment } of segmenter.segment(value)) return segment;
    return "📘";
  }
  return [...value][0] ?? "📘";
}
const LANGUAGES: ExerciseLanguage[] = ["html", "css", "javascript", "python"];

export interface StudioBrief {
  /** The teacher's own title. Optional — the model writes one if it's blank. */
  title?: string;
  topic: string;
  gradeLevel: number;
  lang: Lang;
  attachments?: ClaudeAttachment[];
}

function briefMessage(brief: StudioBrief): string {
  const { lang } = brief;
  return [
    brief.title?.trim()
      ? `${lang === "ar" ? "العنوان الذي اختاره المعلّم" : "The teacher's chosen title"}: ${brief.title.trim()}\n${
          lang === "ar"
            ? "استخدم هذا العنوان كما هو ما لم يكن مضلّلاً للمحتوى."
            : "Use this title as given unless it misdescribes the content."
        }`
      : "",
    `${lang === "ar" ? "الموضوع" : "Topic"}: ${brief.topic.trim()}`,
    gradeProfile(brief.gradeLevel, lang),
    brief.attachments?.length
      ? lang === "ar"
        ? "أُرفق ملف أعلاه — ابنِ على محتواه."
        : "A file is attached above — build on its content."
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}

// ── Shared check validation ─────────────────────────────────────────────────

interface RawCheck {
  kind?: string;
  pattern?: string;
  label_ar?: string;
  label_en?: string;
  hint_ar?: string;
  hint_en?: string;
}

export interface ValidatedChecks {
  checks: ExerciseCheck[];
  rejected: string[];
}

/**
 * Keeps only checks that behave: valid pattern, rejects the starter code, and
 * accepts the model's own sample solution. Shared by every generator that
 * produces graded work, so the guarantee is identical wherever it appears.
 */
function validateChecks(raw: unknown, starter: string, solution: string, prefix: string): ValidatedChecks {
  const rejected: string[] = [];
  const checks: ExerciseCheck[] = [];
  const candidates = Array.isArray(raw) ? (raw as RawCheck[]) : [];

  candidates.forEach((candidate, index) => {
    const kind = candidate.kind === "contains" ? "contains" : candidate.kind === "regex" ? "regex" : null;
    if (!kind || !isText(candidate.pattern) || !isText(candidate.hint_ar) || !isText(candidate.hint_en)) {
      rejected.push(`#${index + 1}: shape`);
      return;
    }

    const check: ExerciseCheck = {
      id: `${prefix}-${index + 1}`,
      kind,
      pattern: candidate.pattern,
      label_ar: isText(candidate.label_ar) ? candidate.label_ar : candidate.pattern,
      label_en: isText(candidate.label_en) ? candidate.label_en : candidate.pattern,
      hint_ar: candidate.hint_ar,
      hint_en: candidate.hint_en,
    };

    if (kind === "regex") {
      try {
        new RegExp(check.pattern, "i");
      } catch {
        rejected.push(`#${index + 1}: invalid regex`);
        return;
      }
    }

    if (evaluateExercise(starter, [check]).allPassed) {
      rejected.push(`#${index + 1}: passes the starter code`);
      return;
    }
    if (!evaluateExercise(solution, [check]).allPassed) {
      rejected.push(`#${index + 1}: rejects a correct solution`);
      return;
    }

    checks.push(check);
  });

  return { checks, rejected };
}

// ── Quiz question validation ────────────────────────────────────────────────

const QUESTION_TYPES: QuestionType[] = ["multiple_choice", "true_false", "code_understanding"];

/**
 * Bilingual quiz questions. Both option arrays must have the same length: they
 * are the *same* options in two languages, and a mismatch would mean a student
 * who flips the interface sees a different question with the same answer key.
 */
function validateQuestions(
  raw: unknown,
  quizId: string,
  rejected?: string[],
): Omit<QuizQuestion, "position">[] {
  if (!Array.isArray(raw)) return [];

  const out: Omit<QuizQuestion, "position">[] = [];
  const drop = (index: number, why: string) => rejected?.push(`Q#${index + 1}: ${why}`);

  raw.forEach((item, index) => {
    const q = item as Record<string, unknown>;
    const type = QUESTION_TYPES.includes(q.type as QuestionType) ? (q.type as QuestionType) : null;
    if (!type) return drop(index, "unknown type");

    if (!isText(q.prompt_ar) || !isText(q.prompt_en)) return drop(index, "missing prompt");
    if (!isText(q.explanation_ar) || !isText(q.explanation_en)) return drop(index, "missing explanation");

    const optionsAr = Array.isArray(q.options_ar) ? q.options_ar.filter(isText) : [];
    const optionsEn = Array.isArray(q.options_en) ? q.options_en.filter(isText) : [];
    const expected = type === "true_false" ? 2 : 4;

    if (optionsAr.length !== expected || optionsEn.length !== expected) return drop(index, "option count");

    const correct = q.correct_index;
    if (typeof correct !== "number" || !Number.isInteger(correct) || correct < 0 || correct >= expected) {
      return drop(index, "answer index out of range");
    }

    // Two identical options make more than one answer defensible — and that has
    // to hold in BOTH languages, since a student can flip the interface. A
    // duplicate on the English side only would hand exactly that student a
    // question with two right answers.
    if (new Set(optionsAr.map((o) => o.trim())).size !== optionsAr.length) return drop(index, "duplicate options (ar)");
    if (new Set(optionsEn.map((o) => o.trim())).size !== optionsEn.length) return drop(index, "duplicate options (en)");

    out.push({
      id: `${quizId}-q${index + 1}`,
      quiz_id: quizId,
      type,
      prompt_ar: q.prompt_ar,
      prompt_en: q.prompt_en,
      code_snippet: isText(q.code_snippet) ? q.code_snippet : null,
      options_ar: optionsAr,
      options_en: optionsEn,
      correct_index: correct,
      explanation_ar: q.explanation_ar,
      explanation_en: q.explanation_en,
      points: 10,
    });
  });

  return out;
}

// ── Whole lesson ────────────────────────────────────────────────────────────

export interface GeneratedLesson {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  icon: string;
  steps: Omit<LessonStep, "id" | "lesson_id" | "position">[];
  exercise: {
    language: ExerciseLanguage;
    titleAr: string;
    titleEn: string;
    instructionsAr: string;
    instructionsEn: string;
    starterCode: string;
    sampleSolution: string;
    points: number;
    checks: ExerciseCheck[];
    hintsAr: string[];
    hintsEn: string[];
  };
  questions: Omit<QuizQuestion, "position">[];
  /** Checks we ran and threw away, with the reason. Shown to the teacher. */
  rejected: string[];
}

export async function generateLesson(brief: StudioBrief): Promise<GeneratedLesson | null> {
  const raw = await callClaude({
    system: lessonGeneratorSystemPrompt(brief.lang),
    effort: "high",
    maxTokens: 8000,
    attachments: brief.attachments,
    messages: [{ role: "user", content: briefMessage(brief) }],
  });

  const parsed = parseJson<Record<string, unknown>>(raw);
  if (!parsed) return null;

  const ex = parsed.exercise as Record<string, unknown> | undefined;
  const example = parsed.example as Record<string, unknown> | undefined;
  if (!ex || !example) return null;

  const starter = isText(ex.starter_code) ? ex.starter_code : "";
  const solution = isText(ex.sample_solution) ? ex.sample_solution : "";
  if (!starter || !solution) return null;

  if (
    !isText(parsed.title_ar) ||
    !isText(parsed.title_en) ||
    !isText(parsed.description_ar) ||
    !isText(parsed.description_en)
  ) {
    return null;
  }

  // Teaching steps, then the worked example as the last content step before the
  // exercise — the order a lesson is actually taught in.
  const rawSteps = Array.isArray(parsed.steps) ? parsed.steps : [];
  const steps: Omit<LessonStep, "id" | "lesson_id" | "position">[] = [];

  for (const item of rawSteps) {
    const step = item as Record<string, unknown>;
    if (!isText(step.title_ar) || !isText(step.title_en)) continue;
    if (!isText(step.body_ar) || !isText(step.body_en)) continue;
    steps.push({
      type: "content",
      title_ar: step.title_ar,
      title_en: step.title_en,
      body_ar: step.body_ar,
      body_en: step.body_en,
      example_code: null,
      example_language: null,
    });
  }

  if (!steps.length) return null;

  const language = LANGUAGES.includes(ex.language as ExerciseLanguage)
    ? (ex.language as ExerciseLanguage)
    : "html";

  if (isText(example.title_ar) && isText(example.title_en) && isText(example.code)) {
    steps.push({
      type: "example",
      title_ar: example.title_ar,
      title_en: example.title_en,
      body_ar: isText(example.body_ar) ? example.body_ar : "",
      body_en: isText(example.body_en) ? example.body_en : "",
      example_code: example.code,
      example_language: language,
    });
  }

  const { checks, rejected } = validateChecks(ex.checks, starter, solution, "lc");
  // Fewer than two surviving checks isn't an exercise, it's a suggestion.
  if (checks.length < 2) return null;

  if (!isText(ex.title_ar) || !isText(ex.title_en)) return null;
  if (!isText(ex.instructions_ar) || !isText(ex.instructions_en)) return null;

  const hintsAr = Array.isArray(ex.hints_ar) ? ex.hints_ar.filter(isText) : [];
  const hintsEn = Array.isArray(ex.hints_en) ? ex.hints_en.filter(isText) : [];
  if (!hintsAr.length || !hintsEn.length) return null;

  // Dropped questions go into the same `rejected` list the teacher already
  // reads for checks. Silently degrading a five-question quiz to two — or to
  // none — with no signal is how a teacher discovers the problem in class.
  const questions = validateQuestions(parsed.quiz, "gq", rejected);

  return {
    titleAr: parsed.title_ar,
    titleEn: parsed.title_en,
    descriptionAr: parsed.description_ar,
    descriptionEn: parsed.description_en,
    difficulty: parsed.difficulty === "intermediate" ? "intermediate" : "beginner",
    estimatedMinutes:
      typeof parsed.estimated_minutes === "number"
        ? Math.max(15, Math.min(90, Math.round(parsed.estimated_minutes)))
        : 40,
    // One emoji, or a book. A long string here would break the card layout.
    // Segment rather than split by codepoint: a family or profession emoji is
    // several codepoints joined by ZWJ, and taking [0] renders half of it.
    icon: isText(parsed.icon) ? firstGrapheme(parsed.icon.trim()) : "📘",
    steps,
    exercise: {
      language,
      titleAr: ex.title_ar,
      titleEn: ex.title_en,
      instructionsAr: ex.instructions_ar,
      instructionsEn: ex.instructions_en,
      starterCode: starter,
      sampleSolution: solution,
      points: typeof ex.points === "number" ? Math.max(10, Math.min(100, ex.points)) : 30,
      checks,
      hintsAr,
      hintsEn,
    },
    questions,
    rejected,
  };
}

// ── Quiz from an uploaded source ────────────────────────────────────────────

export interface GeneratedQuizDraft {
  titleAr: string;
  titleEn: string;
  questions: Omit<QuizQuestion, "position">[];
}

export async function generateQuizFromSource(brief: StudioBrief): Promise<GeneratedQuizDraft | null> {
  const raw = await callClaude({
    system: quizFromSourceSystemPrompt(brief.lang),
    effort: "high",
    maxTokens: 4000,
    attachments: brief.attachments,
    messages: [
      {
        role: "user",
        content: `${briefMessage(brief)}\n\n${
          brief.lang === "ar" ? "اكتب 5 أسئلة." : "Write 5 questions."
        }`,
      },
    ],
  });

  const parsed = parseJson<Record<string, unknown>>(raw);
  if (!parsed) return null;

  const questions = validateQuestions(parsed.questions, "gq");
  if (!questions.length) return null;

  return {
    titleAr: isText(parsed.title_ar) ? parsed.title_ar : brief.title?.trim() || brief.topic.slice(0, 60),
    titleEn: isText(parsed.title_en) ? parsed.title_en : brief.topic.slice(0, 60),
    questions,
  };
}

// ── Competition ─────────────────────────────────────────────────────────────

export interface GeneratedCompetition {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  language: ExerciseLanguage;
  starterCode: string;
  sampleSolution: string;
  basePoints: number;
  checks: ExerciseCheck[];
  rejected: string[];
}

export async function generateCompetition(brief: StudioBrief): Promise<GeneratedCompetition | null> {
  const raw = await callClaude({
    system: competitionGeneratorSystemPrompt(brief.lang),
    effort: "high",
    maxTokens: 3000,
    attachments: brief.attachments,
    messages: [{ role: "user", content: briefMessage(brief) }],
  });

  const parsed = parseJson<Record<string, unknown>>(raw);
  if (!parsed) return null;

  const starter = isText(parsed.starter_code) ? parsed.starter_code : "";
  const solution = isText(parsed.sample_solution) ? parsed.sample_solution : "";
  if (!starter || !solution) return null;

  if (
    !isText(parsed.title_ar) ||
    !isText(parsed.title_en) ||
    !isText(parsed.description_ar) ||
    !isText(parsed.description_en)
  ) {
    return null;
  }

  const { checks, rejected } = validateChecks(parsed.checks, starter, solution, "cc");
  if (checks.length < 2) return null;

  return {
    titleAr: parsed.title_ar,
    titleEn: parsed.title_en,
    descriptionAr: parsed.description_ar,
    descriptionEn: parsed.description_en,
    language: LANGUAGES.includes(parsed.language as ExerciseLanguage)
      ? (parsed.language as ExerciseLanguage)
      : "html",
    starterCode: starter,
    sampleSolution: solution,
    basePoints:
      typeof parsed.base_points === "number" ? Math.max(50, Math.min(300, parsed.base_points)) : 100,
    checks,
    rejected,
  };
}
