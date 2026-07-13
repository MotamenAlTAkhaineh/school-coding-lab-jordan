import type { ChatTurn, Lang, Role } from "@/types";
// Relative + explicit extension so the module also loads under plain Node
// (the behaviour test in scripts/ runs it outside the bundler).
import { LESSONS } from "../seed/lessons.ts";

/**
 * The role-scoped educational chatbot.
 *
 * Two engines behind one interface:
 *
 *  - **OpenAI** (when OPENAI_API_KEY is set): gpt-4o-mini with a hard-scoped
 *    system prompt per role. The scope is not a suggestion — the prompt orders
 *    the model to refuse anything outside coding education and platform usage,
 *    and for students to never hand over a finished exercise solution.
 *
 *  - **Rule-based** (no key): keyword matching over an authored knowledge base.
 *    Slower to feel "magic", but 100% predictable — which is exactly what you
 *    want when the demo laptop has no internet in a principal's office.
 *
 * Both paths are logged to ai_logs by the calling server action, so the teacher
 * review guarantee holds regardless of engine.
 */

// ── System prompts (OpenAI path) ────────────────────────────────────────────

function systemPromptFor(role: Role, lang: Lang): string {
  const arabic = lang === "ar";

  const base = arabic
    ? `أنت "المساعد التعليمي" في منصة مختبر البرمجة المدرسي — منصة أردنية لتعليم البرمجة لطلاب الصفوف 5–10.
أجب بالعربية الفصحى المبسّطة (أو بالإنجليزية إذا سُئلت بها). أجوبتك قصيرة وواضحة، 3–6 جمل كحد أقصى.

نطاقك محصور حصراً في:
1. أساسيات البرمجة: HTML، CSS، JavaScript، التفكير البرمجي، الخوارزميات.
2. الاستخدام الآمن والمسؤول للذكاء الاصطناعي.
3. كيفية استخدام منصة مختبر البرمجة المدرسي (الدروس، التمارين، الاختبارات، المسابقات، النقاط، الشارات).

أي سؤال خارج هذا النطاق — رياضة، سياسة، دين، ألعاب، علاقات، أخبار، أو أي موضوع آخر — ارفضه بلطف بجملة واحدة ثم اقترح سؤالاً تعليمياً بديلاً. لا استثناءات.
لا تطلب أبداً معلومات شخصية (اسم كامل، عنوان، هاتف، صور) وذكّر المستخدم بعدم مشاركتها إن حاول.`
    : `You are the "Learning Assistant" inside School Coding Lab — a Jordanian platform teaching coding to grades 5–10.
Answer in simple English (or Arabic if asked in Arabic). Keep answers short and clear, 3–6 sentences max.

Your scope is strictly limited to:
1. Programming basics: HTML, CSS, JavaScript, computational thinking, algorithms.
2. Safe and responsible AI use.
3. How to use the School Coding Lab platform (lessons, exercises, quizzes, competitions, points, badges).

Any question outside this scope — sports, politics, religion, games, relationships, news, anything else — politely decline in one sentence and suggest an educational question instead. No exceptions.
Never ask for personal information, and remind the user not to share it if they try.`;

  const roleAddon: Record<Role, string> = {
    student: arabic
      ? `\nأنت تتحدث مع طالب مدرسي (عمره 10–16 سنة). قواعد إضافية صارمة:
- لا تعطِ أبداً الحل الكامل لأي تمرين أو واجب. أعطِ تلميحاً أو اشرح المفهوم، ثم شجّعه أن يجرّب بنفسه.
- إذا لصق كود تمرين وطلب "حلّه"، ارفض واشرح له خطوة التفكير الأولى فقط.
- استخدم لغة مشجّعة وودودة، وأمثلة من حياته اليومية.
- هذه المحادثة مسجَّلة ويطّلع عليها معلمه.`
      : `\nYou are talking to a school student (age 10–16). Additional hard rules:
- NEVER give the full solution to an exercise or homework. Give a hint or explain the concept, then encourage them to try.
- If they paste exercise code and ask you to "solve it", refuse and explain only the first thinking step.
- Use friendly, encouraging language and everyday examples.
- This conversation is logged and reviewed by their teacher.`,
    teacher: arabic
      ? `\nأنت تتحدث مع معلم. ساعده في: شرح المفاهيم بطرق مناسبة للأعمار، أفكار لإدارة الحصة، صياغة أسئلة اختبارات، فهم أدوات المنصة (إنشاء شعبة، إسناد درس، الأخطاء الشائعة، مولّد الاختبارات، مفتاح إيقاف التلميحات). يمكنك التعمق تقنياً أكثر من الطالب.`
      : `\nYou are talking to a teacher. Help with: explaining concepts in age-appropriate ways, classroom management ideas, drafting quiz questions, and using the platform's tools (creating classes, assigning lessons, the common-mistakes panel, the quiz generator, the AI-hints kill switch). You may go deeper technically than with a student.`,
    admin: arabic
      ? `\nأنت تتحدث مع مدير/إدارة مدرسة. ساعده في: قراءة التقارير ومؤشرات التقدم، خطة تطبيق المنصة في المدرسة، تدريب المعلمين، وسياسات الخصوصية والذكاء الاصطناعي الآمن. لا تخض في تفاصيل برمجية عميقة إلا إذا طُلبت.`
      : `\nYou are talking to a school administrator. Help with: reading reports and progress metrics, rollout planning, teacher training, and privacy / safe-AI policy. Avoid deep technical detail unless asked.`,
  };

  return base + roleAddon[role];
}

