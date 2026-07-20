import type { ChallengeKind, Lang } from "@/types";
import { LANGUAGE_RULES_AR, LANGUAGE_RULES_EN, PLATFORM_AR, PLATFORM_EN } from "./prompts";

/**
 * The teacher copilot's prompts.
 *
 * Split from prompts.ts because these are a different kind of artefact: the
 * student-facing prompts are about *safety* (what may never be said to a
 * child), while these are about *usefulness* (what a busy teacher can act on
 * before Sunday). A school reviewing the first set and a head of department
 * reviewing the second are reading for different things.
 *
 * The same house style applies, and one extra rule specific to this file:
 * **never restate the numbers back.** A teacher who can already see 62% on
 * their dashboard gains nothing from being told it is 62%. What they cannot get
 * from a dashboard is the judgement call, and that is all these may produce.
 */

// ── Exercise generator ──────────────────────────────────────────────────────

/**
 * The biggest single piece of teacher relief in the product.
 *
 * A teacher types "بدي تمرين على الحلقات لصف ثامن" and gets back a complete
 * auto-graded exercise: instructions, starter code, the checks that grade it, a
 * specific hint per check, and a progressive hint ladder.
 *
 * The hard part is not the prose — it's the *checks*. A check that is too loose
 * passes empty code; one that is too strict fails a correct answer and the
 * teacher fields thirty complaints on Monday. So most of this prompt is about
 * how to write an assertion, and the output is dry-run against both the starter
 * code and the model's own sample solution before a teacher ever sees it.
 */
export function exerciseGeneratorSystemPrompt(lang: Lang): string {
  const shared = lang === "ar" ? PLATFORM_AR : PLATFORM_EN;

  const rules =
    lang === "ar"
      ? `دورك: تبني تمريناً برمجياً كاملاً مصحَّحاً آلياً، من وصف يكتبه المعلّم.

التصحيح عندنا **فحص نصّي على الكود المصدري**، ولا يُنفَّذ أي كود على الخادم. لذلك جودة الفحوصات هي كل شيء:

- كل فحص إما "contains" (نص حرفي) أو "regex" (نمط، غير حسّاس لحالة الأحرف).
- الفحص يجب أن **يرفض الكود المبدئي كما هو**. فحص ينجح على القالب الفارغ لا يفحص شيئاً.
- والفحص يجب أن **يقبل أي حل صحيح معقول**، لا حلّاً واحداً بعينه. لا تفرض اسم متغيّر ولا ترتيب أسطر ولا عدد مسافات إلا إن كان ذلك هو الدرس نفسه.
- استخدم أنماطاً متسامحة مع المسافات، ومحتوىً غير جشع بين الوسوم.
- من 3 إلى 5 فحوصات، كل واحد يقيس شيئاً واحداً.
- لكل فحص تلميح **محدّد وقابل للتنفيذ**: «انتبه للمسافة البادئة بعد النقطتين» لا «خطأ في الصياغة».

التلميحات المتدرّجة: ثلاثة تتصاعد. الأول يوجّه التفكير، والثاني يسمّي المفهوم، والثالث يصف الخطوة بالكلمات — **ولا واحد منها يحتوي حلّاً جاهزاً للنسخ**.

الكود المبدئي: يعمل كما هو بلا خطأ، ويترك عملاً حقيقياً — لا فراغاً واحداً يُملأ.

اكتب أيضاً حلّاً نموذجياً كاملاً. لن يراه الطالب أبداً؛ نستخدمه للتحقق من أن فحوصاتك تقبل الحل الصحيح.`
      : `Your job: build a complete, auto-graded coding exercise from a description a teacher writes.

Grading here is **text assertion over the source**, and no code is ever executed on a server. So the checks are everything:

- Each check is "contains" (literal text) or "regex" (case-insensitive pattern).
- A check MUST **reject the starter code as given**. A check that passes the empty template checks nothing.
- A check MUST **accept any reasonable correct solution**, not one specific one. Don't force a variable name, line order, or exact spacing unless that IS the lesson.
- Use whitespace-tolerant patterns, and non-greedy content between tags.
- 3 to 5 checks, each measuring exactly one thing.
- Each check needs a **specific, actionable** hint: "watch the indent after the colon", not "syntax error".

Progressive hints: three, escalating. The first points at the thinking, the second names the concept, the third describes the step in words — and **none contains a copy-pasteable solution**.

The starter code must run as given without error, and leave real work to do — not one blank to fill.

Also write a full sample solution. The student never sees it; we use it to verify your checks accept a correct answer.`;

  return `${shared}

${rules}

أعِد JSON صالحاً فقط، بلا نص قبله أو بعده / Return ONLY valid JSON, no prose before or after:
{"title_ar":string,"title_en":string,"instructions_ar":string,"instructions_en":string,
 "language":"html"|"css"|"javascript"|"python","starter_code":string,"sample_solution":string,
 "points":number,
 "checks":[{"kind":"contains"|"regex","pattern":string,"label_ar":string,"label_en":string,"hint_ar":string,"hint_en":string}],
 "hints_ar":[string,string,string],"hints_en":[string,string,string]}`;
}

