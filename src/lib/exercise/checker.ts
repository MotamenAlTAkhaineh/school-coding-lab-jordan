import type { ExerciseCheck } from "@/types";

/**
 * Exercise grading for the MVP.
 *
 * We deliberately do NOT execute student code on a server. Every check is a
 * text assertion against the source: "does it contain an <h1>?", "does it set a
 * color?", "does it declare a function?". That is enough to grade the grade-5
 * to grade-10 curriculum honestly, and it means an exercise can never run code
 * anywhere except inside the student's own sandboxed iframe.
 *
 * The trade-off is real and worth naming: a student could pass by typing the
 * required tag without understanding it. The quiz — which asks *why* — is what
 * catches that, which is why every lesson ships with both.
 */

/** Strips comments so a requirement mentioned in a comment doesn't count as met. */
function stripComments(code: string): string {
  return code
    .replace(/<!--[\s\S]*?-->/g, "") // HTML
    .replace(/\/\*[\s\S]*?\*\//g, "") // CSS + JS block
    .replace(/(^|[^:])\/\/.*$/gm, "$1"); // JS line (but not the // in a URL)
}

export function runCheck(code: string, check: ExerciseCheck): boolean {
  const source = stripComments(code);

  if (check.kind === "contains") {
    return source.toLowerCase().includes(check.pattern.toLowerCase());
  }

  try {
    return new RegExp(check.pattern, "i").test(source);
  } catch {
    // A malformed pattern must never crash a student's page — fail the check
    // loudly in the console instead.
    console.error(`Invalid check pattern on ${check.id}: ${check.pattern}`);
    return false;
  }
}

export interface CheckResult {
  check: ExerciseCheck;
  passed: boolean;
}

export interface ExerciseResult {
  results: CheckResult[];
  passedCount: number;
  totalCount: number;
  allPassed: boolean;
  /** The first failing check — the one whose hint we surface first. */
  firstFailure: ExerciseCheck | null;
}

export function evaluateExercise(code: string, checks: ExerciseCheck[]): ExerciseResult {
  const results = checks.map((check) => ({ check, passed: runCheck(code, check) }));
  const passedCount = results.filter((r) => r.passed).length;

  return {
    results,
    passedCount,
    totalCount: checks.length,
    allPassed: passedCount === checks.length && checks.length > 0,
    firstFailure: results.find((r) => !r.passed)?.check ?? null,
  };
}
