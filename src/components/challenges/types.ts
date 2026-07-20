import type { ChallengeKind, ExerciseLanguage } from "@/types";

/**
 * What the browser is allowed to know about a challenge.
 *
 * The seeded `ChallengePayload` carries its own solution — correct indents,
 * which line is a distractor, the buggy line number, the accepted spellings.
 * The player needs none of that to render, so the pages here build these
 * stripped views on the server and never ship the answer key. Grading already
 * happens server-side; this closes the other half of the loop, where a student
 * with devtools open reads the solution out of the RSC payload instead.
 *
 * The one deliberate leak is `indented`: the Parsons player has to know whether
 * to show depth controls at all, and "this puzzle involves indentation" is not
 * the answer to it.
 */
export type PlayerPayload =
  | { kind: "parsons"; lines: { id: string; code: string }[]; indented: boolean }
  | { kind: "predict_output"; code: string; options: string[] }
  | { kind: "bug_hunt"; lines: string[] }
  | { kind: "fill_blanks"; template: string; blanks: { id: string; hintAr: string; hintEn: string }[] };

/** One challenge as the player screen sees it. */
export interface ChallengeView {
  id: string;
  kind: ChallengeKind;
  titleAr: string;
  titleEn: string;
  promptAr: string;
  promptEn: string;
  language: ExerciseLanguage;
  xp: number;
  timeLimitSeconds: number | null;
  lessonTitleAr: string;
  lessonTitleEn: string;
  payload: PlayerPayload;
}

/** One challenge as the arcade grid sees it. Best result, no payload at all. */
export interface ArcadeCard {
  id: string;
  kind: ChallengeKind;
  titleAr: string;
  titleEn: string;
  xp: number;
  lessonId: string;
  lessonTitleAr: string;
  lessonTitleEn: string;
  /** Null when never attempted. */
  bestAccuracy: number | null;
  /** A fully correct attempt exists — the card's proudest state. */
  mastered: boolean;
}