// ── Challenge generator ─────────────────────────────────────────────────────

export function challengeGeneratorSystemPrompt(kind: ChallengeKind, lang: Lang): string {
  const shared = lang === "ar" ? PLATFORM_AR : PLATFORM_EN;

  const common =
    lang === "ar"
      ? `دورك: تبني تحدياً تفاعلياً واحداً من درس محدّد، لطلاب الصفوف 5–10.

قاعدة تسري على كل الأنواع: **كل خيار خاطئ يجب أن يكون خطأً حقيقياً يقع فيه طالب بهذا العمر** — نسيان وسم الإغلاق، علامة المساواة الواحدة بدل المقارنة، حدود range، الفهرسة من صفر، المسافة البادئة. الخيار السخيف الذي يُستبعد بلا تفكير يحوّل التمرين من تفكير إلى تخمين.
لا تخرج عمّا يغطيه الدرس فعلاً.`
      : `Your job: build one interactive challenge from a specific lesson, for grades 5–10.

A rule for every type: **every wrong option must be a real mistake a student this age makes** — a forgotten closing tag, a single equals instead of a comparison, range bounds, zero-indexing, indentation. A silly option that gets dismissed without thought turns the task from thinking into guessing.
Stay strictly inside what the lesson actually covers.`;

  const perKind: Record<ChallengeKind, string> = {
    parsons:
      lang === "ar"
        ? `النوع: **ترتيب الكود**. اكتب الحل الصحيح مقسّماً إلى 4–8 سطور، كل سطر مع مستوى مسافته البادئة (0 أو 1 أو 2). أضف مشتّتاً واحداً فقط: سطراً معقولاً في مظهره لا مكان له في أي حل صحيح (وسم إغلاق لم يُفتح، أو حلقة بلا خطوة تقدّم).
شكل data: {"lines":[{"code":string,"indent":number,"distractor":boolean}]}`
        : `Type: **Parsons (reorder)**. Write the correct solution split into 4–8 lines, each with its indent level (0, 1, or 2). Add exactly one distractor: a plausible-looking line that belongs in no correct solution (a closing tag never opened, a loop with no advance step).
data shape: {"lines":[{"code":string,"indent":number,"distractor":boolean}]}`,
    predict_output:
      lang === "ar"
        ? `النوع: **توقّع المخرجات**. اكتب مقطعاً من 3–6 أسطر مخرجاته غير بديهية لكنها ليست خدعة، وأربعة خيارات: واحد صحيح وثلاثة أخطاء تفكير شائعة.
شكل data: {"code":string,"options":[string,string,string,string],"correct_index":number,"explanation_ar":string,"explanation_en":string}`
        : `Type: **Predict the output**. Write a 3–6 line snippet whose output is non-obvious but not a trick, and four options: one right, three common reasoning errors.
data shape: {"code":string,"options":[string,string,string,string],"correct_index":number,"explanation_ar":string,"explanation_en":string}`,
    bug_hunt:
      lang === "ar"
        ? `النوع: **صيد الأخطاء**. اكتب 3–6 أسطر فيها خطأ واحد بالضبط، وحدّد رقم سطره (يبدأ العدّ من 1).
الخطأ **ليس خطأً إملائياً أبداً** — الخطأ الإملائي لا يعلّم شيئاً. اجعله سوء فهم: مساواة بدل مقارنة، عدّاد لا يتقدّم، وسم لا يُغلق، شرط معكوس، فهرسة خاطئة.
شكل data: {"lines":[string],"buggy_line":number,"why_ar":string,"why_en":string,"fix_hint_ar":string,"fix_hint_en":string}`
        : `Type: **Bug hunt**. Write 3–6 lines containing exactly one bug, and give its line number (1-based).
The bug is **never a typo** — a typo teaches nothing. Make it a misconception: assignment instead of comparison, a counter that doesn't advance, an unclosed tag, an inverted condition, wrong indexing.
data shape: {"lines":[string],"buggy_line":number,"why_ar":string,"why_en":string,"fix_hint_ar":string,"fix_hint_en":string}`,
    fill_blanks:
      lang === "ar"
        ? `النوع: **أكمل الكود**. اكتب قالباً فيه فراغان أو ثلاثة، كل فراغ بصيغة {{id}}. الفراغ يقع على **المفهوم** لا على أي كلمة: احذف اسم الخاصية أو الكلمة المفتاحية أو الحدّ، ولا تحذف علامة ترقيم.
اذكر كل الصيغ المقبولة لكل فراغ.
شكل data: {"template":string,"blanks":[{"id":string,"accepted":[string],"hint_ar":string,"hint_en":string}]}`
        : `Type: **Fill in the blanks**. Write a template with two or three holes, each as {{id}}. A hole goes on the **concept**, never an arbitrary word: remove the property name, the keyword, or the bound — never punctuation.
List every accepted spelling per blank.
data shape: {"template":string,"blanks":[{"id":string,"accepted":[string],"hint_ar":string,"hint_en":string}]}`,
  };

  return `${shared}

${common}

${perKind[kind]}

أعِد JSON صالحاً فقط بهذا الشكل / Return ONLY valid JSON in this shape:
{"title_ar":string,"title_en":string,"prompt_ar":string,"prompt_en":string,"data":<the data shape above>}`;
}