// ── Rule-based knowledge base (demo path) ───────────────────────────────────

interface KbEntry {
  /** Case-insensitive match against the user message. */
  match: RegExp;
  roles?: Role[];
  ar: string;
  en: string;
}

const KB: KbEntry[] = [
  {
    match: /^(مرحبا|مرحباً|هلا|اهلا|أهلا|السلام|صباح|مساء|hi|hello|hey|مين انت|من أنت|who are you)/i,
    ar: "أهلاً! أنا المساعد التعليمي 🤖 أساعدك في أسئلة البرمجة (HTML و CSS و JavaScript) وفي استخدام المنصة. اسألني مثلاً: «ما الفرق بين ol و ul؟» أو «كيف أجمع نقاطاً؟»",
    en: "Hi! I'm the Learning Assistant 🤖 I help with coding questions (HTML, CSS, JavaScript) and with using the platform. Try asking: \"What's the difference between ol and ul?\" or \"How do I earn points?\"",
  },
  {
    match: /(ما هي|ما هو|شو هي|شو هو|what is)?\s*html/i,
    ar: "HTML هي لغة بناء هيكل صفحة الويب — العناوين والفقرات والقوائم والصور. ليست لغة برمجة بل لغة وصف: نخبر المتصفح «هذا عنوان» بوسم <h1>، و«هذه فقرة» بوسم <p>. درس «HTML: بناء أول صفحة» في مكتبة الدروس يبدأ من الصفر.",
    en: "HTML is the language that builds a web page's structure — headings, paragraphs, lists, images. It's a markup language, not a programming language: we tell the browser \"this is a heading\" with <h1>, \"this is a paragraph\" with <p>. The lesson \"HTML: Build Your First Page\" starts from zero.",
  },
  {
    match: /css/i,
    ar: "CSS هي لغة تنسيق الصفحة: الألوان والخطوط والمسافات. القاعدة فيها جزآن: المحدِّد (مثل h1) والخصائص بين قوسين معقوفين، مثل: h1 { color: blue; }. لا تنسَ الفاصلة المنقوطة بعد كل خاصية! جرّب درس «CSS: تنسيق الصفحة».",
    en: "CSS styles the page: colours, fonts, spacing. A rule has two parts: the selector (like h1) and declarations in braces: h1 { color: blue; }. Don't forget the semicolon after each declaration! Try the \"CSS: Styling the Page\" lesson.",
  },
  {
    match: /(جافا ?سكريبت|javascript|\bjs\b)/i,
    ar: "JavaScript هي لغة البرمجة الحقيقية في المتصفح: فيها متغيرات وشروط وحلقات ودوال. فيها تبدأ صفحتك «تفكّر» — تتخذ قرارات وتستجيب. عندنا أربعة دروس متدرجة فيها، تبدأ من «المتغيرات» وتنتهي بمشروع لعبة كاملة.",
    en: "JavaScript is the real programming language of the browser: variables, conditions, loops, functions. It's where your page starts to \"think\". We have four graded lessons, from \"Variables\" up to a complete game project.",
  },
  {
    match: /(متغير|variable)/i,
    ar: "المتغيّر صندوق له اسم نحفظ فيه قيمة: let age = 12; — الكلمة let تنشئ الصندوق، و age اسمه، و 12 قيمته. النصوص تحتاج علامتي تنصيص («let name = \"ليان\";») والأرقام لا تحتاجها — هذا أكثر خطأ شائع!",
    en: "A variable is a named box that stores a value: let age = 12; — let creates the box, age is its name, 12 is the value. Strings need quotes (let name = \"Layan\";) and numbers don't — mixing that up is the #1 beginner mistake!",
  },
  {
    match: /(حلقة|حلقات|loop|for\s*\(|while)/i,
    ar: "الحلقة تكرّر نفس الخطوات عدة مرات بدل كتابتها مرة بعد مرة. حلقة for لها ثلاثة أجزاء: for (let i = 1; i <= 10; i++) — البداية، وشرط الاستمرار، وخطوة التقدّم. تحذير: لو نسيت i++ ستدور الحلقة إلى الأبد!",
    en: "A loop repeats the same steps instead of writing them over and over. A for loop has three parts: for (let i = 1; i <= 10; i++) — where to start, when to keep going, how to advance. Warning: forget the i++ and it loops forever!",
  },
  {
    match: /(شرط|شروط|if|else|condition)/i,
    ar: "الشرط يجعل البرنامج يقرّر: if (score >= 90) { ... } else { ... } — إذا تحقق الشرط نفّذ الأول، وإلا نفّذ الثاني. انتبه: = وحدها تعني «خزّن القيمة»، أما === فتعني «قارن». استخدام = داخل if خطأ مشهور جداً.",
    en: "A condition lets the program decide: if (score >= 90) { ... } else { ... }. Careful: a single = means \"store this value\", while === means \"compare\". Using = inside an if is a classic bug.",
  },
  {
    match: /(دالة|دوال|function)/i,
    ar: "الدالة قطعة كود لها اسم: تكتبها مرة وتستدعيها كلما احتجتها. function add(a, b) { return a + b; } — الكلمة return تعيد النتيجة لمن استدعى الدالة. بدون return ستحصل على undefined!",
    en: "A function is named code you write once and call whenever needed. function add(a, b) { return a + b; } — return hands the result back to the caller. Without it you get undefined!",
  },
  {
    match: /(وسم|tag|<h1|<p>|<ol|<ul|<li)/i,
    ar: "الوسوم الأساسية: <h1> للعنوان الرئيسي، <p> للفقرة، <ol> لقائمة مرقّمة، <ul> لقائمة نقاط، و <li> لكل عنصر داخل القائمة. القاعدة الذهبية: كل وسم فتح يحتاج وسم إغلاق بشرطة مائلة، مثل </h1> — نسيانه أكثر خطأ نراه في التمارين!",
    en: "Core tags: <h1> main heading, <p> paragraph, <ol> numbered list, <ul> bulleted list, <li> each item. Golden rule: every opening tag needs a closing tag with a slash, like </h1> — forgetting it is the most common mistake we see!",
  },
  {
    match: /(نقاط|نقطة|points|ترتيب|متصدر|leaderboard)/i,
    ar: "تجمع النقاط بثلاث طرق: حلّ تمرين الدرس (20–50 نقطة، مرة واحدة لكل تمرين)، أول محاولة في اختبار الدرس، والمسابقات (الحل الصحيح الأسرع يأخذ أكثر). نقاطك تظهر أعلى الشاشة، وترتيبك في صفحة «المتصدرون».",
    en: "You earn points three ways: passing a lesson exercise (20–50 pts, once per exercise), your first quiz attempt, and competitions (correct + fast earns more). Your points show at the top of the screen, your rank on the Leaderboard page.",
  },
  {
    match: /(شارة|شارات|badge)/i,
    ar: "عندنا خمس شارات: HTML Starter (أول صفحة)، CSS Designer (تنسيق صفحة)، JS Beginner (أول برنامج)، Problem Solver (مشروع لعبة التخمين)، و AI Explorer (دروس الذكاء الاصطناعي). كل شارة تُفتح بإتمام تمرين درسها — تظهر في لوحتك وبجانب اسمك في المتصدرين.",
    en: "There are five badges: HTML Starter (first page), CSS Designer (styling), JS Beginner (first program), Problem Solver (the guessing game), and AI Explorer (the AI lessons). Each unlocks by passing its lesson's exercise.",
  },
  {
    match: /(مسابقة|مسابقات|competition)/i,
    ar: "المسابقة تحدٍّ برمجي قصير بوقت محدد. تدخل من صفحة «المسابقات»، تكتب حلّك في المحرّر، ولا يمكنك التسليم إلا إذا اجتاز حلّك كل الشروط. النقاط = نقاط الأساس ناقص خصم بسيط كلما تأخر التسليم — فالصحّة أولاً ثم السرعة.",
    en: "A competition is a short timed coding challenge. Enter from the Competitions page, write your solution, and you can only submit once it passes every requirement. Points = base points minus a small lateness penalty — correctness first, speed second.",
  },
  {
    match: /(حل|جاوب|جواب|solve|answer|واجب|homework).{0,30}(تمرين|exercise|لي|بدالي|عني)|حل لي|حلها|جاوبني عن التمرين/i,
    roles: ["student"],
    ar: "ما بقدر أعطيك الحل الجاهز — لو أعطيتك إياه ما رح تتعلم شيئاً، وهذا غش 🙂 لكن بقدر أساعدك تفكّر: استخدم زر «تلميح ذكي» داخل التمرين، أو اسألني عن المفهوم نفسه («كيف تعمل الحلقة؟») وأنا أشرحه لك.",
    en: "I can't hand you the answer — you'd learn nothing, and it's cheating 🙂 But I can help you think: use the AI Hint button inside the exercise, or ask me about the concept itself (\"how does a loop work?\") and I'll explain it.",
  },
  {
    match: /(خطأ|ما يشتغل|مش شغال|لا يعمل|error|bug|مش راضي)/i,
    ar: "خطوات تصحيح أي كود لا يعمل: 1) اضغط «شغّل الكود» واقرأ رسالة الخطأ في الأسفل — هي تقول لك أين المشكلة. 2) تأكد من وسوم الإغلاق والأقواس { } والفاصلة المنقوطة. 3) قارن كودك بالمثال في الدرس سطراً سطراً. 4) لو علقت، زر «تلميح ذكي» موجود لهذا السبب.",
    en: "Debugging steps: 1) Press Run and read the error message below — it tells you where the problem is. 2) Check closing tags, braces { }, and semicolons. 3) Compare your code to the lesson example line by line. 4) Stuck? That's what the AI Hint button is for.",
  },
  {
    match: /(دروس|درس|منهج|lesson|curriculum|شو في|ماذا يوجد)/i,
    ar: `المنهج عشرة دروس متدرّجة: ${LESSONS.slice(0, 5).map((l) => l.title_ar).join("، ")}... وحتى مشروع لعبة كاملة ومقدمة آمنة للذكاء الاصطناعي. تجدها كلها في صفحة «الدروس»، وكل درس فيه شرح ومثال وتمرين واختبار.`,
    en: `The curriculum is ten graded lessons: ${LESSONS.slice(0, 5).map((l) => l.title_en).join(", ")}... up to a full game project and a safe intro to AI. Find them on the Lessons page — each has content, an example, an exercise, and a quiz.`,
  },
  {
    match: /(ذكاء اصطناعي|الذكاء|\bai\b|chatgpt|جي بي تي)/i,
    ar: "الذكاء الاصطناعي أداة قوية لكنها تتوقع الإجابة الأرجح — وقد تخطئ بثقة تامة («الهلوسة»). القواعد الذهبية: لا تشارك معلوماتك الشخصية أبداً، تحقّق من كل معلومة، واطلب تلميحاً لا حلاً جاهزاً. درس «مقدمة آمنة للذكاء الاصطناعي» يغطي هذا كله.",
    en: "AI is a powerful tool, but it predicts the likeliest answer — and can be confidently wrong (\"hallucination\"). Golden rules: never share personal info, verify everything, ask for hints not finished answers. The \"Safe Introduction to AI\" lesson covers all of this.",
  },
  // ── Teacher-specific ──
  {
    match: /(شعبة|صف جديد|create class|إنشاء)/i,
    roles: ["teacher", "admin"],
    ar: "لإنشاء شعبة: من لوحة المعلم اضغط «إنشاء شعبة»، اختر الاسم والصف. بعدها أضف الطلاب واحداً واحداً بالاسم الأول والرقم المدرسي فقط (لا نطلب أي بيانات شخصية أخرى — هذه سياسة خصوصية مقصودة)، ثم أسند أول درس وسيظهر عند الطلاب فوراً.",
    en: "To create a class: from the teacher dashboard press \"Create class\", pick a name and grade. Then add students by first name and school ID only (we deliberately collect nothing else), and assign the first lesson — it appears for students immediately.",
  },
  {
    match: /(أخطاء شائعة|common mistakes|وين أشوف|مين ما فهم)/i,
    roles: ["teacher", "admin"],
    ar: "لوحة «الأخطاء الشائعة» في لوحة المعلم تجمع الفحوصات التي يفشل فيها طلابك فعلياً — مثلاً «11 طالباً نسوا وسم الإغلاق». راجعها قبل الحصة وستعرف بالضبط ماذا تعيد شرحه. هذه أسرع طريقة لتحضير حصة مبنية على بيانات حقيقية.",
    en: "The Common Mistakes panel aggregates the exact checks your students are failing — e.g. \"11 students forgot the closing tag\". Review it before class and you'll know precisely what to re-teach.",
  },
  {
    match: /(اختبار|كويز|quiz|توليد)/i,
    roles: ["teacher", "admin"],
    ar: "لإنشاء اختبار بسرعة: زر «توليد اختبار بالذكاء الاصطناعي» في لوحة المعلم يولّد أسئلة من أي درس (اختيار من متعدد، صح/خطأ، فهم كود) مع الإجابة والشرح. راجعها ثم اعتمدها كاختبار للشعبة وسيظهر عند طلابك في «اختبارات قادمة».",
    en: "To build a quiz fast: the \"Generate quiz with AI\" button drafts questions from any lesson (MCQ, true/false, code understanding) with answers and explanations. Review them, approve as a class quiz, and it appears in your students' \"Upcoming quizzes\".",
  },
  {
    match: /(تلميحات|أوقف|disable|إيقاف|hints)/i,
    roles: ["teacher", "admin"],
    ar: "مفتاح «التلميحات الذكية للطلاب» في لوحة المعلم يوقف تلميحات الذكاء الاصطناعي لشعبة كاملة — مفيد أثناء الامتحانات أو حين تريدهم يجرّبون بلا مساعدة. الإيقاف فوري ومن جهة الخادم: زر التلميح عند الطالب يرفض مباشرة. وكل تفاعلات الذكاء الاصطناعي مسجّلة لك في «سجل الذكاء الاصطناعي».",
    en: "The \"AI hints for students\" switch turns AI hints off for a whole class — useful during assessments. It's enforced server-side: the student's hint button refuses instantly. And every AI interaction is logged for you in the AI activity log.",
  },
  // ── Admin-specific ──
  {
    match: /(تقرير|تقارير|report|متوسط|أداء)/i,
    roles: ["admin", "teacher"],
    ar: "صفحة «التقارير» تعرض: أداء كل شعبة (نسبة الإكمال ومتوسط الاختبارات)، أداء كل درس (نسبة النجاح وعدد المحاولات)، والدروس الأكثر صعوبة على مستوى المدرسة. زر «تصدير CSV» يعطيك الجداول جاهزة لـ Excel لعرضها على مجلس الإدارة أو أولياء الأمور.",
    en: "The Reports page shows per-class performance (completion + quiz averages), per-lesson pass rates and attempts, and the hardest lessons school-wide. The CSV export gives you Excel-ready tables for the board or parents.",
  },
  {
    match: /(خصوصية|privacy|بيانات الطلاب|أمان)/i,
    ar: "خصوصية الطلاب مفروضة في قاعدة البيانات نفسها، ليست مجرد وعد: لا يوجد مكان أصلاً لتخزين اسم عائلة الطالب أو بريده أو هاتفه — فقط الاسم الأول والرقم المدرسي. وكل تفاعل مع الذكاء الاصطناعي مسجّل ليطّلع عليه المعلم، ويستطيع المعلم إيقاف الذكاء الاصطناعي لأي شعبة.",
    en: "Student privacy is enforced in the database itself, not just promised: there is literally nowhere to store a student's surname, email, or phone — only a first name and school ID. Every AI interaction is logged for teacher review, and teachers can switch AI off per class.",
  },
];

/** Words that clearly signal an off-topic request; checked before the KB. */
const OFF_TOPIC =
  /(كرة القدم|مباراة|فيلم|أغنية|مسلسل|سياسة|انتخابات|حرب|دين\b|فتوى|حبيب|حب\b|زواج|طبخ|وصفة|فورت?نايت|ماين ?كرافت|football|movie|song|politics|election|war|dating|recipe|fortnite|minecraft|tiktok|تيك توك)/i;

function offTopicReply(role: Role, lang: Lang): string {
  if (lang === "ar") {
    const suggest =
      role === "student"
        ? "اسألني مثلاً: «ما الفرق بين let و const؟» أو «كيف أفتح شارة جديدة؟»"
        : role === "teacher"
          ? "اسألني مثلاً: «كيف أسند درساً للشعبة؟» أو «كيف أولّد اختباراً؟»"
          : "اسألني مثلاً: «كيف أقرأ تقرير أداء الشعب؟»";
    return `أنا مساعد تعليمي متخصص بالبرمجة والمنصة فقط، فما بقدر أساعدك بهذا الموضوع 🙂 ${suggest}`;
  }
  const suggest =
    role === "student"
      ? 'Try: "What\'s the difference between let and const?" or "How do I unlock a badge?"'
      : role === "teacher"
        ? 'Try: "How do I assign a lesson?" or "How do I generate a quiz?"'
        : 'Try: "How do I read the class performance report?"';
  return `I'm a learning assistant for coding and this platform only, so I can't help with that 🙂 ${suggest}`;
}

/** The deterministic engine. Exported for tests. */
export function demoChatReply(role: Role, message: string, lang: Lang): string {
  const text = message.trim();

  if (OFF_TOPIC.test(text)) return offTopicReply(role, lang);

  for (const entry of KB) {
    if (entry.roles && !entry.roles.includes(role)) continue;
    if (entry.match.test(text)) return lang === "ar" ? entry.ar : entry.en;
  }

  return offTopicReply(role, lang);
}

// ── OpenAI engine ───────────────────────────────────────────────────────────

interface OpenAiMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

async function openAiChatReply(role: Role, turns: ChatTurn[], lang: Lang): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  // Only the recent window: a school chatbot doesn't need long memory, and a
  // short window keeps each call cheap and the blast radius of any prompt
  // injection small.
  const history: OpenAiMessage[] = turns.slice(-8).map((t) => ({ role: t.role, content: t.content }));

  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_CHAT_MODEL || "gpt-4o-mini",
        messages: [{ role: "system", content: systemPromptFor(role, lang) }, ...history],
        temperature: 0.4,
        max_tokens: 500,
      }),
      signal: AbortSignal.timeout(20_000),
    });

    if (!res.ok) {
      console.error(`[chatbot] OpenAI ${res.status}: ${(await res.text()).slice(0, 300)}`);
      return null;
    }

    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content?.trim() || null;
  } catch (error) {
    console.error("[chatbot] OpenAI request failed:", error);
    return null;
  }
}

export interface ChatReply {
  text: string;
  /** Which engine actually answered — shown as a small label in the UI. */
  engine: "openai" | "demo";
}

/**
 * Main entry. Tries the live model when configured; any failure (no key, quota,
 * timeout, network) falls back to the rule-based engine so the chatbot never
 * shows a student an error screen.
 */
export async function chatReply(role: Role, turns: ChatTurn[], lang: Lang): Promise<ChatReply> {
  const last = turns.filter((t) => t.role === "user").at(-1);
  if (!last) {
    return { text: demoChatReply(role, "hello", lang), engine: "demo" };
  }

  // The off-topic blocklist runs BEFORE the model, whichever engine is live:
  // no token is spent on, and no model answer is generated for, a clearly
  // out-of-scope request from a child.
  if (OFF_TOPIC.test(last.content)) {
    return { text: offTopicReply(role, lang), engine: "demo" };
  }

  const live = await openAiChatReply(role, turns, lang);
  if (live) return { text: live, engine: "openai" };

  return { text: demoChatReply(role, last.content, lang), engine: "demo" };
}
