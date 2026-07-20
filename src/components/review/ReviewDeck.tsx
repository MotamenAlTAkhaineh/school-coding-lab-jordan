"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card } from "@/components/ui";
import { Confetti } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import { nextReviewSchedule, type ReviewCard } from "@/lib/data/queries";
import type { ReviewItem } from "@/types";
import { ReviewCardView } from "./ReviewCardView";

/** Arabic counts one, two, a few (3–10) and many differently. */
function countKey(n: number): "one" | "two" | "few" | "many" {
  if (n === 1) return "one";
  if (n === 2) return "two";
  if (n >= 3 && n <= 10) return "few";
  return "many";
}

/**
 * Turns the shared scheduler's answer into a phrase. The arithmetic itself is
 * `nextReviewSchedule` in queries.ts, imported rather than reimplemented — the
 * "back in four days" promise is the only reward this screen gives, so it must
 * not be able to disagree with what the server actually wrote.
 */
function scheduleKey(item: ReviewItem, correct: boolean): { key: string; days: number } {
  const { retired, intervalDays } = nextReviewSchedule(item, correct);

  if (retired) return { key: "review.schedule.retired", days: 0 };
  if (!correct) return { key: "review.schedule.tomorrow", days: 1 };
  if (intervalDays === 2) return { key: "review.schedule.two", days: intervalDays };
  return {
    key: intervalDays > 10 ? "review.schedule.daysMany" : "review.schedule.days",
    days: intervalDays,
  };
}

/**
 * The deck: one card at a time, and a counter that only ever goes down.
 *
 * There is no score anywhere in here on purpose. The student arrived because
 * they missed these questions; showing them a percentage would just be the
 * quiz result a second time. The shrinking deck is the whole progress signal.
 */
export function ReviewDeck({
  cards,
  answerCard,
}: {
  cards: ReviewCard[];
  answerCard: (itemId: string, correct: boolean) => Promise<{ remaining: number }>;
}) {
  const { t, dir } = useI18n();
  const Next = dir === "rtl" ? ArrowLeft : ArrowRight;

  /**
   * The deck is frozen at mount, and this is load-bearing.
   *
   * `answerCard` is a server action that revalidates /review, so the `cards`
   * prop shrinks by one every time the student answers — the card they just
   * did is either retired or rescheduled past its due date. `index` is local
   * and doesn't move with it, so reading `cards[index]` live would skip a card
   * on every single answer: a deck of ten would show five.
   *
   * A deck is "the cards that were due when I opened this", which is also what
   * the counter promises. Freezing it is the honest model, not a workaround.
   */
  const [deck] = useState(cards);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);

  const card = deck[index];
  const remaining = deck.length - index;
  const isLast = index === deck.length - 1;

  const select = useCallback(
    (choice: number) => {
      if (revealed || !card) return;
      setSelected(choice);
      setRevealed(true);

      // Fire-and-forget: the reschedule is already reflected optimistically in
      // the message under the card, and a failed write costs the student nothing.
      void answerCard(card.item.id, choice === card.question.correct_index).catch(() => {});
    },
    [answerCard, card, revealed],
  );

  const advance = useCallback(() => {
    if (!revealed) return;
    if (isLast) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRevealed(false);
  }, [isLast, revealed]);

  // Lab keyboards beat lab mice: 1–4 answers, Enter moves on.
  useEffect(() => {
    if (done || !card) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Enter") {
        event.preventDefault();
        advance();
        return;
      }
      const digit = Number(event.key);
      if (Number.isInteger(digit) && digit >= 1 && digit <= card.question.options_ar.length) {
        event.preventDefault();
        select(digit - 1);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, card, done, select]);

  if (deck.length === 0) return <EmptyDeck />;
  if (done || !card) return <DeckComplete reviewed={deck.length} />;

  const schedule = revealed
    ? (() => {
        const { key, days } = scheduleKey(card.item, selected === card.question.correct_index);
        return t(key, { days });
      })()
    : null;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">{t("review.title")}</h1>
            <p className="text-sm text-slate-500">{t("review.subtitle")}</p>
          </div>
        </div>

        {/* A bar that empties rather than fills — the deck getting smaller is the point. */}
        <div className="mt-4 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-violet-500 transition-all duration-500"
              style={{ width: `${(remaining / deck.length) * 100}%` }}
            />
          </div>
          <span className="shrink-0 text-sm font-semibold text-violet-700">
            {t(`review.remaining.${countKey(remaining)}`, { count: remaining })}
          </span>
        </div>
      </div>

      <ReviewCardView
        card={card}
        selected={selected}
        revealed={revealed}
        schedule={schedule}
        onSelect={select}
      />

      <div className="flex items-center justify-between gap-3">
        <p className={cn("text-xs text-slate-400", !revealed && "invisible")}>{t("review.hint.enter")}</p>

        <button onClick={advance} disabled={!revealed} className="btn-primary">
          {isLast ? t("review.finish") : t("review.next")}
          <Next className="h-4 w-4" />
        </button>
      </div>

      {/* Dots track position without ever labelling a card as missed. */}
      <div className="flex justify-center gap-1.5">
        {deck.map((c, i) => (
          <span
            key={c.item.id}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? "w-6 bg-violet-500" : i < index ? "w-2 bg-violet-200" : "w-2 bg-slate-200",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function DeckComplete({ reviewed }: { reviewed: number }) {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Confetti />

      <div className="rounded-2xl bg-gradient-to-l from-violet-500 to-brand-600 p-8 text-center text-white shadow-lift">
        <span className="text-5xl">🎉</span>
        <h1 className="mt-3 text-2xl font-bold">{t("review.done.title")}</h1>
        <p className="mt-2 text-lg opacity-90">
          {t(`review.done.count.${countKey(reviewed)}`, { count: reviewed })}
        </p>
        <p className="mt-3 text-sm leading-relaxed opacity-80">{t("review.done.body")}</p>
      </div>

      <div className="flex justify-center">
        <Link href="/student" className="btn-primary">
          {t("review.done.back")}
        </Link>
      </div>
    </div>
  );
}

/** Nothing due is a good day — so it explains how cards get here instead of apologising. */
function EmptyDeck() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <Card className="text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
          <Sun className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-xl font-bold text-slate-900">{t("review.empty.title")}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{t("review.empty.body")}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("review.empty.how")}</p>
      </Card>

      <div className="flex justify-center">
        <Link href="/student" className="btn-secondary">
          {t("review.empty.back")}
        </Link>
      </div>
    </div>
  );
}
