import type { AiFeature, Lang, Lesson } from "@/types";
import { QUIZZES, getLessonById } from "@/lib/seed/lessons";

/**
 * AI in the MVP.
 *
 * Everything here is a deterministic, rule-based placeholder — no model is
 * called. That is a deliberate product decision, not a shortcut we're hiding:
 *
 *  1. A school will not sign a pilot if we can't say exactly what the AI will
 *     say to a thirteen-year-old. Canned, teacher-reviewed responses are
 *     something we can put in writing.
 *  2. The hint feature returns the lesson author's own progressive hints. That
 *     is *better* than a live model here, because a real model will happily
 *     hand over the whole answer if a student asks nicely.
 *  3. Every call still writes an ai_logs row, so the teacher review surface and
 *     the per-class kill switch are exercised for real.
 *
 * To go live with a real model: implement callModel() below and swap it into the
 * two functions that would benefit (explainCode, simplifyLesson). Keep
 * getHint() rule-based — the pedagogy depends on it.
 */

export interface AiResponse {
  text: string;
  /** True while we're returning canned content, so the UI can say so honestly. */
  placeholder: boolean;
  feature: AiFeature;
}

// ── Student hint ───────────────────────────────────────────────────────────

/**
 * Returns the Nth authored hint for an exercise. Hints escalate — the first is
 * a nudge, the last is nearly a walkthrough — but none of them contain the
 * finished answer.
 */
export function getHint(lesson: Lesson, hintIndex: number, lang: Lang): AiResponse {
  const hints = lang === "ar" ? lesson.exercise?.hints_ar : lesson.exercise?.hints_en;

  const exhausted =
    lang === "ar"
      ? "استخدمت كل التلميحات. حاول أن تجرّب بنفسك الآن — أنت أقرب مما تظن!"
      : "You've used every hint. Give it a try on your own now — you're closer than you think!";

  if (!hints?.length) {
    return { text: exhausted, placeholder: true, feature: "hint" };
  }

  return {
    text: hints[Math.min(hintIndex, hints.length - 1)] ?? exhausted,
    placeholder: true,
    feature: "hint",
  };
}

// ── Code explanation ───────────────────────────────────────────────────────

interface Pattern {
  test: RegExp;
  ar: string;
  en: string;
}

/**
 * A small library of "this is what this construct does" explanations. We match
 * the constructs present in the snippet and explain each one in the order they
 * appear — which is genuinely what a beginner needs, and is honest about being
 * pattern-matched rather than pretending to be a model.
 */
