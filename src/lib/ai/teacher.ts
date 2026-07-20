import { callClaude } from "./claude";
import { lessonContext } from "./prompts";
import {
  challengeGeneratorSystemPrompt,
  classInsightsSystemPrompt,
  exerciseGeneratorSystemPrompt,
  parentMessageSystemPrompt,
  studentDiagnosisSystemPrompt,
} from "./prompts-teacher";
import { evaluateExercise } from "@/lib/exercise/checker";
import type {
  Challenge,
  ChallengeKind,
  ChallengePayload,
  Exercise,
  ExerciseCheck,
  ExerciseLanguage,
  Lang,
  Lesson,
} from "@/types";

/**
 * The teacher copilot.
 *
 * Everything a model produces here is **validated before a teacher sees it**,
 * and the validation is not cosmetic. A generated exercise check that is too
 * loose passes empty code; one that is too strict fails a correct answer and
 * the teacher fields thirty complaints on Monday morning. So we don't trust the
 * model's word for it — we *run* its checks against its own starter code and
 * its own sample solution, and throw away anything that doesn't behave.
 *
 * The failure mode we're protecting against is subtle: a plausible-looking
 * exercise that is quietly broken is worse than no exercise at all, because the
 * teacher will have assigned it before finding out.
 */

// ── Shared JSON helper ──────────────────────────────────────────────────────

/** Models occasionally wrap JSON in prose or a fence despite instructions. */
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

// ── Exercise generator ──────────────────────────────────────────────────────

export interface GeneratedExercise {
  exercise: Omit<Exercise, "id" | "lesson_id">;
  /** Kept out of the exercise itself — a student must never receive this. */
  sampleSolution: string;
  /** Checks we dropped, and why, so the teacher sees we didn't silently trim. */
  rejected: string[];
}

const LANGUAGES: ExerciseLanguage[] = ["html", "css", "javascript", "python"];

interface RawCheck {
  kind?: string;
  pattern?: string;
  label_ar?: string;
  label_en?: string;
  hint_ar?: string;
  hint_en?: string;
}

/**
 * Builds a complete auto-graded exercise from a teacher's plain-Arabic brief.
 *
 * Returns `null` rather than something half-usable: with no key, or on a
 * response that can't be trusted, the teacher gets an honest "couldn't generate
 * this" and their existing authored bank, which is a fine place to be.
 */
export async function generateExercise(
  brief: string,
  gradeLevel: number,
  lang: Lang,
): Promise<GeneratedExercise | null> {
  const raw = await callClaude({
    system: exerciseGeneratorSystemPrompt(lang),
    effort: "high",
    maxTokens: 3000,
    messages: [
      {
        role: "user",
        content: [
          `${lang === "ar" ? "وصف المعلّم" : "Teacher's brief"}: ${brief.slice(0, 600)}`,
          `${lang === "ar" ? "الصف" : "Grade"}: ${gradeLevel}`,
        ].join("\n"),
      },
    ],
  });

  const parsed = parseJson<Record<string, unknown>>(raw);
  if (!parsed) return null;

  const language = LANGUAGES.includes(parsed.language as ExerciseLanguage)
    ? (parsed.language as ExerciseLanguage)
    : "html";

  const starter = isText(parsed.starter_code) ? parsed.starter_code : "";
  const solution = isText(parsed.sample_solution) ? parsed.sample_solution : "";
  if (!starter || !solution) return null;

  if (
    !isText(parsed.title_ar) ||
    !isText(parsed.title_en) ||
    !isText(parsed.instructions_ar) ||
    !isText(parsed.instructions_en)
  ) {
    return null;
  }

  // ── Validate the checks by running them ──
  const rejected: string[] = [];
  const checks: ExerciseCheck[] = [];

  const rawChecks = Array.isArray(parsed.checks) ? (parsed.checks as RawCheck[]) : [];

  rawChecks.forEach((candidate, index) => {
    const kind = candidate.kind === "contains" ? "contains" : candidate.kind === "regex" ? "regex" : null;
    if (!kind || !isText(candidate.pattern)) {
      rejected.push(`#${index + 1}: shape`);
      return;
    }
    if (!isText(candidate.hint_ar) || !isText(candidate.hint_en)) {
      rejected.push(`#${index + 1}: hint`);
      return;
    }

    const check: ExerciseCheck = {
      id: `gc-${index + 1}`,
      kind,
      pattern: candidate.pattern,
      label_ar: isText(candidate.label_ar) ? candidate.label_ar : candidate.pattern,
      label_en: isText(candidate.label_en) ? candidate.label_en : candidate.pattern,
      hint_ar: candidate.hint_ar,
      hint_en: candidate.hint_en,
    };

    // A malformed regex would throw inside the grader on a student's machine.
    if (kind === "regex") {
      try {
        new RegExp(check.pattern, "i");
      } catch {
        rejected.push(`#${index + 1}: invalid regex`);
        return;
      }
    }

    // The two dry runs that matter. A check that passes the untouched starter
    // grades nothing; a check that fails the model's own correct solution would
    // fail a correct student.
    const onStarter = evaluateExercise(starter, [check]);
    if (onStarter.allPassed) {
      rejected.push(`#${index + 1}: passes the starter code`);
      return;
    }

    const onSolution = evaluateExercise(solution, [check]);
    if (!onSolution.allPassed) {
      rejected.push(`#${index + 1}: rejects a correct solution`);
      return;
    }

    checks.push(check);
  });

  // Fewer than two surviving checks isn't an exercise, it's a suggestion.
  if (checks.length < 2) return null;

  const hintsAr = Array.isArray(parsed.hints_ar) ? parsed.hints_ar.filter(isText) : [];
  const hintsEn = Array.isArray(parsed.hints_en) ? parsed.hints_en.filter(isText) : [];
  if (!hintsAr.length || !hintsEn.length) return null;

  const points = typeof parsed.points === "number" ? Math.max(10, Math.min(100, parsed.points)) : 30;

  return {
    exercise: {
      language,
      title_ar: parsed.title_ar,
      title_en: parsed.title_en,
      instructions_ar: parsed.instructions_ar,
      instructions_en: parsed.instructions_en,
      starter_code: starter,
      checks,
      hints_ar: hintsAr,
      hints_en: hintsEn,
      points,
    },
    sampleSolution: solution,
    rejected,
  };
}

