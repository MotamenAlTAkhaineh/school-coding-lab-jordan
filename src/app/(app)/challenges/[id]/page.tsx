import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { ChallengePlayer } from "@/components/challenges/ChallengePlayer";
import type { ChallengeView, PlayerPayload } from "@/components/challenges/types";
import { listChallengesForStudent } from "@/lib/data/queries";
import { shuffleForChallenge } from "@/lib/exercise/challenge";
import { submitChallenge } from "@/lib/data/actions-v04";
import type { Challenge } from "@/types";

/**
 * Strips a challenge down to what the player needs to draw it.
 *
 * The stored payload is an answer key: correct indents, which line is a
 * distractor, the buggy line number, every accepted spelling, the explanation.
 * The player needs none of it — grading is a server action — so none of it is
 * serialised into the page. What remains is the scrambled lines, the options,
 * the numbered code and the holes.
 *
 * The one thing that survives from the Parsons answer is whether the puzzle
 * involves indentation at all, because the player has to decide whether to show
 * depth controls. "This puzzle has nesting in it" is not the solution to it.
 */
function toPlayerPayload(challenge: Challenge): PlayerPayload {
  switch (challenge.payload.kind) {
    case "parsons": {
      const lines = challenge.payload.data.lines;
      return {
        kind: "parsons",
        // Seeded by the challenge id: refreshing never rerolls the scramble, and
        // two students side by side are solving the same puzzle.
        lines: shuffleForChallenge(
          lines.map((line) => ({ id: line.id, code: line.code })),
          challenge.id,
        ),
        indented: lines.some((line) => line.indent > 0),
      };
    }

    case "predict_output":
      return {
        kind: "predict_output",
        code: challenge.payload.data.code,
        options: challenge.payload.data.options,
      };

    case "bug_hunt":
      return { kind: "bug_hunt", lines: challenge.payload.data.lines };

    case "fill_blanks":
      return {
        kind: "fill_blanks",
        template: challenge.payload.data.template,
        blanks: challenge.payload.data.blanks.map((blank) => ({
          id: blank.id,
          hintAr: blank.hint_ar,
          hintEn: blank.hint_en,
        })),
      };
  }
}

export default async function ChallengePage({ params }: { params: Promise<{ id: string }> }) {
  // Staff get in too, not just students.
  //
  // A teacher who generates a challenge in /copilot is told to go and look at
  // it — and being bounced to their dashboard instead would make that link a
  // lie. More to the point, nobody should assign a task to thirty children
  // without being able to try it first. `listChallengesForStudent` degrades
  // correctly for a viewer with no class: every lesson reads as unlocked, and
  // there are simply no attempts to show.
  const session = await requireSession();
  const { id } = await params;

  // Resolved through the student's own list rather than `findChallenge`, so a
  // challenge belonging to a locked lesson — or to another teacher's class — is
  // a 404 here exactly as it is absent from the arcade. Typing the URL is not a
  // way around a teacher's pacing.
  const all = listChallengesForStudent(session);
  const index = all.findIndex((card) => card.challenge.id === id);
  if (index === -1) notFound();

  const card = all[index];
  const next = all[index + 1] ?? null;

  const view: ChallengeView = {
    id: card.challenge.id,
    kind: card.challenge.kind,
    titleAr: card.challenge.title_ar,
    titleEn: card.challenge.title_en,
    promptAr: card.challenge.prompt_ar,
    promptEn: card.challenge.prompt_en,
    language: card.challenge.language,
    xp: card.challenge.xp,
    timeLimitSeconds: card.challenge.time_limit_seconds,
    lessonTitleAr: card.lessonTitleAr,
    lessonTitleEn: card.lessonTitleEn,
    payload: toPlayerPayload(card.challenge),
  };

  return (
    <ChallengePlayer
      challenge={view}
      next={
        next
          ? {
              id: next.challenge.id,
              titleAr: next.challenge.title_ar,
              titleEn: next.challenge.title_en,
            }
          : null
      }
      submitChallenge={submitChallenge}
    />
  );
}
