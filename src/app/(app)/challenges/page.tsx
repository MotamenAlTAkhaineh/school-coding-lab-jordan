import { requireSession } from "@/lib/auth/session";
import { ChallengeArcade } from "@/components/challenges/ChallengeArcade";
import type { ArcadeCard } from "@/components/challenges/types";
import { challengeXpTotal, listChallengesForStudent } from "@/lib/data/queries";

/**
 * The arcade.
 *
 * Student-only by design. A teacher's view of the same material is the
 * challenge generator and the mastery map, not a wall of puzzles with someone
 * else's best scores on it.
 *
 * Note what this hands the client: title, kind, XP, and the student's own best
 * accuracy. The payloads — with their correct orders, buggy line numbers and
 * accepted spellings — stay on the server, because a grid of twelve cards would
 * otherwise ship the answers to all twelve challenges before one is opened.
 */
export default async function ChallengesPage() {
  // Staff get in too, not just students.
  //
  // A teacher who generates a challenge in /copilot is told to go and look at
  // it — and being bounced to their dashboard instead would make that link a
  // lie. More to the point, nobody should assign a task to thirty children
  // without being able to try it first. `listChallengesForStudent` degrades
  // correctly for a viewer with no class: every lesson reads as unlocked, and
  // there are simply no attempts to show.
  const session = await requireSession();

  const cards: ArcadeCard[] = listChallengesForStudent(session).map((card) => ({
    id: card.challenge.id,
    kind: card.challenge.kind,
    titleAr: card.challenge.title_ar,
    titleEn: card.challenge.title_en,
    xp: card.challenge.xp,
    lessonId: card.challenge.lesson_id,
    lessonTitleAr: card.lessonTitleAr,
    lessonTitleEn: card.lessonTitleEn,
    bestAccuracy: card.best?.accuracy ?? null,
    mastered: card.best?.correct ?? false,
  }));

  return <ChallengeArcade cards={cards} totalXp={challengeXpTotal(session.id)} />;
}