// ── Challenge generator ─────────────────────────────────────────────────────

/**
 * Builds one interactive challenge. Each kind gets its own validation, because
 * each has a different way of being subtly wrong — a Parsons problem with no
 * distractor, a bug hunt pointing at a line that doesn't exist, a fill-blanks
 * template whose markers don't match its blanks.
 */
export async function generateChallenge(
  lesson: Lesson,
  kind: ChallengeKind,
  lang: Lang,
): Promise<Omit<Challenge, "id" | "created_by" | "class_id"> | null> {
  const raw = await callClaude({
    system: challengeGeneratorSystemPrompt(kind, lang),
    effort: "high",
    maxTokens: 2000,
    messages: [{ role: "user", content: lessonContext(lesson, lang) }],
  });

  const parsed = parseJson<Record<string, unknown>>(raw);
  if (!parsed) return null;

  if (
    !isText(parsed.title_ar) ||
    !isText(parsed.title_en) ||
    !isText(parsed.prompt_ar) ||
    !isText(parsed.prompt_en)
  ) {
    return null;
  }

  const payload = validatePayload(kind, parsed.data);
  if (!payload) return null;

  const language = lesson.exercise?.language ?? "html";

  return {
    lesson_id: lesson.id,
    kind,
    title_ar: parsed.title_ar,
    title_en: parsed.title_en,
    prompt_ar: parsed.prompt_ar,
    prompt_en: parsed.prompt_en,
    language,
    payload,
    skills: [],
    xp: kind === "parsons" ? 15 : 10,
    time_limit_seconds: kind === "bug_hunt" ? 60 : null,
  };
}

