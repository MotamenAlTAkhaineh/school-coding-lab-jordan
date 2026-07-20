import type { Challenge, ChallengePayload } from "@/types";

/**
 * Grading for the four challenge types.
 *
 * Two rules run through all of it:
 *
 * **Partial credit is the point.** Seven of eight Parsons lines in the right
 * place is not a zero — it is nearly right, and a student who is told "wrong"
 * learns nothing from it. Every type here returns an accuracy percentage, and
 * the UI reports what was close rather than what failed.
 *
 * **The answer never reaches the browser.** The player posts what the student
 * did; this module runs on the server and decides. The client can shuffle and
 * animate all it likes, but it is never told the solution, so a curious student
 * with devtools finds nothing to read.
 */

export interface ChallengeResult {
  correct: boolean;
  /** 0–100. */
  accuracy: number;
  /**
   * How many slots the student was actually asked to fill: real Parsons lines,
   * or blanks. The result screen needs this as its denominator and cannot work
   * it out itself — `detail` also carries an entry per distractor, and the
   * client is never told which lines those are.
   */
  slots: number;
  /**
   * Which parts were right, keyed by the id the player uses (line id, blank id,
   * or "answer"). Lets the UI mark up the student's own attempt in place.
   */
  detail: Record<string, boolean>;
}

/** What the player posts back, per kind. */
export type ChallengeSubmission =
  /** Line ids in the order the student arranged them, with chosen indents. */
  | { kind: "parsons"; order: { id: string; indent: number }[] }
  | { kind: "predict_output"; choice: number }
  | { kind: "bug_hunt"; line: number }
  | { kind: "fill_blanks"; answers: Record<string, string> };

const clampPercent = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

export function gradeChallenge(challenge: Challenge, submission: ChallengeSubmission): ChallengeResult {
  const payload: ChallengePayload = challenge.payload;

  // A submission of the wrong shape is a bug or a forged request, not an
  // attempt. Score it zero rather than guessing what was meant.
  if (payload.kind !== submission.kind) {
    return { correct: false, accuracy: 0, slots: 0, detail: {} };
  }

  switch (payload.kind) {
    case "parsons": {
      if (submission.kind !== "parsons") break;

      const expected = payload.data.lines.filter((l) => !l.distractor);
      const distractorIds = new Set(payload.data.lines.filter((l) => l.distractor).map((l) => l.id));

      const detail: Record<string, boolean> = {};

      // Every distractor left in the answer is a real error — the whole reason
      // distractors exist — so each one costs.
      const submittedDistractors = submission.order.filter((s) => distractorIds.has(s.id));
      for (const item of submittedDistractors) detail[item.id] = false;

      // Compare the student's *real* lines positionally, with distractors taken
      // out of the sequence first.
      //
      // Grading the raw submission by absolute index would mean a single
      // distractor dropped at the top shifts every correct line by one and
      // scores zero — a student one removal away from perfect told they got
      // nothing right. That is exactly the outcome this module exists to
      // prevent, so the distractor is priced as the one mistake it is rather
      // than allowed to poison every line after it.
      const realOrder = submission.order.filter((s) => !distractorIds.has(s.id));

      // A line is right when it sits at the right position AND the right depth.
      // Splitting those would let a student "pass" Python with flat
      // indentation, which is precisely the misconception this catches.
      let rightPlaces = 0;
      expected.forEach((line, index) => {
        const at = realOrder[index];
        const ok = at?.id === line.id && at.indent === line.indent;
        detail[line.id] = ok;
        if (ok) rightPlaces += 1;
      });

      const accuracy = clampPercent(
        (rightPlaces / Math.max(1, expected.length)) * 100 - submittedDistractors.length * 15,
      );

      return {
        correct: rightPlaces === expected.length && submittedDistractors.length === 0,
        accuracy,
        slots: expected.length,
        detail,
      };
    }

    case "predict_output": {
      if (submission.kind !== "predict_output") break;
      const correct = submission.choice === payload.data.correct_index;
      // Prediction is all-or-nothing: you either had the model in your head or
      // you didn't, and a partial score here would be flattery.
      return { correct, accuracy: correct ? 100 : 0, slots: 1, detail: { answer: correct } };
    }

    case "bug_hunt": {
      if (submission.kind !== "bug_hunt") break;
      const correct = submission.line === payload.data.buggy_line;
      return { correct, accuracy: correct ? 100 : 0, slots: 1, detail: { answer: correct } };
    }

    case "fill_blanks": {
      if (submission.kind !== "fill_blanks") break;

      const detail: Record<string, boolean> = {};
      let right = 0;

      for (const blank of payload.data.blanks) {
        const given = (submission.answers[blank.id] ?? "").trim().toLowerCase();
        // Accept any authored spelling, and ignore case and stray whitespace:
        // this tests whether they know the concept, not whether they can type.
        const ok = given.length > 0 && blank.accepted.some((a) => a.trim().toLowerCase() === given);
        detail[blank.id] = ok;
        if (ok) right += 1;
      }

      const total = payload.data.blanks.length;
      return {
        correct: right === total,
        accuracy: clampPercent((right / Math.max(1, total)) * 100),
        slots: total,
        detail,
      };
    }
  }

  return { correct: false, accuracy: 0, slots: 0, detail: {} };
}

/**
 * What one attempt is *worth*, before anything already banked is deducted.
 *
 * Deliberately gentle: full marks for a correct answer, a real share for a
 * near-miss, and never zero for trying. A student who reorders seven of eight
 * lines and walks away with nothing learns that attempting isn't worth it —
 * the opposite of what a practice screen should teach.
 *
 * There is no speed bonus. Rewarding speed would push students to guess, and on
 * `predict_output` — where the whole exercise is thinking before acting — that
 * would defeat the task outright.
 */
export function challengeAttemptValue(challenge: Challenge, result: ChallengeResult): number {
  if (result.correct) return challenge.xp;
  return Math.round(challenge.xp * (result.accuracy / 100) * 0.5);
}

/**
 * What to actually award, given what this student has already earned here.
 *
 * Paying `challengeAttemptValue` on every attempt would make partial credit
 * farmable: submit the same 80%-correct arrangement ten times, collect ten
 * payouts. Paying only on the very first attempt would be worse in the other
 * direction — it would mean a student who comes back a week later and finally
 * nails it gets nothing for it.
 *
 * So a challenge pays out at most its face value in total, and each attempt
 * settles the difference. Repeating your best result earns zero; beating it
 * earns exactly the improvement. Replay is free, and improvement is paid.
 */
export function challengeXp(
  challenge: Challenge,
  result: ChallengeResult,
  alreadyEarned: number,
): number {
  return Math.max(0, challengeAttemptValue(challenge, result) - Math.max(0, alreadyEarned));
}

/**
 * Deterministic shuffle for the Parsons player.
 *
 * Seeded by the challenge id so the scramble is identical for every student and
 * on every reload: a student who refreshes to get an easier arrangement finds
 * the same one, and two students at neighbouring machines see the same puzzle.
 * (`Math.random` here would also break server rendering.)
 */
export function shuffleForChallenge<T>(items: T[], seed: string): T[] {
  let state = 0;
  for (let i = 0; i < seed.length; i += 1) {
    state = (state * 31 + seed.charCodeAt(i)) % 2147483647;
  }

  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    state = (state * 1103515245 + 12345) % 2147483647;
    const j = state % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
