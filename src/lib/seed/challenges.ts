import type { Challenge } from "@/types";

/**
 * The seeded challenge bank.
 *
 * Every lesson that can carry challenges gets at least two, so the feature is
 * never an empty screen in a classroom — and so a teacher who never touches the
 * generator still has something to assign on Sunday morning.
 *
 * Authoring rules these all follow, learned the hard way:
 *
 *  1. **Distractors must be real mistakes.** A Parsons distractor that no
 *     student would ever pick, or a predict-output option that is obviously
 *     absurd, converts the task from thinking into elimination. Every wrong
 *     option here is an error we have actually seen in `failed_check_ids`.
 *  2. **The bug is never a typo.** `pritn` teaches nothing. The bug is always a
 *     misconception: `=` for `==`, a missing `i++`, an off-by-one `range`, an
 *     unclosed tag.
 *  3. **Timers only on short tasks.** A countdown on a nine-line Parsons
 *     problem punishes the careful student, which is exactly backwards.
 *  4. **XP is small and flat.** It marks effort, it isn't a currency — the
 *     leaderboard already carries competition, and this shouldn't add a second
 *     ranking to lose at.
 */
export const CHALLENGES: Challenge[] = [
  // ── HTML ──────────────────────────────────────────────────────────────────
  {
    id: "chl-1",
    lesson_id: "lsn-3",
    kind: "parsons",
    title_ar: "رتّب صفحة التعريف",
    title_en: "Order the profile page",
    prompt_ar: "رتّب السطور لتبني صفحة صحيحة. انتبه: سطر واحد من هذه لا مكان له في أي صفحة سليمة.",
    prompt_en: "Order the lines into a valid page. Careful: one of these belongs in no correct page.",
    language: "html",
    skills: ["html_structure"],
    xp: 15,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "parsons",
      data: {
        lines: [
          { id: "l1", code: "<h1>صفحتي الشخصية</h1>", indent: 0 },
          { id: "l2", code: "<p>أنا طالب في الصف السادس.</p>", indent: 0 },
          { id: "l3", code: "<ul>", indent: 0 },
          { id: "l4", code: "<li>القراءة</li>", indent: 1 },
          { id: "l5", code: "<li>كرة السلة</li>", indent: 1 },
          { id: "l6", code: "</ul>", indent: 0 },
          // The classic: closing a tag that was never opened.
          { id: "d1", code: "</h2>", indent: 0, distractor: true },
        ],
      },
    },
  },
  {
    id: "chl-2",
    lesson_id: "lsn-3",
    kind: "bug_hunt",
    title_ar: "صيد الأخطاء: وسم ضائع",
    title_en: "Bug hunt: a lost tag",
    prompt_ar: "سطر واحد يمنع الصفحة من الظهور بشكل صحيح. اضغط عليه.",
    prompt_en: "One line stops the page rendering correctly. Click it.",
    language: "html",
    skills: ["html_structure", "debugging"],
    xp: 10,
    time_limit_seconds: 60,
    created_by: null,
    class_id: null,
    payload: {
      kind: "bug_hunt",
      data: {
        lines: [
          "<h1>مرحباً بكم</h1>",
          "<p>هذه فقرة أولى.</p>",
          "<p>وهذه فقرة ثانية.",
          "<p>وهذه ثالثة.</p>",
        ],
        buggy_line: 3,
        why_ar: "الفقرة الثانية فُتحت بـ <p> ولم تُغلق بـ </p>، فيبتلع المتصفح ما بعدها داخلها.",
        why_en: "The second paragraph opens with <p> and never closes, so the browser swallows what follows into it.",
        fix_hint_ar: "كل وسم يُفتح يجب أن يُغلق بشرطة مائلة في نهايته.",
        fix_hint_en: "Every tag that opens must close, with a slash in the closing tag.",
      },
    },
  },

  // ── CSS ───────────────────────────────────────────────────────────────────
  {
    id: "chl-3",
    lesson_id: "lsn-4",
    kind: "fill_blanks",
    title_ar: "أكمل قاعدة التنسيق",
    title_en: "Complete the style rule",
    prompt_ar: "املأ الفراغات لتجعل العنوان أزرق وفي منتصف الصفحة.",
    prompt_en: "Fill the blanks to make the heading blue and centred.",
    language: "css",
    skills: ["css_styling"],
    xp: 10,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "fill_blanks",
      data: {
        template: "h1 {\n  {{c}}: blue;\n  text-align: {{a}};\n}",
        blanks: [
          {
            id: "c",
            accepted: ["color"],
            hint_ar: "الخاصية التي تلوّن النص نفسه، لا خلفيته.",
            hint_en: "The property that colours the text itself, not its background.",
          },
          {
            id: "a",
            accepted: ["center", "centre"],
            hint_ar: "القيمة التي تضع النص في المنتصف.",
            hint_en: "The value that puts text in the middle.",
          },
        ],
      },
    },
  },

  // ── JavaScript: variables ─────────────────────────────────────────────────
  {
    id: "chl-4",
    lesson_id: "lsn-5",
    kind: "predict_output",
    title_ar: "ماذا سيُطبع؟",
    title_en: "What will it print?",
    prompt_ar: "اقرأ الكود في ذهنك أولاً، ثم اختر ما سيظهر. لا تشغّله — التوقّع هو التمرين.",
    prompt_en: "Read it in your head first, then choose what appears. Don't run it — predicting is the exercise.",
    language: "javascript",
    skills: ["variables"],
    xp: 10,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "predict_output",
      data: {
        code: 'let age = "12";\nlet next = age + 1;\nconsole.log(next);',
        options: ["13", "121", "12", "خطأ"],
        correct_index: 1,
        explanation_ar:
          "لأن 12 كُتبت بين علامتي تنصيص فهي نص لا رقم، و + مع النص تعني «الصق» لا «اجمع». فالنتيجة \"12\" ملصوقة بـ \"1\" أي 121. هذا أشهر خطأ في المتغيّرات.",
        explanation_en:
          'Because 12 is in quotes it is text, not a number, and + on text means "join", not "add". So "12" joins "1" to give 121. This is the classic variables mistake.',
      },
    },
  },

  // ── JavaScript: conditions ────────────────────────────────────────────────
  {
    id: "chl-5",
    lesson_id: "lsn-6",
    kind: "bug_hunt",
    title_ar: "صيد الأخطاء: شرط لا يفحص",
    title_en: "Bug hunt: a condition that doesn't test",
    prompt_ar: "هذا الكود يطبع «ناجح» دائماً، حتى لو كانت العلامة 10. أين الخطأ؟",
    prompt_en: "This prints \"pass\" every time, even for a score of 10. Where's the bug?",
    language: "javascript",
    skills: ["conditions", "debugging"],
    xp: 15,
    time_limit_seconds: 60,
    created_by: null,
    class_id: null,
    payload: {
      kind: "bug_hunt",
      data: {
        lines: ["let score = 10;", "if (score = 50) {", '  console.log("ناجح");', "}"],
        buggy_line: 2,
        why_ar:
          "استُخدمت = وهي «خزّن القيمة»، بدل === وهي «قارن». فالسطر يضع 50 في score ثم يعتبر النتيجة صحيحة دائماً.",
        why_en:
          'A single = was used — that means "store this value", not "compare". The line puts 50 into score, and the result is always treated as true.',
        fix_hint_ar: "داخل if نقارن ولا نخزّن. علامة واحدة تخزّن، وثلاث تقارن.",
        fix_hint_en: "Inside an if we compare, not store. One sign stores, three compare.",
      },
    },
  },

  // ── JavaScript: loops ─────────────────────────────────────────────────────
  {
    id: "chl-6",
    lesson_id: "lsn-7",
    kind: "predict_output",
    title_ar: "كم مرة ستدور الحلقة؟",
    title_en: "How many times does it run?",
    prompt_ar: "عُدّ الدورات في ذهنك قبل أن تختار.",
    prompt_en: "Count the passes in your head before choosing.",
    language: "javascript",
    skills: ["loops"],
    xp: 10,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "predict_output",
      data: {
        code: "for (let i = 1; i < 5; i++) {\n  console.log(i);\n}",
        options: ["1 2 3 4 5", "1 2 3 4", "0 1 2 3 4", "1 2 3"],
        correct_index: 1,
        explanation_ar:
          "الشرط i < 5 يعني «استمر ما دام i أصغر من 5»، فحين تصل i إلى 5 تتوقف الحلقة قبل أن تطبعها. البداية 1 والنهاية 4.",
        explanation_en:
          "The condition i < 5 means \"keep going while i is under 5\", so when i reaches 5 the loop stops before printing it. It starts at 1 and ends at 4.",
      },
    },
  },
  {
    id: "chl-7",
    lesson_id: "lsn-7",
    kind: "parsons",
    title_ar: "رتّب حلقة العدّ",
    title_en: "Order the counting loop",
    prompt_ar: "رتّب السطور لتطبع الأرقام من 1 إلى 10. انتبه للترتيب داخل الأقواس.",
    prompt_en: "Order the lines to print 1 to 10. Watch what goes inside the braces.",
    language: "javascript",
    skills: ["loops"],
    xp: 15,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "parsons",
      data: {
        lines: [
          { id: "l1", code: "for (let i = 1; i <= 10; i++) {", indent: 0 },
          { id: "l2", code: "console.log(i);", indent: 1 },
          { id: "l3", code: "}", indent: 0 },
          // Forgetting the advance step is *the* infinite-loop bug.
          { id: "d1", code: "for (let i = 1; i <= 10;) {", indent: 0, distractor: true },
        ],
      },
    },
  },

  // ── Python: first program ─────────────────────────────────────────────────
  {
    id: "chl-8",
    lesson_id: "lsn-11",
    kind: "fill_blanks",
    title_ar: "أكمل أول برنامج",
    title_en: "Complete your first program",
    prompt_ar: "املأ الفراغات ليطبع البرنامج تحية.",
    prompt_en: "Fill the blanks so the program prints a greeting.",
    language: "python",
    skills: ["variables"],
    xp: 10,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "fill_blanks",
      data: {
        template: '{{p}}("مرحباً بالعالم")',
        blanks: [
          {
            id: "p",
            accepted: ["print"],
            hint_ar: "الأمر الذي يطبع على الشاشة في بايثون — أربعة أحرف.",
            hint_en: "The command that prints to the screen in Python — five letters.",
          },
        ],
      },
    },
  },

  // ── Python: conditions (indentation is the lesson) ────────────────────────
  {
    id: "chl-9",
    lesson_id: "lsn-13",
    kind: "parsons",
    title_ar: "رتّب الشرط — والمسافة البادئة تُحتسب",
    title_en: "Order the condition — the indent counts",
    prompt_ar:
      "رتّب السطور، ثم اضبط المسافة البادئة لكل سطر. في بايثون المسافة ليست تجميلاً — هي التي تحدّد ما ينتمي إلى الشرط.",
    prompt_en:
      "Order the lines, then set each line's indent. In Python indentation isn't decoration — it decides what belongs to the condition.",
    language: "python",
    skills: ["conditions"],
    xp: 20,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "parsons",
      data: {
        lines: [
          { id: "l1", code: "score = 45", indent: 0 },
          { id: "l2", code: "if score >= 50:", indent: 0 },
          { id: "l3", code: 'print("ناجح")', indent: 1 },
          { id: "l4", code: "else:", indent: 0 },
          { id: "l5", code: 'print("حاول مرة أخرى")', indent: 1 },
          // Missing colon: the #1 Python beginner syntax error.
          { id: "d1", code: "if score >= 50", indent: 0, distractor: true },
        ],
      },
    },
  },

  // ── Python: loops ─────────────────────────────────────────────────────────
  {
    id: "chl-10",
    lesson_id: "lsn-14",
    kind: "predict_output",
    title_ar: "range وحدودها",
    title_en: "range and its edges",
    prompt_ar: "ما الذي سيطبعه هذا الكود بالضبط؟",
    prompt_en: "Exactly what does this print?",
    language: "python",
    skills: ["loops"],
    xp: 10,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "predict_output",
      data: {
        code: "for i in range(1, 4):\n    print(i)",
        options: ["1 2 3 4", "1 2 3", "0 1 2 3", "1 4"],
        correct_index: 1,
        explanation_ar:
          "range(1, 4) تبدأ من 1 وتتوقف *قبل* 4، فتعطي 1 و2 و3. الرقم الثاني حدٌّ لا يُشمل — هذا أكثر ما يربك المبتدئين في بايثون.",
        explanation_en:
          "range(1, 4) starts at 1 and stops *before* 4, giving 1, 2, 3. The second number is an exclusive bound — the thing that confuses Python beginners most.",
      },
    },
  },
  {
    id: "chl-11",
    lesson_id: "lsn-14",
    kind: "bug_hunt",
    title_ar: "صيد الأخطاء: حلقة لا تنتهي",
    title_en: "Bug hunt: a loop that never ends",
    prompt_ar: "هذا الكود يعلّق البرنامج ولا يتوقف. أي سطر هو السبب؟",
    prompt_en: "This hangs and never stops. Which line causes it?",
    language: "python",
    skills: ["loops", "debugging"],
    xp: 15,
    time_limit_seconds: 60,
    created_by: null,
    class_id: null,
    payload: {
      kind: "bug_hunt",
      data: {
        lines: ["count = 1", "while count <= 5:", "    print(count)", "    count = 1"],
        buggy_line: 4,
        why_ar:
          "السطر يعيد count إلى 1 في كل دورة بدل أن يزيدها، فالشرط count <= 5 يبقى صحيحاً إلى الأبد.",
        why_en:
          "The line resets count to 1 every pass instead of increasing it, so count <= 5 stays true forever.",
        fix_hint_ar: "العدّاد يجب أن يتقدّم في كل دورة، لا أن يعود إلى نقطة البداية.",
        fix_hint_en: "The counter must advance each pass, not return to where it started.",
      },
    },
  },

  // ── Python: lists ─────────────────────────────────────────────────────────
  {
    id: "chl-12",
    lesson_id: "lsn-15",
    kind: "predict_output",
    title_ar: "الفهرسة تبدأ من صفر",
    title_en: "Indexing starts at zero",
    prompt_ar: "ما الذي سيُطبع؟",
    prompt_en: "What gets printed?",
    language: "python",
    skills: ["lists"],
    xp: 10,
    time_limit_seconds: null,
    created_by: null,
    class_id: null,
    payload: {
      kind: "predict_output",
      data: {
        code: 'names = ["ليان", "أحمد", "سارة"]\nprint(names[1])',
        options: ["ليان", "أحمد", "سارة", "خطأ"],
        correct_index: 1,
        explanation_ar:
          "الفهرسة في بايثون تبدأ من 0، فـ names[0] هي «ليان» و names[1] هي «أحمد». العنصر «الأول» بالعدّ البشري هو رقم 0 عند الحاسوب.",
        explanation_en:
          'Python indexes from 0, so names[0] is "ليان" and names[1] is "أحمد". What a human calls the first item is number 0 to the computer.',
      },
    },
  },
];

export function getChallenge(id: string): Challenge | undefined {
  return CHALLENGES.find((c) => c.id === id);
}

export function challengesForLesson(lessonId: string): Challenge[] {
  return CHALLENGES.filter((c) => c.lesson_id === lessonId);
}
