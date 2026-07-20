import type { AiFeature, Lang, Lesson } from "@/types";
import { callClaude } from "./claude";
import {
  codeReviewSystemPrompt,
  errorDoctorSystemPrompt,
  explainSystemPrompt,
  hintSystemPrompt,
  lessonContext,
  lessonPlanSystemPrompt,
  quizGeneratorSystemPrompt,
  simplifySystemPrompt,
} from "./prompts";
import {
  explainCodeFallback,
  generateQuizFallback,
  getHintFallback,
  simplifyLessonFallback,
  type GeneratedQuestion,
} from "./rules";

export type { GeneratedQuestion };

/**
 * The AI feature layer.
 *
 * Every function here has the same two-tier shape:
 *
 *   live model (Claude, when ANTHROPIC_API_KEY is set)
 *     └─ on ANY failure ─→ authored rule-based answer
 *
 * The fallback is not an error path bolted on afterwards — it is the product's
 * floor, and it is a good floor. With no key at all the platform still teaches:
 * the hints are the lesson author's own progressive hints, the quiz generator
 * drafts from the authored bank, the explainer pattern-matches constructs it
 * knows. That is what lets a salesperson open a laptop in a principal's office
 * with no wifi and still give the full demo, and what lets a school write into
 * a contract exactly what the AI may say to a thirteen-year-old.
 *
 * What the live model adds is responsiveness to *this* student's *actual* code.
 *
 * The prompts are all in ./prompts.ts, deliberately in one readable file.
 */

export interface AiResponse {
  text: string;
  /** True when the authored fallback answered rather than the live model. */
  placeholder: boolean;
  feature: AiFeature;
}

// ── Student hint ────────────────────────────────────────────────────────────

/**
 * A hint for a stuck student.
 *
 * Note what is passed to the model: the lesson author's *own* escalating hints,
 * plus which one is due. The model rephrases at that level against the
 * student's real code rather than inventing its own idea of how much to give
 * away. This keeps the pedagogy — hint N reveals exactly what the author
 * decided hint N should reveal — while still letting the answer refer to the
 * actual mistake in front of the student.
 */
export async function getHint(
  lesson: Lesson,
  hintIndex: number,
  lang: Lang,
  studentCode?: string,
): Promise<AiResponse> {
  const fallback = getHintFallback(lesson, hintIndex, lang);
  const hints = lang === "ar" ? lesson.exercise?.hints_ar : lesson.exercise?.hints_en;

  // No authored hints left to anchor to: don't let the model improvise past the
  // end of the ladder — that is precisely where it would hand over the answer.
  if (!hints?.length || hintIndex >= hints.length) return fallback;

  const instructions = lang === "ar" ? lesson.exercise?.instructions_ar : lesson.exercise?.instructions_en;

  const text = await callClaude({
    system: hintSystemPrompt(lang),
    effort: "low",
    maxTokens: 400,
    messages: [
      {
        role: "user",
        content: [
          lessonContext(lesson, lang),
          "",
          `${lang === "ar" ? "نص التمرين" : "Exercise instructions"}: ${instructions ?? ""}`,
          "",
          `${lang === "ar" ? "تلميحات المؤلّف بالترتيب" : "The author's hints, in order"}:`,
          ...hints.map((h, i) => `${i + 1}. ${h}`),
          "",
          `${lang === "ar" ? "التلميح المطلوب الآن هو رقم" : "The hint due now is number"} ${hintIndex + 1}.`,
          "",
          studentCode?.trim()
            ? `${lang === "ar" ? "كود الطالب الحالي" : "The student's current code"}:\n${studentCode.slice(0, 2000)}`
            : lang === "ar"
              ? "الطالب لم يكتب شيئاً بعد."
              : "The student hasn't written anything yet.",
        ].join("\n"),
      },
    ],
  });

  return text ? { text, placeholder: false, feature: "hint" } : fallback;
}

// ── Error doctor ────────────────────────────────────────────────────────────

/**
 * "لماذا لا يعمل كودي؟" — diagnosis without repair. There is no rule-based
 * equivalent worth shipping (pattern-matching cannot tell you *why* this
 * particular code is broken), so with no key configured the feature honestly
 * says so and points the student at the tools that do work offline.
 */
export async function diagnoseCode(
  code: string,
  language: string,
  lang: Lang,
  expectation?: string,
): Promise<AiResponse> {
  const text = await callClaude({
    system: errorDoctorSystemPrompt(lang),
    effort: "medium",
    maxTokens: 700,
    messages: [
      {
        role: "user",
        content: [
          `${lang === "ar" ? "اللغة" : "Language"}: ${language}`,
          expectation?.trim()
            ? `${lang === "ar" ? "ما توقّعه الطالب" : "What the student expected"}: ${expectation.slice(0, 400)}`
            : "",
          "",
          `${lang === "ar" ? "الكود" : "Code"}:`,
          code.slice(0, 4000),
        ]
          .filter(Boolean)
          .join("\n"),
      },
    ],
  });

  if (text) return { text, placeholder: false, feature: "error_doctor" };

  return {
    text:
      lang === "ar"
        ? "طبيب الأخطاء غير متاح حالياً. جرّب هذه الخطوات بنفسك: 1) اضغط «شغّل الكود» واقرأ رسالة الخطأ في الأسفل — هي تقول أين المشكلة. 2) تأكد من وسوم الإغلاق والأقواس والمسافات البادئة. 3) قارن كودك بمثال الدرس سطراً سطراً. 4) استخدم زر «تلميح ذكي» داخل التمرين."
        : "The Error Doctor isn't available right now. Try these steps yourself: 1) Press Run and read the error message below — it says where the problem is. 2) Check closing tags, brackets, and indentation. 3) Compare your code to the lesson example line by line. 4) Use the AI Hint button inside the exercise.",
    placeholder: true,
    feature: "error_doctor",
  };
}

