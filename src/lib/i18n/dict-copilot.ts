/**
 * Strings for the teacher copilot (/copilot) — the five AI tools a teacher
 * actually reaches for on a Sunday evening.
 *
 * Two rules govern the Arabic here. First, it is written to a teacher who runs
 * a classroom well but does not think of themselves as technical: no "prompt",
 * no "توكن", no "موديل". Second — and this is the one that matters — every
 * screen states what the AI did *not* do: the exercise was not published, the
 * rejected checks were rejected for a stated reason, the parent letter is an
 * unsigned draft. A teacher trusts a tool that shows its own limits before they
 * discover them.
 */
export const copilotDict = {
  ar: {
    // ── Page + navigation ──────────────────────────────────────────────────
    "cp.page.title": "مساعد المعلّم",
    "cp.page.subtitle": "خمس أدوات تختصر تحضير الأحد: تمارين، تحديات، تقرير شعبة، تشخيص طالب، ورسالة لولي الأمر.",
    "cp.page.noClasses": "لم تُسنَد إليك شعبة بعد. أنشئ شعبة من صفحة المعلم لتعمل أدوات التقارير والتشخيص.",

    "cp.tab.exercise": "مولّد التمارين",
    "cp.tab.exercise.hint": "من وصف بالعربية إلى تمرين مُصحَّح آلياً",
    "cp.tab.challenge": "مولّد التحديات",
    "cp.tab.challenge.hint": "تحدٍّ قصير يُنشر لشعبتك",
    "cp.tab.insights": "تقرير الشعبة الذكي",
    "cp.tab.insights.hint": "أين تقف شعبتك، وما الخطوة التالية",
    "cp.tab.diagnosis": "تشخيص طالب",
    "cp.tab.diagnosis.hint": "قراءة في أداء طالب واحد",
    "cp.tab.parent": "رسالة لولي الأمر",
    "cp.tab.parent.hint": "مسودة تعدّلها وتوقّعها",

    // ── Shared ─────────────────────────────────────────────────────────────
    "cp.c.class": "الشعبة",
    "cp.c.student": "الطالب",
    "cp.c.lesson": "الدرس",
    "cp.c.copy": "انسخ النص",
    "cp.c.copied": "تم النسخ",
    "cp.c.generating": "جارٍ التوليد...",
    "cp.c.patience": "قد يستغرق هذا بين خمس وعشرين ثانية. اترك الصفحة مفتوحة.",
    "cp.c.noClasses": "لا توجد شعبة لتختارها.",
    "cp.c.noStudents": "لا يوجد طلاب في هذه الشعبة بعد.",
    "cp.c.failedTitle": "لم نتمكّن من التوليد",
    "cp.c.failedBody":
      "خاصيّات الذكاء الاصطناعي تحتاج مفتاح ANTHROPIC_API_KEY في إعدادات الخادم. إن كان المفتاح مضبوطاً فالأرجح أن مخرجات النموذج لم تجتز فحص الصحة عندنا — أعد المحاولة، وغالباً تنجح من المرة الثانية.",

    // ── 1. Exercise generator ──────────────────────────────────────────────
    "cp.ex.title": "مولّد التمارين",
    "cp.ex.subtitle": "اكتب ما تريده بلغتك، واحصل على تمرين كامل بفحوصات تصحيح آلي جرّبناها قبل أن نعرضها عليك.",
    "cp.ex.brief": "ماذا تريد من الطالب أن يفعل؟",
    "cp.ex.briefPlaceholder": "مثلاً: بدّي تمرين على الحلقات لصف ثامن يطبع جدول الضرب من ١ إلى ١٠.",
    "cp.ex.examples": "أو ابدأ من أحد هذه:",
    "cp.ex.example1": "بدّي تمرين على الحلقات لصف ثامن يطبع جدول الضرب",
    "cp.ex.example2": "تمرين على الجُمل الشرطية: يحدّد إذا كان العدد زوجياً أم فردياً",
    "cp.ex.example3": "تمرين على القوائم لصف تاسع: يحسب معدّل علامات الطالب",
    "cp.ex.example4": "تمرين بسيط على الدوال: دالة تحسب مساحة المستطيل",
    "cp.ex.grade": "الصف",
    "cp.ex.action": "أنشئ التمرين",
    "cp.ex.generating": "جارٍ تحضير التمرين...",
    "cp.ex.needBrief": "اكتب وصفاً قصيراً للتمرين أولاً.",

    "cp.ex.draftBadge": "مسودة للمراجعة",
    "cp.ex.notSaved": "هذه مسودة لم تُحفَظ ولم يرها أي طالب. اقرأها، وإن أعجبتك انسخها إلى تمرين الشعبة.",
    "cp.ex.instructions": "نصّ التمرين كما سيقرأه الطالب",
    "cp.ex.points": "{count} نقطة",
    "cp.ex.starter": "الكود المبدئي",
    "cp.ex.starterNote": "هذا ما يفتح عليه الطالب محرّره.",
    "cp.ex.checks": "فحوصات التصحيح ({count})",
    "cp.ex.checksNote": "كل فحص يُطبَّق آلياً على حلّ الطالب، والتلميح يظهر له عند رسوبه في ذلك الفحص.",
    "cp.ex.checkHint": "التلميح:",
    "cp.ex.hints": "سلّم التلميحات ({count})",
    "cp.ex.hintsNote": "تُفتَح للطالب واحداً تلو الآخر، من الإشارة العامة إلى الأقرب للحل.",

    "cp.ex.solution": "الحل النموذجي — للمعلّم فقط",
    "cp.ex.solutionNote": "هذا الحل لا يصل الطالب في أي حال. نستخدمه نحن لتجربة الفحوصات قبل عرضها عليك.",
    "cp.ex.solutionShow": "أظهر الحل",
    "cp.ex.solutionHide": "أخفِ الحل",

    "cp.ex.rejected": "رفضنا {count} من فحوصات النموذج",
    "cp.ex.rejectedWhy":
      "قبل أن نعرض التمرين، نشغّل كل فحص مرّتين: مرّة على الكود المبدئي الفارغ ومرّة على الحل النموذجي. أي فحص ينجح على القالب الفارغ فهو لا يقيس شيئاً، وأي فحص يرسب على حل صحيح فهو ظالم — ونحذف الاثنين. هذا ما يمنع التمرين من أن يرسّب طالباً حلّه سليم.",
    "cp.ex.rejectedNone": "اجتازت كل الفحوصات تجربتنا الآلية: لم يُرفَض أي فحص في هذه المسودة.",

    // ── 2. Challenge generator ─────────────────────────────────────────────
    "cp.ch.title": "مولّد التحديات",
    "cp.ch.subtitle": "تمرين قصير للتسخين أو لآخر الحصة، يُنشَر مباشرة لطلاب الشعبة التي تختارها.",
    "cp.ch.kind": "نوع التحدي",
    "cp.ch.kind.parsons": "ترتيب الكود",
    "cp.ch.kind.predict_output": "توقّع المخرجات",
    "cp.ch.kind.bug_hunt": "صيد الأخطاء",
    "cp.ch.kind.fill_blanks": "أكمل الكود",
    "cp.ch.action": "أنشئ التحدي وانشره",
    "cp.ch.generating": "جارٍ إنشاء التحدي...",
    "cp.ch.published": "نُشر التحدي لطلاب الشعبة",
    "cp.ch.goto": "افتح صفحة التحديات",
    "cp.ch.note":
      "التحدي يُحفَظ فور إنشائه، لأنه تدريب خفيف لا علامة عليه — ولأن كل نوع منه يمرّ بفحص بنيوي قبل الحفظ. أما التمارين المُقيَّمة فتبقى مسودة تراجعها بنفسك.",

    // ── 3. Class insights ──────────────────────────────────────────────────
    "cp.ins.title": "تقرير الشعبة الذكي",
    "cp.ins.subtitle": "أين تقف شعبتك فعلاً، وما الذي يستحق حصّة كاملة الأسبوع القادم.",
    "cp.ins.action": "حلّل الشعبة",
    "cp.ins.generating": "جارٍ قراءة بيانات الشعبة...",
    "cp.ins.grounding":
      "التقرير مبنيّ على بيانات شعبتك وحدها: الفحوصات التي رسب فيها طلابك فعلاً، ونسب إتقان المهارات، ونسبة الإكمال. ليس قالباً جاهزاً ولا نصائح عامة.",

    // ── 4. Student diagnosis ───────────────────────────────────────────────
    "cp.diag.title": "تشخيص طالب",
    "cp.diag.subtitle": "قراءة في أداء طالب واحد: أين تحديداً يتعثّر، وبماذا تبدأ معه.",
    "cp.diag.action": "شخّص الطالب",
    "cp.diag.generating": "جارٍ قراءة سجلّ الطالب...",
    "cp.diag.grounding":
      "مبنيّ على محاولات الطالب وتماريه واختباراته ومهاراته المُثبَتة. حيث لا توجد أدلّة كافية، يقول التشخيص ذلك بدل أن يخمّن.",

    // ── 5. Parent message ──────────────────────────────────────────────────
    "cp.parent.title": "رسالة لولي الأمر",
    "cp.parent.subtitle": "مسودة رسالة عن تقدّم الطالب، تعدّلها بلغتك وتوقّعها باسمك قبل أن ترسلها.",
    "cp.parent.action": "اكتب المسودة",
    "cp.parent.generating": "جارٍ صياغة الرسالة...",
    "cp.parent.draftLabel": "مسودة — عدّلها قبل الإرسال",
    "cp.parent.editHint": "النص قابل للتعديل هنا. غيّر ما شئت، أضف تحيّتك وتوقيعك، ثم انسخه.",
    "cp.parent.privacy":
      "الرسالة تذكر الاسم الأول فقط، ولا تقارن الطالب بزملائه — لأن النظام لا يحفظ اسم العائلة أصلاً، ولا نُرسل ترتيب الطالب في الشعبة إلى النموذج.",
    "cp.parent.regenerate": "اكتب مسودة أخرى",
  } as Record<string, string>,

  en: {
    // ── Page + navigation ──────────────────────────────────────────────────
    "cp.page.title": "Teacher copilot",
    "cp.page.subtitle":
      "Five tools that give you your Sunday back: exercises, challenges, a class report, a student diagnosis, and a note home.",
    "cp.page.noClasses": "No class is assigned to you yet. Create one from the teacher page to use the report and diagnosis tools.",

    "cp.tab.exercise": "Exercise generator",
    "cp.tab.exercise.hint": "From a plain description to an auto-graded exercise",
    "cp.tab.challenge": "Challenge generator",
    "cp.tab.challenge.hint": "A short challenge published to your class",
    "cp.tab.insights": "Class report",
    "cp.tab.insights.hint": "Where your class stands, and what comes next",
    "cp.tab.diagnosis": "Student diagnosis",
    "cp.tab.diagnosis.hint": "A read on one student's work",
    "cp.tab.parent": "Message to a parent",
    "cp.tab.parent.hint": "A draft you edit and sign",

    // ── Shared ─────────────────────────────────────────────────────────────
    "cp.c.class": "Class",
    "cp.c.student": "Student",
    "cp.c.lesson": "Lesson",
    "cp.c.copy": "Copy text",
    "cp.c.copied": "Copied",
    "cp.c.generating": "Generating...",
    "cp.c.patience": "This takes between five and twenty-five seconds. Keep the page open.",
    "cp.c.noClasses": "There is no class to choose.",
    "cp.c.noStudents": "This class has no students yet.",
    "cp.c.failedTitle": "We couldn't generate this",
    "cp.c.failedBody":
      "The AI features need an ANTHROPIC_API_KEY in the server settings. If the key is set, the model's output most likely failed our validation — try again, and it usually works the second time.",

    // ── 1. Exercise generator ──────────────────────────────────────────────
    "cp.ex.title": "Exercise generator",
    "cp.ex.subtitle":
      "Describe what you want in your own words and get a complete exercise, with auto-grading checks we tested before showing them to you.",
    "cp.ex.brief": "What should the student do?",
    "cp.ex.briefPlaceholder": "e.g. I want a loops exercise for grade 8 that prints the times table from 1 to 10.",
    "cp.ex.examples": "Or start from one of these:",
    "cp.ex.example1": "A loops exercise for grade 8 that prints the times table",
    "cp.ex.example2": "An if-statement exercise: decide whether a number is odd or even",
    "cp.ex.example3": "A lists exercise for grade 9: work out a student's average mark",
    "cp.ex.example4": "A simple functions exercise: a function that returns a rectangle's area",
    "cp.ex.grade": "Grade",
    "cp.ex.action": "Generate the exercise",
    "cp.ex.generating": "Preparing the exercise...",
    "cp.ex.needBrief": "Write a short description first.",

    "cp.ex.draftBadge": "Draft for review",
    "cp.ex.notSaved": "This draft is not saved and no student has seen it. Read it, and copy it into a class exercise if you like it.",
    "cp.ex.instructions": "The brief as the student will read it",
    "cp.ex.points": "{count} points",
    "cp.ex.starter": "Starter code",
    "cp.ex.starterNote": "This is what the student's editor opens with.",
    "cp.ex.checks": "Grading checks ({count})",
    "cp.ex.checksNote": "Each check runs automatically against the student's answer, and its hint appears when they fail it.",
    "cp.ex.checkHint": "Hint:",
    "cp.ex.hints": "Hint ladder ({count})",
    "cp.ex.hintsNote": "Released to the student one at a time, from a nudge to nearly the answer.",

    "cp.ex.solution": "Sample solution — teacher only",
    "cp.ex.solutionNote": "This never reaches a student. We use it to test the checks before showing them to you.",
    "cp.ex.solutionShow": "Show the solution",
    "cp.ex.solutionHide": "Hide the solution",

    "cp.ex.rejected": "We rejected {count} of the model's checks",
    "cp.ex.rejectedWhy":
      "Before showing you the exercise we run every check twice: once against the empty starter code and once against the sample solution. A check that passes the empty template measures nothing, and a check that fails a correct answer is unfair — we discard both. This is what stops a generated exercise from failing a student whose answer was right.",
    "cp.ex.rejectedNone": "Every check survived our dry run: nothing was rejected in this draft.",

    // ── 2. Challenge generator ─────────────────────────────────────────────
    "cp.ch.title": "Challenge generator",
    "cp.ch.subtitle": "A short warm-up or end-of-lesson challenge, published straight to the class you pick.",
    "cp.ch.kind": "Challenge type",
    "cp.ch.kind.parsons": "Reorder the code",
    "cp.ch.kind.predict_output": "Predict the output",
    "cp.ch.kind.bug_hunt": "Bug hunt",
    "cp.ch.kind.fill_blanks": "Fill in the code",
    "cp.ch.action": "Generate and publish",
    "cp.ch.generating": "Creating the challenge...",
    "cp.ch.published": "Published to your class",
    "cp.ch.goto": "Open the challenges page",
    "cp.ch.note":
      "A challenge saves immediately because it is ungraded practice — and because every type is structurally validated before it is stored. Graded exercises stay drafts you review yourself.",

    // ── 3. Class insights ──────────────────────────────────────────────────
    "cp.ins.title": "Class report",
    "cp.ins.subtitle": "Where your class actually stands, and what deserves a full period next week.",
    "cp.ins.action": "Analyse the class",
    "cp.ins.generating": "Reading the class data...",
    "cp.ins.grounding":
      "Built from your class's own data: the checks your students actually failed, their skill mastery, and completion rates. Not a template, and not generic advice.",

    // ── 4. Student diagnosis ───────────────────────────────────────────────
    "cp.diag.title": "Student diagnosis",
    "cp.diag.subtitle": "A read on one student: where exactly they get stuck, and what to start with.",
    "cp.diag.action": "Diagnose",
    "cp.diag.generating": "Reading the student's record...",
    "cp.diag.grounding":
      "Built from this student's attempts, exercises, quizzes, and proven skills. Where there isn't enough evidence, the diagnosis says so instead of guessing.",

    // ── 5. Parent message ──────────────────────────────────────────────────
    "cp.parent.title": "Message to a parent",
    "cp.parent.subtitle": "A draft note about the student's progress — edit it in your own voice and sign it before sending.",
    "cp.parent.action": "Write the draft",
    "cp.parent.generating": "Drafting the message...",
    "cp.parent.draftLabel": "Draft — edit before sending",
    "cp.parent.editHint": "The text is editable here. Change what you like, add your greeting and signature, then copy it.",
    "cp.parent.privacy":
      "The message uses the first name only and never compares the student to classmates — the platform doesn't store a surname, and we don't send class rankings to the model.",
    "cp.parent.regenerate": "Write another draft",
  } as Record<string, string>,
};
