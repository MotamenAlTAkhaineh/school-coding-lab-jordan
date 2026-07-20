/**
 * Strings for the content studio (/studio) — the three generators that let a
 * teacher add to the curriculum instead of only picking from it.
 *
 * The Arabic here is written to a Jordanian teacher preparing Sunday's class,
 * not to a software user. Two rules carry over from the copilot dictionary and
 * one is new. First: no jargon — no "prompt", no "model", no "token". Second:
 * every screen says what the tool did *not* do, and in this studio that is the
 * whole point, because one of the three generators holds its output back for
 * review and two publish immediately. If a teacher cannot tell those apart
 * before pressing the button, the studio has failed. Third, and new: the upload
 * copy names *a phone photo of a textbook page* explicitly. It is the most
 * common file a teacher here actually has, and leaving it to be discovered
 * means it never gets discovered.
 */
export const studioDict = {
  ar: {
    // ── Page + rail ────────────────────────────────────────────────────────
    "st.page.title": "استوديو المحتوى",
    "st.page.subtitle":
      "من عنوان وموضوع — أو من صورة صفحة الكتاب على هاتفك — إلى درس كامل أو اختبار أو مسابقة تُضاف إلى منهج مدرستك.",
    "st.page.noClasses": "لم تُسنَد إليك شعبة بعد. أنشئ شعبة من صفحة المعلم أولاً حتى تستطيع نشر ما تولّده.",

    "st.tab.lesson": "مولّد الدروس",
    "st.tab.lesson.hint": "درس كامل: شرح، مثال، تمرين مصحَّح آلياً، واختبار",
    "st.tab.quiz": "مولّد الاختبارات من ملف",
    "st.tab.quiz.hint": "ارفع ورقة عمل أو صفحة كتاب، واحصل على اختبار لشعبتك",
    "st.tab.competition": "مولّد المسابقات",
    "st.tab.competition.hint": "تحدٍّ على مستوى المدرسة بمدّة تحدّدها أنت",

    // ── The shared brief ───────────────────────────────────────────────────
    "st.brief.title": "عنوان الدرس (اختياري)",
    "st.brief.titlePlaceholder": "مثلاً: الحلقات في بايثون — الحصة الأولى",
    "st.brief.titleNote": "اتركه فارغاً وسنقترح عنواناً مناسباً.",
    "st.brief.topic": "الموضوع",
    "st.brief.topicPlaceholder":
      "اشرح بلغتك ماذا تريد أن يتعلّم الطالب. مثلاً: بدّي درس على الحلقات يبدأ من عدّ الطلاب في الصف وينتهي بجدول الضرب.",
    "st.brief.topicOptional": "الموضوع أو الملف — واحد منهما يكفي، والاثنان معاً أفضل.",
    "st.brief.grade": "الصف",
    "st.brief.gradeWhy": "الصف ليس رقماً على الورق: نخبر الذكاء الاصطناعي بما تعلّمه طلاب هذا الصف فعلاً وما لم يصلوا إليه بعد.",
    "st.brief.needSomething": "اكتب الموضوع أو أرفق ملفاً قبل البدء — نحتاج واحداً منهما على الأقل.",

    "st.grade.5": "عمر ١٠–١١، لم يبرمج من قبل. ترتيب وخطوات وتفكير خوارزمي، بلا كود بعد.",
    "st.grade.6": "عمر ١١–١٢. بداية HTML و CSS: الوسوم والعناوين والألوان. لم يصل إلى المتغيّرات.",
    "st.grade.7": "عمر ١٢–١٣. يتقن HTML الأساسي، ويبدأ المتغيّرات والشروط. لم يصل إلى الحلقات.",
    "st.grade.8": "عمر ١٣–١٤. يعرف المتغيّرات والشروط، ويبدأ الحلقات والمشاريع الصغيرة.",
    "st.grade.9": "عمر ١٤–١٥. يعرف الحلقات والقوائم، ويبني مشروعاً صغيراً كاملاً. لا تخاطبه كطفل.",
    "st.grade.10": "عمر ١٥–١٦، أنضج طلاب المنصة. مسائل مفتوحة ونقاش حقيقي، وربط بما بعد المدرسة.",

    // ── Upload ─────────────────────────────────────────────────────────────
    "st.up.label": "ملف مرفق (اختياري)",
    "st.up.help":
      "ارفع ما بين يديك: ورقة عمل، ملف PDF، أو **صورة لصفحة الكتاب من كاميرا هاتفك** — الصورة تكفي، ولا حاجة لطباعة أو مسح ضوئي.",
    "st.up.drop": "اسحب الملف إلى هنا",
    "st.up.or": "أو",
    "st.up.browse": "اختر ملفاً",
    "st.up.dropping": "أفلِت الملف هنا",
    "st.up.types": "المقبول: PDF، صور (PNG، JPG، WEBP، GIF)، أو ملف نصي (TXT، MD). الحد الأقصى ٨ ميغابايت.",
    "st.up.remove": "أزل الملف",
    "st.up.badType": "هذا النوع من الملفات غير مدعوم. المقبول: PDF، أو صورة (PNG، JPG، WEBP، GIF)، أو ملف نصي (TXT، MD).",
    "st.up.tooBig": "حجم الملف أكبر من ٨ ميغابايت. جرّب صورة واحدة للصفحة بدل عدّة صفحات، أو اضغط الملف.",

    // ── Shared feedback ────────────────────────────────────────────────────
    "st.c.pending": "هذا العمل الأثقل في المنصة: يستغرق عادةً بين ٢٠ و ٦٠ ثانية. اترك الصفحة مفتوحة.",
    "st.c.elapsed": "مضت {seconds} ثانية...",
    "st.c.stillWorking": "ما زلنا نعمل — التوليد الطويل غالباً يعني نتيجة أدقّ.",
    "st.c.failedTitle": "لم نتمكّن من التوليد",
    "st.c.failedBody":
      "خاصيّات الذكاء الاصطناعي تحتاج مفتاح ANTHROPIC_API_KEY في إعدادات الخادم. إن كان المفتاح مضبوطاً فالأرجح أن المخرجات لم تجتز فحص الصحة عندنا — أعد المحاولة، وغالباً تنجح من المرة الثانية. إن كنت أرفقت صورة، تأكّد أن النص فيها واضح.",

    "st.v.none": "اجتازت كل الفحوصات تجربتنا الآلية: لم يُرفَض أي فحص في هذه المسودة.",
    "st.v.rejected": "رفضنا {count} من الفحوصات المولَّدة",
    "st.v.why":
      "قبل أن نعرض عليك أي شيء، نجرّب كل فحص مرّتين: مرّة على الكود المبدئي — ويجب أن يرفضه — ومرّة على الحل النموذجي، ويجب أن يقبله. أي فحص يفشل في ذلك نحذفه، حتى لا يُظلَم طالب بإجابة صحيحة تُرفَض.",

    // ── 1. Lesson generator ────────────────────────────────────────────────
    "st.ls.title": "مولّد الدروس",
    "st.ls.subtitle": "درس كامل يُضاف إلى مكتبة مدرستك: خطوات شرح، مثال بالكود، تمرين مصحَّح آلياً، واختبار قصير.",
    "st.ls.action": "أنشئ الدرس",
    "st.ls.generating": "جارٍ بناء الدرس...",
    "st.ls.nothingPublished": "التوليد لا ينشر شيئاً. ستقرأ الدرس أولاً، ثم تقرّر بنفسك أين يُنشر — أو تحذفه.",

    "st.ls.draftBadge": "مسودة للمراجعة — غير منشورة",
    "st.ls.minutes": "{count} دقيقة",
    "st.ls.diff.beginner": "مبتدئ",
    "st.ls.diff.intermediate": "متوسط",
    "st.ls.steps": "خطوات الشرح ({count})",
    "st.ls.stepExample": "مثال بالكود",
    "st.ls.exercise": "التمرين المصحَّح آلياً",
    "st.ls.instructions": "التعليمات كما سيقرأها الطالب",
    "st.ls.starter": "الكود المبدئي",
    "st.ls.starterNote": "يبدأ الطالب من هنا. مكتوب ليعمل، ويترك عملاً حقيقياً لينجزه.",
    "st.ls.checks": "فحوصات التصحيح ({count})",
    "st.ls.checkHint": "التلميح عند الفشل:",
    "st.ls.hints": "سلّم التلميحات ({count})",
    "st.ls.hintsNote": "تُفتح واحداً تلو الآخر، من إشارة خفيفة إلى توجيه واضح — ولا يحتوي أيّها الحل جاهزاً.",
    "st.ls.quiz": "أسئلة الاختبار ({count})",
    "st.ls.correct": "الإجابة الصحيحة",
    "st.ls.explanation": "الشرح:",
    "st.ls.solution": "الحل النموذجي — للمعلّم فقط",
    "st.ls.solutionShow": "أظهر",
    "st.ls.solutionHide": "أخفِ",
    "st.ls.solutionNote": "لا يراه الطالب في أي حال. نستخدمه للتأكد أن الفحوصات تقبل حلاً صحيحاً.",

    "st.ls.publishTitle": "أين تريد نشر هذا الدرس؟",
    "st.ls.publishNote": "بعد النشر يظهر الدرس في مكتبة الدروس، ويظهر اختباره في قائمة الطلاب.",
    "st.ls.scope": "نطاق النشر",
    "st.ls.wholeSchool": "كل المدرسة",
    "st.ls.publish": "انشر الدرس",
    "st.ls.publishing": "جارٍ النشر...",
    "st.ls.discard": "احذف المسودة",
    "st.ls.publishedTitle": "نُشر الدرس ✅",
    "st.ls.publishedBody": "صار الدرس في المكتبة، ومتاحاً لمن اخترتهم.",
    "st.ls.openLesson": "افتح الدرس",
    "st.ls.publishFailed": "تعذّر النشر. قد تكون المسودة انتهت صلاحيتها — أعد التوليد.",

    // ── 2. Quiz generator ──────────────────────────────────────────────────
    "st.qz.title": "مولّد الاختبارات من ملف",
    "st.qz.subtitle": "صوّر صفحتين من الكتاب أو ارفع ورقة عمل، واحصل على اختبار مبني عليها بالضبط.",
    "st.qz.action": "أنشئ الاختبار وانشره",
    "st.qz.generating": "جارٍ كتابة الأسئلة...",
    "st.qz.immediate":
      "انتبه: هذا الاختبار يُنشر فور توليده لشعبة تختارها، بمهلة أسبوع. ستراه بعد ذلك مباشرة لتراجعه، ويمكنك تعديل الموعد من صفحة المعلم.",
    "st.qz.needClass": "اختر شعبة أولاً — الاختبار يُنشر لشعبة بعينها لا للمدرسة كلها.",
    "st.qz.doneTitle": "نُشر الاختبار ✅",
    "st.qz.doneBody": "ظهر الآن في قائمة الاختبارات القادمة عند طلاب الشعبة، بمهلة أسبوع من اليوم.",
    "st.qz.questions": "الأسئلة ({count})",

    // ── 3. Competition generator ───────────────────────────────────────────
    "st.co.title": "مولّد المسابقات",
    "st.co.subtitle": "تحدٍّ واحد ممتع لكل طلاب المدرسة، بفحوصات تتحقّق من الأساسيات وتترك للطالب مساحة يبدع فيها.",
    "st.co.action": "أنشئ المسابقة وأطلقها",
    "st.co.generating": "جارٍ تصميم التحدي...",
    "st.co.immediate": "انتبه: المسابقة تنطلق فور توليدها لكل طلاب المدرسة، وتبدأ من هذه اللحظة.",
    "st.co.days": "المدّة (بالأيام)",
    "st.co.daysNote": "من يوم واحد إلى ثلاثين. الأسبوع مدّة معقولة لتحدٍّ مدرسي.",
    "st.co.doneTitle": "انطلقت المسابقة 🚀",
    "st.co.doneBody": "مفتوحة لمدة {days} يوماً أمام كل طلاب المدرسة.",
    "st.co.checks": "فحوصات الفوز ({count})",
    "st.co.open": "افتح صفحة المسابقات",
  } as Record<string, string>,

  en: {
    // ── Page + rail ────────────────────────────────────────────────────────
    "st.page.title": "Content studio",
    "st.page.subtitle":
      "From a title and a topic — or a phone photo of a textbook page — to a full lesson, a quiz, or a competition added to your school's curriculum.",
    "st.page.noClasses": "You have no class assigned yet. Create one from the teacher page so you have somewhere to publish.",

    "st.tab.lesson": "Lesson generator",
    "st.tab.lesson.hint": "A whole lesson: teaching, a worked example, a graded exercise, a quiz",
    "st.tab.quiz": "Quiz from a file",
    "st.tab.quiz.hint": "Upload a worksheet or textbook page, get a quiz for your class",
    "st.tab.competition": "Competition generator",
    "st.tab.competition.hint": "A school-wide challenge running for as long as you choose",

    // ── The shared brief ───────────────────────────────────────────────────
    "st.brief.title": "Lesson title (optional)",
    "st.brief.titlePlaceholder": "e.g. Loops in Python — first period",
    "st.brief.titleNote": "Leave it empty and we'll suggest one.",
    "st.brief.topic": "Topic",
    "st.brief.topicPlaceholder":
      "Say in your own words what the student should learn. e.g. A lesson on loops that starts from counting students in the room and ends at times tables.",
    "st.brief.topicOptional": "A topic or a file — either one is enough, both together is better.",
    "st.brief.grade": "Grade",
    "st.brief.gradeWhy": "The grade isn't decoration: we tell the AI what students at this grade have actually met, and what they haven't reached yet.",
    "st.brief.needSomething": "Write a topic or attach a file before you start — we need at least one of them.",

    "st.grade.5": "Age 10–11, has never programmed. Sequence, steps and algorithmic thinking — no code yet.",
    "st.grade.6": "Age 11–12. Starting HTML and CSS: tags, headings, colours. Hasn't met variables.",
    "st.grade.7": "Age 12–13. Comfortable with basic HTML, starting variables and conditions. No loops yet.",
    "st.grade.8": "Age 13–14. Knows variables and conditions, starting loops and small projects.",
    "st.grade.9": "Age 14–15. Knows loops and lists, can build a small complete project. Don't talk down to them.",
    "st.grade.10": "Age 15–16, the most mature students here. Open-ended problems and real discussion.",

    // ── Upload ─────────────────────────────────────────────────────────────
    "st.up.label": "Attached file (optional)",
    "st.up.help":
      "Upload whatever you have: a worksheet, a PDF, or **a photo of the textbook page taken on your phone** — the photo is enough, no printing or scanning needed.",
    "st.up.drop": "Drag a file here",
    "st.up.or": "or",
    "st.up.browse": "Choose a file",
    "st.up.dropping": "Drop the file here",
    "st.up.types": "Accepted: PDF, images (PNG, JPG, WEBP, GIF), or text files (TXT, MD). Maximum 8 MB.",
    "st.up.remove": "Remove file",
    "st.up.badType": "That file type isn't supported. Accepted: PDF, an image (PNG, JPG, WEBP, GIF), or a text file (TXT, MD).",
    "st.up.tooBig": "That file is over 8 MB. Try one photo of the page instead of several, or compress the file.",

    // ── Shared feedback ────────────────────────────────────────────────────
    "st.c.pending": "This is the heaviest job on the platform: usually 20 to 60 seconds. Keep the page open.",
    "st.c.elapsed": "{seconds} seconds elapsed...",
    "st.c.stillWorking": "Still working — a longer generation usually means a more careful result.",
    "st.c.failedTitle": "We couldn't generate this",
    "st.c.failedBody":
      "The AI features need an ANTHROPIC_API_KEY in the server settings. If the key is set, the output most likely failed our validation — try again, it usually works the second time. If you attached a photo, check the text in it is legible.",

    "st.v.none": "Every check survived our dry run: nothing was rejected in this draft.",
    "st.v.rejected": "We rejected {count} of the generated checks",
    "st.v.why":
      "Before you see anything, we run every check twice: once against the starter code — which it must reject — and once against the sample solution, which it must accept. Any check that fails that is discarded, so no student is marked wrong for a correct answer.",

    // ── 1. Lesson generator ────────────────────────────────────────────────
    "st.ls.title": "Lesson generator",
    "st.ls.subtitle": "A complete lesson for your school's library: teaching steps, a worked code example, a graded exercise, and a short quiz.",
    "st.ls.action": "Generate the lesson",
    "st.ls.generating": "Building the lesson...",
    "st.ls.nothingPublished": "Generating publishes nothing. You read the lesson first, then decide where it goes — or discard it.",

    "st.ls.draftBadge": "Draft for review — not published",
    "st.ls.minutes": "{count} min",
    "st.ls.diff.beginner": "Beginner",
    "st.ls.diff.intermediate": "Intermediate",
    "st.ls.steps": "Teaching steps ({count})",
    "st.ls.stepExample": "Worked example",
    "st.ls.exercise": "The auto-graded exercise",
    "st.ls.instructions": "Instructions as the student reads them",
    "st.ls.starter": "Starter code",
    "st.ls.starterNote": "Where the student begins. Written to run, and to leave real work to do.",
    "st.ls.checks": "Grading checks ({count})",
    "st.ls.checkHint": "Hint shown on failure:",
    "st.ls.hints": "Hint ladder ({count})",
    "st.ls.hintsNote": "Opened one at a time, from a nudge to a clear direction — and none of them contains the answer.",
    "st.ls.quiz": "Quiz questions ({count})",
    "st.ls.correct": "Correct answer",
    "st.ls.explanation": "Explanation:",
    "st.ls.solution": "Sample solution — teacher only",
    "st.ls.solutionShow": "Show",
    "st.ls.solutionHide": "Hide",
    "st.ls.solutionNote": "No student ever sees this. We use it to confirm the checks accept a correct answer.",

    "st.ls.publishTitle": "Where should this lesson go?",
    "st.ls.publishNote": "Once published it appears in the lesson library, and its quiz appears in students' lists.",
    "st.ls.scope": "Publish to",
    "st.ls.wholeSchool": "The whole school",
    "st.ls.publish": "Publish lesson",
    "st.ls.publishing": "Publishing...",
    "st.ls.discard": "Discard draft",
    "st.ls.publishedTitle": "Lesson published ✅",
    "st.ls.publishedBody": "It's in the library now, available to everyone you chose.",
    "st.ls.openLesson": "Open the lesson",
    "st.ls.publishFailed": "Publishing failed. The draft may have expired — generate it again.",

    // ── 2. Quiz generator ──────────────────────────────────────────────────
    "st.qz.title": "Quiz from a file",
    "st.qz.subtitle": "Photograph two pages of the book or upload a worksheet, and get a quiz built on exactly that.",
    "st.qz.action": "Generate and publish the quiz",
    "st.qz.generating": "Writing the questions...",
    "st.qz.immediate":
      "Heads up: this quiz is published to the class you pick the moment it's generated, with a one-week deadline. You'll see it right after, and you can change the date from the teacher page.",
    "st.qz.needClass": "Pick a class first — a quiz is published to one class, not the whole school.",
    "st.qz.doneTitle": "Quiz published ✅",
    "st.qz.doneBody": "It's now in the class's upcoming quizzes, due one week from today.",
    "st.qz.questions": "Questions ({count})",

    // ── 3. Competition generator ───────────────────────────────────────────
    "st.co.title": "Competition generator",
    "st.co.subtitle": "One appealing challenge for the whole school, with checks that verify the essentials and leave room to be creative.",
    "st.co.action": "Generate and launch",
    "st.co.generating": "Designing the challenge...",
    "st.co.immediate": "Heads up: the competition launches for every student in the school the moment it's generated, starting now.",
    "st.co.days": "Duration (days)",
    "st.co.daysNote": "One to thirty. A week is a sensible run for a school challenge.",
    "st.co.doneTitle": "Competition launched 🚀",
    "st.co.doneBody": "Open to every student in the school for {days} days.",
    "st.co.checks": "Winning checks ({count})",
    "st.co.open": "Open the competitions page",
  } as Record<string, string>,
};