// ── Code explanation ────────────────────────────────────────────────────────

export async function explainCode(code: string, lang: Lang): Promise<AiResponse> {
  const text = await callClaude({
    system: explainSystemPrompt(lang),
    effort: "low",
    maxTokens: 800,
    messages: [{ role: "user", content: code.slice(0, 4000) }],
  });

  return text ? { text, placeholder: false, feature: "code_explanation" } : explainCodeFallback(code, lang);
}

// ── Teacher: quiz generator ─────────────────────────────────────────────────

/**
 * Drafts quiz questions from a lesson.
 *
 * The generated JSON is validated hard before a teacher ever sees it: wrong
 * option counts, an out-of-range answer index, a missing explanation — any of
 * those and we discard the whole batch and fall back to the authored bank. A
 * teacher reviewing a half-broken draft is worse than a teacher reviewing a
 * solid one they didn't generate, and the review-then-approve workflow is
 * identical either way.
 */
export async function generateQuiz(
  lessonId: string,
  lang: Lang,
  lesson?: Lesson,
): Promise<{ questions: GeneratedQuestion[]; response: AiResponse }> {
  const fallback = generateQuizFallback(lessonId, lang);
  if (!lesson) return fallback;

  const raw = await callClaude({
    system: quizGeneratorSystemPrompt(lang),
    effort: "medium",
    maxTokens: 2500,
    messages: [
      {
        role: "user",
        content: `${lessonContext(lesson, lang)}\n\n${
          lang === "ar" ? "اكتب 4 أسئلة." : "Write 4 questions."
        }`,
      },
    ],
  });

  const questions = raw ? parseGeneratedQuestions(raw) : null;
  if (!questions?.length) return fallback;

  const title = lang === "ar" ? lesson.title_ar : lesson.title_en;
  return {
    questions,
    response: {
      text:
        lang === "ar"
          ? `وُلِّدت ${questions.length} أسئلة من درس «${title}». راجعها قبل اعتمادها — أنت من يقرّر.`
          : `Generated ${questions.length} questions from "${title}". Review them before approving — the call is yours.`,
      placeholder: false,
      feature: "quiz_generator",
    },
  };
}

/**
 * Strict parse. Anything that doesn't match the contract is thrown away rather
 * than patched — a silently repaired quiz question is a wrong answer key in a
 * classroom.
 */
function parseGeneratedQuestions(raw: string): GeneratedQuestion[] | null {
  try {
    // Models occasionally wrap JSON in prose or a fence despite instructions.
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start === -1 || end <= start) return null;

    const parsed = JSON.parse(raw.slice(start, end + 1)) as {
      questions?: unknown;
    };
    if (!Array.isArray(parsed.questions)) return null;

    const out: GeneratedQuestion[] = [];
    for (const item of parsed.questions) {
      const q = item as Partial<GeneratedQuestion>;
      const type = q.type;
      if (type !== "multiple_choice" && type !== "true_false" && type !== "code_understanding") continue;
      if (typeof q.prompt !== "string" || !q.prompt.trim()) continue;
      if (typeof q.explanation !== "string" || !q.explanation.trim()) continue;
      if (!Array.isArray(q.options)) continue;

      const options = q.options.filter((o): o is string => typeof o === "string" && o.trim().length > 0);
      const expected = type === "true_false" ? 2 : 4;
      if (options.length !== expected) continue;

      const correct = q.correct_index;
      if (typeof correct !== "number" || !Number.isInteger(correct) || correct < 0 || correct >= options.length) {
        continue;
      }

      out.push({
        type,
        prompt: q.prompt.trim(),
        code_snippet: typeof q.code_snippet === "string" && q.code_snippet.trim() ? q.code_snippet : null,
        options,
        correct_index: correct,
        explanation: q.explanation.trim(),
      });
    }

    return out.length ? out : null;
  } catch {
    return null;
  }
}

// ── Teacher: lesson simplifier ──────────────────────────────────────────────

export async function simplifyLesson(lesson: Lesson, lang: Lang): Promise<AiResponse> {
  const text = await callClaude({
    system: simplifySystemPrompt(lang),
    effort: "medium",
    maxTokens: 900,
    messages: [{ role: "user", content: lessonContext(lesson, lang) }],
  });

  return text ? { text, placeholder: false, feature: "lesson_simplifier" } : simplifyLessonFallback(lesson, lang);
}