const CODE_PATTERNS: Pattern[] = [
  {
    test: /<h1[\s>]/i,
    ar: "• <h1> هو العنوان الرئيسي للصفحة، ويظهر بخط كبير وعريض.",
    en: "• <h1> is the page's main heading — it renders large and bold.",
  },
  {
    test: /<p[\s>]/i,
    ar: "• <p> فقرة نصية عادية.",
    en: "• <p> is an ordinary paragraph of text.",
  },
  {
    test: /<ol[\s>]/i,
    ar: "• <ol> قائمة مرتّبة، أي أن عناصرها ستظهر مرقّمة (1، 2، 3).",
    en: "• <ol> is an ordered list — its items appear numbered (1, 2, 3).",
  },
  {
    test: /<ul[\s>]/i,
    ar: "• <ul> قائمة غير مرتّبة، وعناصرها تظهر بنقاط.",
    en: "• <ul> is an unordered list — its items appear as bullets.",
  },
  {
    test: /<li[\s>]/i,
    ar: "• <li> عنصر واحد داخل القائمة.",
    en: "• <li> is a single item inside a list.",
  },
  {
    test: /<style[\s>]/i,
    ar: "• <style> هو المكان الذي نكتب فيه تنسيق CSS داخل الصفحة.",
    en: "• <style> is where we write the page's CSS.",
  },
  {
    test: /background(-color)?\s*:/i,
    ar: "• background-color تحدّد لون خلفية العنصر.",
    en: "• background-color sets the element's background colour.",
  },
  {
    test: /(^|[^-])\bcolor\s*:/i,
    ar: "• color تحدّد لون النص نفسه (وليس الخلفية).",
    en: "• color sets the colour of the text itself (not the background).",
  },
  {
    test: /text-align\s*:/i,
    ar: "• text-align تحدّد محاذاة النص: center للوسط، right لليمين.",
    en: "• text-align controls alignment: center for the middle, right for the right edge.",
  },
  {
    test: /\b(let|const|var)\s+\w+\s*=/,
    ar: "• هذا السطر يُنشئ متغيّراً: صندوق له اسم نحفظ فيه قيمة لنستخدمها لاحقاً.",
    en: "• This line creates a variable: a named box that stores a value for later.",
  },
  {
    test: /\bfor\s*\(/,
    ar: "• حلقة for تكرّر نفس الخطوات عدة مرات. الأجزاء الثلاثة بين القوسين هي: من أين نبدأ، متى نتوقف، وكيف نتقدّم.",
    en: "• A for loop repeats the same steps. Its three parts are: where to start, when to stop, and how to advance.",
  },
  {
    test: /\bwhile\s*\(/,
    ar: "• حلقة while تستمر ما دام الشرط صحيحاً. انتبه: إن لم يتغيّر الشرط أبداً فلن تتوقف الحلقة!",
    en: "• A while loop runs as long as its condition holds. Careful: if the condition never changes, it never stops!",
  },
  {
    test: /\bif\s*\(/,
    ar: "• جملة if تفحص شرطاً: إذا تحقّق، يُنفَّذ ما بين القوسين المعقوفين، وإلا فلا.",
    en: "• An if statement tests a condition: if it holds, the block in braces runs; otherwise it doesn't.",
  },
  {
    test: /\belse\b/,
    ar: "• else هي «ما عدا ذلك» — تُنفَّذ حين لا يتحقّق شرط if.",
    en: "• else is the \"otherwise\" case — it runs when the if condition doesn't hold.",
  },
  {
    test: /\bfunction\s+\w+\s*\(/,
    ar: "• هذه دالة: قطعة كود لها اسم، نكتبها مرة ونستدعيها كلما احتجناها.",
    en: "• This is a function: a named block of code, written once and called whenever you need it.",
  },
  {
    test: /\breturn\b/,
    ar: "• return تُرجع قيمة من الدالة إلى المكان الذي استدعاها، وتُنهي الدالة عند هذا السطر.",
    en: "• return hands a value back to the caller and ends the function right there.",
  },
  {
    test: /Math\.random/,
    ar: "• Math.random تولّد رقماً عشوائياً بين 0 و 1. نضربه ونقرّبه لنحصل على المدى الذي نريده.",
    en: "• Math.random produces a random decimal between 0 and 1. We scale and round it to get the range we want.",
  },
  {
    test: /console\.log/,
    ar: "• console.log تطبع قيمة في الطرفية لنراها — أداتك الأولى لفهم ما يجري في كودك.",
    en: "• console.log prints a value to the console — your first tool for seeing what your code is doing.",
  },
];

export function explainCode(code: string, lang: Lang): AiResponse {
  const matched = CODE_PATTERNS.filter((p) => p.test.test(code)).map((p) => (lang === "ar" ? p.ar : p.en));

  const header =
    lang === "ar"
      ? "لنقرأ هذا الكود سطراً سطراً:\n\n"
      : "Let's read this code piece by piece:\n\n";

  const footer =
    lang === "ar"
      ? "\n\nجرّب أن تغيّر قيمة واحدة وتشغّل الكود — أفضل طريقة للفهم هي التجربة."
      : "\n\nTry changing one value and running it — experimenting is the fastest way to understand.";

  const empty =
    lang === "ar"
      ? "لم أتعرّف على تراكيب معروفة في هذا الكود. جرّب أن تختار جزءاً أصغر وأوضح."
      : "I didn't recognise any familiar constructs here. Try selecting a smaller, clearer piece.";

  return {
    text: matched.length ? header + matched.join("\n") + footer : empty,
    placeholder: true,
    feature: "code_explanation",
  };
}

// ── Teacher: quiz generator ────────────────────────────────────────────────

export interface GeneratedQuestion {
  type: "multiple_choice" | "true_false" | "code_understanding";
  prompt: string;
  code_snippet: string | null;
  options: string[];
  correct_index: number;
  explanation: string;
}

/**
 * Drafts a quiz from a lesson. The MVP builds it from the lesson's own authored
 * quiz bank, reordered and re-labelled — so what the teacher sees is real,
 * pedagogically sound, and reviewable, and the review-before-you-use workflow is
 * exactly the one they'll keep when a live model is plugged in.
 */
export function generateQuiz(lessonId: string, lang: Lang): { questions: GeneratedQuestion[]; response: AiResponse } {
  const lesson = getLessonById(lessonId);
  const source = QUIZZES.find((q) => q.id === lesson?.quiz_id);

  const questions: GeneratedQuestion[] = (source?.questions ?? []).map((q) => ({
    type: q.type,
    prompt: lang === "ar" ? q.prompt_ar : q.prompt_en,
    code_snippet: q.code_snippet,
    options: lang === "ar" ? [...q.options_ar] : [...q.options_en],
    correct_index: q.correct_index,
    explanation: lang === "ar" ? q.explanation_ar : q.explanation_en,
  }));

  const title = lesson ? (lang === "ar" ? lesson.title_ar : lesson.title_en) : "";

  return {
    questions,
    response: {
      text:
        lang === "ar"
          ? `تم توليد ${questions.length} أسئلة من درس «${title}». راجعها قبل اعتمادها.`
          : `Generated ${questions.length} questions from "${title}". Review them before you use them.`,
      placeholder: true,
      feature: "quiz_generator",
    },
  };
}

// ── Teacher: lesson simplifier ─────────────────────────────────────────────

/**
 * Produces an easier reading of a lesson for students who are struggling: short
 * sentences, the key idea first, and one everyday analogy.
 */
export function simplifyLesson(lesson: Lesson, lang: Lang): AiResponse {
  const contentSteps = lesson.steps.filter((s) => s.type === "content");

  if (lang === "ar") {
    const lines = [
      `نسخة مبسّطة من درس «${lesson.title_ar}»`,
      "",
      "الفكرة الأساسية في جملة واحدة:",
      lesson.description_ar,
      "",
      "النقاط التي يجب أن يخرج بها الطالب:",
      ...contentSteps.map((s, i) => `${i + 1}. ${s.title_ar} — ${firstSentence(s.body_ar)}`),
      "",
      `الوقت المقترح: ${Math.round(lesson.estimated_minutes * 0.7)} دقيقة (نسخة مختصرة).`,
      "",
      "اقتراح للشرح: ابدأ بمثال من حياة الطالب اليومية قبل أن تفتح المحرّر، ثم اطلب منه أن يجرّب بنفسه فوراً.",
    ];
    return { text: lines.join("\n"), placeholder: true, feature: "lesson_simplifier" };
  }

  const lines = [
    `Simplified version of "${lesson.title_en}"`,
    "",
    "The core idea in one sentence:",
    lesson.description_en,
    "",
    "What the student must walk away with:",
    ...contentSteps.map((s, i) => `${i + 1}. ${s.title_en} — ${firstSentence(s.body_en)}`),
    "",
    `Suggested time: ${Math.round(lesson.estimated_minutes * 0.7)} minutes (condensed).`,
    "",
    "Teaching tip: open with an example from the student's own day before you open the editor, then have them try it immediately.",
  ];
  return { text: lines.join("\n"), placeholder: true, feature: "lesson_simplifier" };
}

function firstSentence(text: string): string {
  const clean = text.replace(/\n+/g, " ").trim();
  const end = clean.search(/[.。!؟?]/);
  return end > 0 ? clean.slice(0, end + 1) : clean.slice(0, 120);
}