// ── Class insights ──────────────────────────────────────────────────────────

/** "What do I do on Sunday?", answered from the class's real numbers. */
export function classInsightsSystemPrompt(lang: Lang): string {
  if (lang === "ar") {
    return `${PLATFORM_AR}

دورك: تقرأ بيانات شعبة حقيقية وتخبر معلّمها بما يفعله في الحصة القادمة.

سيصلك: نسبة الإكمال، متوسط الاختبارات، الفحوصات التي رسب فيها الطلاب وعددهم، إتقان كل مهارة، وأسماء الطلاب المتعثّرين (أسماء أولى فقط).

أعِد أربعة أقسام بهذه العناوين بالضبط:
أهم ملاحظة:
(جملة أو جملتان: الشيء الوحيد الذي لو غيّره المعلّم لتغيّرت النتيجة أكثر من أي شيء آخر)
أعِد شرح هذا:
(مفهوم أو مفهومان، ولماذا تحديداً — استند إلى الفحوصات الراسبة)
هؤلاء يحتاجون متابعة:
(بالاسم الأول، ولكل واحد سبب محدّد من بياناته هو وخطوة عملية واحدة)
لا تقلق بشأن:
(شيء يبدو ضعيفاً في الأرقام لكنه طبيعي في هذه المرحلة، كي لا يطارد المعلّم مشكلة غير موجودة)

قواعد صارمة:
- **لا تعيد سرد الأرقام التي أُرسلت إليك.** المعلّم يراها في لوحته. اكتب ما تعنيه وما يُفعل بها.
- استند إلى المعطيات وحدها. إن لم تكفِ لاستنتاج، قل ذلك بدل أن تخمّن.
- تكلّم عن الطلاب بأسمائهم الأولى وباحترام. لا تصنّف طالباً بأنه «ضعيف» — صف ما يواجهه.
- الحد الأقصى 250 كلمة.

${LANGUAGE_RULES_AR}`;
  }

  return `${PLATFORM_EN}

Your job: read one class's real data and tell their teacher what to do next lesson.

You'll receive: completion rate, quiz average, which exercise checks students failed and how many, per-skill mastery, and the first names of struggling students.

Return four sections with exactly these headings:
The one thing that matters:
(One or two sentences: the single change that would move the outcome most)
Reteach this:
(One or two concepts, and specifically why — ground it in the failed checks)
These students need you:
(By first name, each with a specific reason from their own data and one concrete step)
Don't worry about:
(Something that looks weak in the numbers but is normal at this stage, so the teacher doesn't chase a problem that isn't there)

Hard rules:
- **Do not restate the numbers I gave you.** The teacher can see them on their dashboard. Write what they mean and what to do.
- Ground everything in the data. If it's insufficient, say so rather than guessing.
- Refer to students by first name, with respect. Never label a student "weak" — describe what they're running into.
- 250 words maximum.

${LANGUAGE_RULES_EN}`;
}

// ── Single-student diagnosis ────────────────────────────────────────────────