// ── Teacher: lesson plan ────────────────────────────────────────────────────

/**
 * A 45-minute plan for one lesson, grounded in this class's real failed checks.
 * `commonMistakes` comes from analytics — the same aggregation the teacher sees
 * in the common-mistakes panel — which is what makes the plan specific to their
 * room rather than a template.
 */
export async function generateLessonPlan(
  lesson: Lesson,
  commonMistakes: string[],
  lang: Lang,
): Promise<AiResponse> {
  const mistakes = commonMistakes.length
    ? `${lang === "ar" ? "الأخطاء الشائعة الفعلية في هذه الشعبة" : "This class's actual common mistakes"}:\n${commonMistakes
        .map((m) => `- ${m}`)
        .join("\n")}`
    : lang === "ar"
      ? "لا توجد بيانات أخطاء لهذه الشعبة بعد (الدرس لم يُسند بعد). اكتب خطة تتوقّع أشهر خطأ في هذا الدرس."
      : "No mistake data for this class yet (the lesson hasn't been assigned). Write a plan that anticipates this lesson's most likely error.";

  const text = await callClaude({
    system: lessonPlanSystemPrompt(lang),
    effort: "medium",
    maxTokens: 1400,
    messages: [{ role: "user", content: `${lessonContext(lesson, lang)}\n\n${mistakes}` }],
  });

  if (text) return { text, placeholder: false, feature: "lesson_plan" };

  // The offline plan is a real, usable skeleton — not an apology.
  const title = lang === "ar" ? lesson.title_ar : lesson.title_en;
  const minutes = lesson.estimated_minutes;
  const lines =
    lang === "ar"
      ? [
          `خطة حصة: ${title}`,
          "",
          `الهدف: أن يُنهي الطالب تمرين الدرس ناجحاً خلال ${minutes} دقيقة.`,
          "التهيئة (5 د): اسأل سؤالاً من حياتهم يقود للمفهوم، قبل فتح الأجهزة.",
          "الشرح (12 د): اكتب مثال الدرس على السبورة سطراً سطراً، واسأل بعد كل سطر «ماذا سيحدث الآن؟».",
          "التطبيق (20 د): يفتح الطلاب التمرين. مُر بينهم؛ لا تصحّح على لوحة المفاتيح — اسأل «ماذا جرّبت؟».",
          commonMistakes.length
            ? `الخطأ الشائع (5 د): ${commonMistakes[0]}`
            : "الخطأ الشائع (5 د): توقّف عند أول خطأ يتكرّر عند ثلاثة طلاب واشرحه للصف كله.",
          "الإغلاق (3 د): سؤال خروج شفهي واحد لكل طالب عند الباب.",
          "",
          "للمتقدّم: اطلب منه إضافة تحسين واحد على حلّه ونشره في معرض المشاريع.",
          "للمتعثّر: اجلسه مع زميل (برمجة ثنائية) وابدأ معه من مثال الدرس لا من الصفحة الفارغة.",
        ]
      : [
          `Lesson plan: ${title}`,
          "",
          `Objective: every student passes the lesson exercise within ${minutes} minutes.`,
          "Warm-up (5 min): ask a question from their own day that leads to the concept, before machines are open.",
          "Direct teaching (12 min): write the lesson example on the board line by line, asking \"what happens now?\" after each.",
          "Hands-on (20 min): students open the exercise. Circulate; don't fix it on their keyboard — ask \"what have you tried?\".",
          commonMistakes.length
            ? `Common mistake (5 min): ${commonMistakes[0]}`
            : "Common mistake (5 min): stop at the first error you see three students make and teach it to the whole room.",
          "Close (3 min): one spoken exit question per student at the door.",
          "",
          "Fast finisher: have them add one improvement and publish it to the project gallery.",
          "Struggling student: pair them up, and start from the lesson example rather than a blank page.",
        ];

  return { text: lines.join("\n"), placeholder: true, feature: "lesson_plan" };
}

// ── Student: project review ─────────────────────────────────────────────────

export async function reviewProject(
  title: string,
  code: string,
  language: string,
  lang: Lang,
): Promise<AiResponse> {
  const text = await callClaude({
    system: codeReviewSystemPrompt(lang),
    effort: "low",
    maxTokens: 600,
    messages: [
      {
        role: "user",
        content: `${lang === "ar" ? "عنوان المشروع" : "Project title"}: ${title}\n${
          lang === "ar" ? "اللغة" : "Language"
        }: ${language}\n\n${code.slice(0, 3000)}`,
      },
    ],
  });

  if (text) return { text, placeholder: false, feature: "code_review" };

  return {
    text:
      lang === "ar"
        ? "المراجعة الذكية غير متاحة الآن — لكن مشروعك منشور في المعرض، وزملاؤك يستطيعون رؤيته والإعجاب به. اسأل معلمك عن رأيه فيه!"
        : "AI review isn't available right now — but your project is live in the gallery for your classmates to see. Ask your teacher what they think of it!",
    placeholder: true,
    feature: "code_review",
  };
}