function validatePayload(kind: ChallengeKind, data: unknown): ChallengePayload | null {
  if (!data || typeof data !== "object") return null;
  const d = data as Record<string, unknown>;

  switch (kind) {
    case "parsons": {
      if (!Array.isArray(d.lines)) return null;

      const lines = d.lines
        .map((raw, i) => {
          const line = raw as Record<string, unknown>;
          if (!isText(line.code)) return null;
          return {
            id: `gl-${i + 1}`,
            code: line.code,
            // Clamped to the player's own maximum indent: a generated line deeper
            // than the UI can reach could never be matched, so 100% would be
            // unattainable on that challenge.
            indent: typeof line.indent === "number" ? Math.max(0, Math.min(3, line.indent)) : 0,
            distractor: line.distractor === true,
          };
        })
        .filter((l): l is NonNullable<typeof l> => l !== null);

      // Fewer than three real lines isn't an ordering problem, and with no
      // distractor a student can solve it by shape without reading the code.
      const real = lines.filter((l) => !l.distractor);
      if (real.length < 3 || lines.length === real.length) return null;

      return { kind: "parsons", data: { lines } };
    }

    case "predict_output": {
      const options = Array.isArray(d.options) ? d.options.filter(isText) : [];
      const correct = d.correct_index;
      if (
        !isText(d.code) ||
        options.length !== 4 ||
        typeof correct !== "number" ||
        correct < 0 ||
        correct >= options.length
      ) {
        return null;
      }
      if (!isText(d.explanation_ar) || !isText(d.explanation_en)) return null;

      // Duplicate options make more than one answer defensible.
      if (new Set(options.map((o) => o.trim())).size !== options.length) return null;

      return {
        kind: "predict_output",
        data: {
          code: d.code,
          options,
          correct_index: correct,
          explanation_ar: d.explanation_ar,
          explanation_en: d.explanation_en,
        },
      };
    }

    case "bug_hunt": {
      const lines = Array.isArray(d.lines) ? d.lines.filter(isText) : [];
      const buggy = d.buggy_line;
      // 1-based, and it must point at a line that exists.
      if (lines.length < 3 || typeof buggy !== "number" || buggy < 1 || buggy > lines.length) return null;
      if (!isText(d.why_ar) || !isText(d.why_en)) return null;
      if (!isText(d.fix_hint_ar) || !isText(d.fix_hint_en)) return null;

      return {
        kind: "bug_hunt",
        data: {
          lines,
          buggy_line: buggy,
          why_ar: d.why_ar,
          why_en: d.why_en,
          fix_hint_ar: d.fix_hint_ar,
          fix_hint_en: d.fix_hint_en,
        },
      };
    }

    case "fill_blanks": {
      if (!isText(d.template) || !Array.isArray(d.blanks)) return null;

      const blanks = d.blanks
        .map((raw) => {
          const blank = raw as Record<string, unknown>;
          const accepted = Array.isArray(blank.accepted) ? blank.accepted.filter(isText) : [];
          if (!isText(blank.id) || !accepted.length) return null;
          if (!isText(blank.hint_ar) || !isText(blank.hint_en)) return null;
          return { id: blank.id, accepted, hint_ar: blank.hint_ar, hint_en: blank.hint_en };
        })
        .filter((b): b is NonNullable<typeof b> => b !== null);

      if (!blanks.length) return null;

      // Every blank needs its marker in the template and vice versa, or the
      // player renders a hole nobody can fill — or silently drops one.
      // Markers and blanks must correspond exactly, in both directions and with
      // no repeats. Checking only "same count, every blank id appears" lets
      // `{{a}} {{z}}` with blanks [a, a] through: two markers, two blanks, both
      // ids present — and `{{z}}` then renders as a hole with no entry to fill,
      // no hint, and no way to score it.
      const markers = [...d.template.matchAll(/\{\{([^}]+)\}\}/g)].map((m) => m[1].trim());
      const blankIds = blanks.map((b) => b.id);

      if (new Set(markers).size !== markers.length) return null;
      if (new Set(blankIds).size !== blankIds.length) return null;
      if (markers.length !== blankIds.length) return null;
      if (!markers.every((m) => blankIds.includes(m))) return null;

      return { kind: "fill_blanks", data: { template: d.template, blanks } };
    }
  }

  return null;
}

// ── Insight features (free text) ────────────────────────────────────────────

export async function classInsights(context: string, lang: Lang): Promise<string | null> {
  return callClaude({
    system: classInsightsSystemPrompt(lang),
    effort: "high",
    maxTokens: 1200,
    messages: [{ role: "user", content: context }],
  });
}

export async function diagnoseStudent(context: string, lang: Lang): Promise<string | null> {
  return callClaude({
    system: studentDiagnosisSystemPrompt(lang),
    effort: "medium",
    maxTokens: 900,
    messages: [{ role: "user", content: context }],
  });
}

export async function draftParentMessage(context: string, lang: Lang): Promise<string | null> {
  return callClaude({
    system: parentMessageSystemPrompt(lang),
    effort: "medium",
    maxTokens: 700,
    messages: [{ role: "user", content: context }],
  });
}