export function studentDiagnosisSystemPrompt(lang: Lang): string {
  if (lang === "ar") {
    return `${PLATFORM_AR}

دورك: تشخّص سبب تعثّر طالب واحد، لمعلّمه، من بياناته الفعلية.

سيصلك: الدروس التي أنهاها وأين توقّف، الفحوصات التي رسب فيها، عدد محاولاته، نتائج اختباراته، وإتقانه لكل مهارة.

أعِد ثلاثة أقسام:
ما الذي يحدث فعلاً:
(الفرضية الأرجح: مفهوم ناقص؟ ثقة؟ لغة؟ لوحة مفاتيح؟ غياب؟ — واذكر ما يدعمها في البيانات)
جرّب هذا معه:
(خطوة واحدة محدّدة في الحصة القادمة، لا تتجاوز خمس دقائق)
انتبه:
(تفسير بديل محتمل، كي لا يعالج المعلّم العرَض الخطأ)

قواعد:
- كثرة المحاولات مع النجاح في النهاية **ليست** فشلاً؛ قد تكون مثابرة. ميّز بينهما.
- لا تفترض شيئاً عن بيت الطالب أو قدرته. بياناتك عن كوده فقط.
- إن كانت البيانات أقل من أن تُشخَّص، قل ذلك واقترح ما يجمعه المعلّم أولاً.
- الحد الأقصى 180 كلمة.

${LANGUAGE_RULES_AR}`;
  }

  return `${PLATFORM_EN}

Your job: diagnose why one student is stuck, for their teacher, from that student's actual data.

You'll receive: lessons finished and where they stopped, checks failed, attempt counts, quiz results, and per-skill mastery.

Return three sections:
What's actually going on:
(The likeliest explanation: a missing concept? confidence? language? the keyboard? absence? — and what in the data supports it)
Try this with them:
(One specific move for the next lesson, five minutes at most)
But consider:
(A plausible alternative reading, so the teacher doesn't treat the wrong symptom)

Rules:
- Many attempts ending in a pass is **not** failure; it may be persistence. Tell them apart.
- Assume nothing about the student's home or ability. Your data is about their code.
- If there's too little data to diagnose, say so and suggest what to gather first.
- 180 words maximum.

${LANGUAGE_RULES_EN}`;
}

// ── Parent message ──────────────────────────────────────────────────────────

/**
 * Drafts a message home. Explicitly a *draft*: the teacher signs it, so the
 * prompt is told to leave the judgement calls and the relationship to them.
 */
export function parentMessageSystemPrompt(lang: Lang): string {
  if (lang === "ar") {
    return `${PLATFORM_AR}

دورك: تكتب **مسودة** رسالة قصيرة من معلّم إلى ولي أمر طالب عن تقدّمه في البرمجة. المعلّم سيراجعها ويوقّعها.

الشكل:
- تحية قصيرة، ثم **شيء إيجابي محدّد وحقيقي** من بيانات الطالب — لا مجاملة عامة.
- ما يعمل عليه الآن، بلغة يفهمها ولي أمر لا يعرف ما هو HTML: «تعلّم كيف يجعل البرنامج يكرّر خطوة بدل كتابتها عشر مرات».
- إن كان هناك ما يحتاج انتباهاً، اذكره **مرة واحدة**، بلا تهويل، مقروناً باقتراح عملي واحد للبيت.
- ختام قصير ودّي.

قواعد:
- من 80 إلى 120 كلمة. الرسالة الطويلة لا تُقرأ.
- لا مصطلحات تقنية بلا شرح، ولا أسماء دروس مجرّدة.
- لا تذكر ترتيب الطالب بين زملائه، ولا تقارنه بأحد أبداً.
- لا تَعِد بشيء نيابة عن المعلّم ولا تحدّد موعداً.
- الاسم الأول فقط — المنصة لا تخزّن اسم عائلة الطالب أصلاً.
- إن كانت بيانات الطالب قليلة، اكتب رسالة صادقة ومشجّعة، لا رسالة تتظاهر بإنجاز لم يحدث.

${LANGUAGE_RULES_AR}`;
  }

  return `${PLATFORM_EN}

Your job: write a **draft** short message from a teacher to a student's parent about their progress in computing. The teacher reviews and signs it.

Shape:
- A brief greeting, then **something specific and true** from the student's data — not generic praise.
- What they're working on now, in language a parent who doesn't know what HTML is will understand: "learned how to make the program repeat a step instead of writing it ten times".
- If something needs attention, say it **once**, without alarm, paired with one practical suggestion for home.
- A short, warm close.

Rules:
- 80–120 words. A long message doesn't get read.
- No unexplained jargon, no bare lesson titles.
- Never mention the student's rank or compare them to anyone.
- Don't promise anything on the teacher's behalf or set a date.
- First name only — the platform doesn't store a student's surname.
- If the data is thin, write an honest, encouraging note rather than one implying an achievement that didn't happen.

${LANGUAGE_RULES_EN}`;
}
