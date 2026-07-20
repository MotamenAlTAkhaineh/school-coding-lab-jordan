import { requireRole } from "@/lib/auth/session";
import { ReviewDeck } from "@/components/review/ReviewDeck";
import { listDueReviewCards } from "@/lib/data/queries";
import { answerReviewCard } from "@/lib/data/actions-v03";

/**
 * The deck is capped rather than exhaustive: a student who missed thirty
 * questions last term should meet ten of them today, not abandon the screen.
 */
const DECK_SIZE = 10;

export default async function ReviewPage() {
  const session = await requireRole("student");

  return (
    <ReviewDeck cards={listDueReviewCards(session.id, DECK_SIZE)} answerCard={answerReviewCard} />
  );
}
