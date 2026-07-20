/**
 * Smart Review (`/review`) — the spaced-repetition deck.
 *
 * The wording here carries the feature. A student only lands on this screen
 * because they missed something, so nothing on it may read as a verdict: no
 * score, no "wrong", no running tally of failures. A missed card is the reason
 * the deck exists, and a correct card buys a longer gap before it returns —
 * that gap is the reward we show instead of points.
 */
export const reviewDict = {
  ar: {
    "review.title": "المراجعة الذكية",
    "review.subtitle": "أسئلة التبست عليك سابقاً، تعود إليك في وقتها المناسب.",

    // Arabic counts three ways past the singular, so the deck size gets four keys.
    "review.remaining.one": "بقيت بطاقة واحدة",
    "review.remaining.two": "بقيت بطاقتان",
    "review.remaining.few": "بقيت {count} بطاقات",
    "review.remaining.many": "بقيت {count} بطاقة",

    "review.from": "من اختبار",
    "review.hint.keys": "اختر إجابتك، أو اضغط رقم الخيار على لوحة المفاتيح.",
    "review.hint.enter": "اضغط Enter للمتابعة",

    "review.correct.title": "أحسنت — ثبّتّها 👏",
    "review.miss.title": "هذه هي الفائدة — الآن عرفتها 💡",
    "review.miss.body": "السؤال الذي التبس عليك مرة واحدة هو أفضل سؤال تتعلم منه.",
    "review.yourPick": "ما اخترته",
    "review.answer": "الإجابة الصحيحة",
    "review.explanation": "الشرح",

    "review.schedule.tomorrow": "سنعيدها عليك غداً.",
    "review.schedule.two": "سنراجعها بعد يومين.",
    "review.schedule.days": "سنراجعها بعد {days} أيام.",
    "review.schedule.daysMany": "سنراجعها بعد {days} يوماً.",
    "review.schedule.retired": "أتقنتها — خرجت من مجموعة المراجعة.",

    "review.next": "البطاقة التالية",
    "review.finish": "أنهِ المراجعة",

    "review.done.title": "أنهيت مراجعة اليوم 🎉",
    "review.done.count.one": "راجعت بطاقة واحدة اليوم.",
    "review.done.count.two": "راجعت بطاقتين اليوم.",
    "review.done.count.few": "راجعت {count} بطاقات اليوم.",
    "review.done.count.many": "راجعت {count} بطاقة اليوم.",
    "review.done.body": "دقائق قصيرة كل يوم تُثبّت ما لا تُثبّته ساعة قبل الاختبار بليلة.",
    "review.done.back": "العودة إلى صفحتك",

    "review.empty.title": "لا يوجد ما تراجعه اليوم ☀️",
    "review.empty.body":
      "عندما تلتبس عليك إجابة في أحد الاختبارات، نحتفظ بذلك السؤال ونعيده إليك هنا في اليوم التالي.",
    "review.empty.how":
      "وكلما أجبت عنه صحيحاً، تباعدت المدة: بعد يومين، ثم بعد أربعة… حتى تتقنه فيخرج من المجموعة نهائياً.",
    "review.empty.back": "العودة إلى صفحتك",
  },

  en: {
    "review.title": "Smart Review",
    "review.subtitle": "Questions that tripped you up before, coming back at the right moment.",

    "review.remaining.one": "1 card left",
    "review.remaining.two": "{count} cards left",
    "review.remaining.few": "{count} cards left",
    "review.remaining.many": "{count} cards left",

    "review.from": "From quiz",
    "review.hint.keys": "Pick an answer, or press the option's number key.",
    "review.hint.enter": "Press Enter to continue",

    "review.correct.title": "Nice — that one's locked in 👏",
    "review.miss.title": "This is the point — now you know it 💡",
    "review.miss.body": "A question that caught you out once is the best question to learn from.",
    "review.yourPick": "What you picked",
    "review.answer": "The correct answer",
    "review.explanation": "Explanation",

    "review.schedule.tomorrow": "We'll bring it back tomorrow.",
    "review.schedule.two": "We'll review it again in two days.",
    "review.schedule.days": "We'll review it again in {days} days.",
    "review.schedule.daysMany": "We'll review it again in {days} days.",
    "review.schedule.retired": "You've got it — this card leaves the deck for good.",

    "review.next": "Next card",
    "review.finish": "Finish review",

    "review.done.title": "Today's review is done 🎉",
    "review.done.count.one": "You reviewed 1 card today.",
    "review.done.count.two": "You reviewed {count} cards today.",
    "review.done.count.few": "You reviewed {count} cards today.",
    "review.done.count.many": "You reviewed {count} cards today.",
    "review.done.body": "A few short minutes a day sticks better than an hour the night before.",
    "review.done.back": "Back to your dashboard",

    "review.empty.title": "Nothing to review today ☀️",
    "review.empty.body":
      "When a quiz answer catches you out, we keep that question and bring it back to you here the next day.",
    "review.empty.how":
      "Each time you get it right the gap grows: two days, then four… until you've mastered it and it leaves the deck for good.",
    "review.empty.back": "Back to your dashboard",
  },
};
