/**
 * The challenge arcade (`/challenges`) — strings.
 *
 * The voice here does the pedagogical work. Every challenge type awards partial
 * credit, so nothing in this file may read as a verdict: there is no "خطأ"
 * anywhere, and the near-miss lines count what the student got *right* ("7 من 8
 * في مكانها الصحيح") rather than what they missed. A tenth grader plays this
 * screen too, so the energy comes from precision and pace, not from exclamation
 * marks and baby talk.
 *
 * The timer wording is deliberate in the same way. A countdown that runs out is
 * "انتهى الوقت — جرّب مرة أخرى", never a failure: the limit exists to train the
 * quick scan a debugger needs, and punishing the slow reader would teach the
 * opposite of what bug hunting is for.
 */
export const challengesDict = {
  ar: {
    // ── Arcade ────────────────────────────────────────────────────────────
    "chl.title": "التحديات",
    "chl.subtitle": "تدرّب على القراءة والترتيب والتصحيح — أسرع طريق لفهم الكود دون كتابته من الصفر.",
    "chl.xp.total": "نقاط الخبرة",
    "chl.xp.unit": "خبرة",
    "chl.lesson": "من درس",

    "chl.filter.all": "الكل",
    "chl.filter.label": "اعرض نوعاً واحداً",

    "chl.kind.parsons": "ترتيب الكود",
    "chl.kind.predict_output": "توقّع المخرجات",
    "chl.kind.bug_hunt": "صيد الأخطاء",
    "chl.kind.fill_blanks": "أكمل الكود",

    "chl.about.parsons": "رتّب سطوراً مبعثرة حتى تصير برنامجاً سليماً.",
    "chl.about.predict_output": "قل ما سيطبعه الكود قبل تشغيله — التوقّع نفسه هو التمرين.",
    "chl.about.bug_hunt": "سطر واحد يفسد كل شيء. اعثر عليه.",
    "chl.about.fill_blanks": "الكود مكتوب، والقطع الحاسمة ناقصة. أكملها.",

    "chl.mastered": "أتقنتها",
    "chl.best": "أفضل محاولة",
    "chl.notYet": "لم تجرّبها بعد",
    "chl.start": "ابدأ",
    "chl.again": "أعدها",
    "chl.improve": "حسّن نتيجتك",

    "chl.empty.title": "لا توجد تحديات مفتوحة أمامك بعد",
    "chl.empty.body": "التحديات تُفتح مع الدروس. ابدأ درساً واحداً وستجد هنا ما تتدرّب عليه.",
    "chl.empty.action": "تصفّح الدروس",
    "chl.filterEmpty": "لا يوجد تحدٍّ من هذا النوع في دروسك المفتوحة حالياً.",

    // ── Player: shared ────────────────────────────────────────────────────
    "chl.back": "كل التحديات",
    "chl.submit": "تحقّق من إجابتي",
    "chl.checking": "جارٍ التحقق...",
    "chl.needAnswer": "أكمل إجابتك أولاً، ثم تحقّق.",
    "chl.error": "تعذّر إرسال المحاولة. جرّب مرة أخرى.",
    "chl.timeLeft": "الوقت المتبقي",
    "chl.timeUp.title": "انتهى الوقت — جرّب مرة أخرى",
    "chl.timeUp.body": "أرسلنا ما وصلت إليه. الوقت هنا ليدرّب عينك على السرعة، لا ليحكم عليك.",
    "chl.took": "استغرقت {seconds} ثانية",

    // ── Parsons ───────────────────────────────────────────────────────────
    "chl.parsons.tray": "السطور المتاحة",
    "chl.parsons.solution": "إجابتك",
    "chl.parsons.trayEmpty": "استخدمت كل السطور. أعِد أي سطر لا يلزم.",
    "chl.parsons.solutionEmpty": "أضف السطور هنا، بالترتيب الذي يعمل به البرنامج.",
    "chl.parsons.help": "اسحب السطر، أو استخدم أزرار الأسهم — كلاهما يعطي النتيجة نفسها.",
    "chl.parsons.indentHelp": "المسافة البادئة تُحتسب في التصحيح: اضبط عمق كل سطر بزرّي ← و →.",
    "chl.parsons.warnAll": "ليست كل السطور جزءاً من الحل — انتبه لأي سطر لا مكان له في برنامج سليم.",
    "chl.parsons.add": "أضف إلى الإجابة",
    "chl.parsons.remove": "أعده إلى السطور المتاحة",
    "chl.parsons.up": "حرّكه لأعلى",
    "chl.parsons.down": "حرّكه لأسفل",
    "chl.parsons.indent": "زد المسافة البادئة",
    "chl.parsons.outdent": "أنقص المسافة البادئة",
    "chl.parsons.inPlace": "في مكانه الصحيح",
    "chl.parsons.notInPlace": "مكانه أو عمقه غير مطابق",
    "chl.parsons.missing": "كان لهذا السطر مكان في الحل",

    // ── Predict output ────────────────────────────────────────────────────
    "chl.predict.code": "الكود",
    "chl.predict.pick": "ماذا سيظهر؟",
    "chl.predict.yourPick": "ما اخترته",

    // ── Bug hunt ──────────────────────────────────────────────────────────
    "chl.bug.pick": "اضغط السطر الذي تظنّ أن الخلل فيه.",
    "chl.bug.line": "السطر {n}",
    "chl.bug.yourPick": "السطر الذي اخترته",

    // ── Fill blanks ───────────────────────────────────────────────────────
    "chl.fill.pick": "املأ الفراغات. لا تشغل بالك بحالة الأحرف.",
    "chl.fill.blank": "فراغ",
    "chl.fill.hint": "تلميح",
    "chl.fill.showHint": "أرني تلميحاً",

    // ── Result ────────────────────────────────────────────────────────────
    "chl.result.perfect": "أتقنتها 🎯",
    "chl.result.close": "قريب جداً 👏",
    "chl.result.again": "لنعِد النظر معاً 💡",
    "chl.result.accuracy": "الدقة",
    "chl.result.xp": "+{xp} نقطة خبرة",
    "chl.result.noXp": "لا نقاط جديدة — أخذتها سابقاً. التكرار يثبّتها، وهذا يكفي.",
    "chl.result.parsons": "{right} من {total} في مكانها الصحيح.",
    "chl.result.fill": "{right} من {total} فراغات صحيحة.",
    "chl.result.parsonsAll": "كل سطر في مكانه وعمقه الصحيح.",
    "chl.result.fillAll": "كل الفراغات صحيحة.",
    "chl.result.hit": "قرأت الكود كما يقرؤه الحاسوب تماماً.",
    "chl.result.miss": "لم تُصب هذه المرة — والشرح تحت يستحق دقيقة.",
    "chl.result.explanation": "لماذا؟",
    "chl.result.retry": "أعد المحاولة",
    "chl.result.next": "التحدي التالي",
    "chl.result.last": "عد إلى قائمة التحديات",
  } as Record<string, string>,

  en: {
    "chl.title": "Challenges",
    "chl.subtitle":
      "Practise reading, ordering and fixing code — the fastest route to understanding it without writing it from scratch.",
    "chl.xp.total": "XP earned",
    "chl.xp.unit": "XP",
    "chl.lesson": "From",

    "chl.filter.all": "All",
    "chl.filter.label": "Show one type",

    "chl.kind.parsons": "Order the code",
    "chl.kind.predict_output": "Predict the output",
    "chl.kind.bug_hunt": "Bug hunt",
    "chl.kind.fill_blanks": "Complete the code",

    "chl.about.parsons": "Reorder scrambled lines until they make a working program.",
    "chl.about.predict_output": "Say what the code prints before running it — predicting is the exercise.",
    "chl.about.bug_hunt": "One line breaks everything. Find it.",
    "chl.about.fill_blanks": "The code is written; the deciding pieces are missing. Fill them in.",

    "chl.mastered": "Mastered",
    "chl.best": "Best attempt",
    "chl.notYet": "Not tried yet",
    "chl.start": "Start",
    "chl.again": "Play again",
    "chl.improve": "Beat your score",

    "chl.empty.title": "No challenges open to you yet",
    "chl.empty.body": "Challenges unlock with lessons. Start one lesson and you'll find practice waiting here.",
    "chl.empty.action": "Browse lessons",
    "chl.filterEmpty": "No challenge of this type in your open lessons right now.",

    "chl.back": "All challenges",
    "chl.submit": "Check my answer",
    "chl.checking": "Checking...",
    "chl.needAnswer": "Finish your answer first, then check.",
    "chl.error": "Couldn't send that attempt. Try again.",
    "chl.timeLeft": "Time left",
    "chl.timeUp.title": "Time's up — give it another go",
    "chl.timeUp.body": "We sent what you had. The clock is here to train a quick eye, not to judge you.",
    "chl.took": "Took {seconds} seconds",

    "chl.parsons.tray": "Available lines",
    "chl.parsons.solution": "Your answer",
    "chl.parsons.trayEmpty": "You've used every line. Send back any that don't belong.",
    "chl.parsons.solutionEmpty": "Add lines here, in the order the program runs.",
    "chl.parsons.help": "Drag a line, or use the arrow buttons — both do the same thing.",
    "chl.parsons.indentHelp": "Indentation is graded: set each line's depth with the ← and → buttons.",
    "chl.parsons.warnAll": "Not every line belongs in the answer — watch for one with no place in a correct program.",
    "chl.parsons.add": "Add to the answer",
    "chl.parsons.remove": "Send back to available lines",
    "chl.parsons.up": "Move up",
    "chl.parsons.down": "Move down",
    "chl.parsons.indent": "Increase indent",
    "chl.parsons.outdent": "Decrease indent",
    "chl.parsons.inPlace": "In the right place",
    "chl.parsons.notInPlace": "Position or depth doesn't match",
    "chl.parsons.missing": "This line had a place in the solution",

    "chl.predict.code": "The code",
    "chl.predict.pick": "What appears?",
    "chl.predict.yourPick": "Your choice",

    "chl.bug.pick": "Click the line you think is broken.",
    "chl.bug.line": "Line {n}",
    "chl.bug.yourPick": "The line you picked",

    "chl.fill.pick": "Fill the blanks. Don't worry about capitals.",
    "chl.fill.blank": "Blank",
    "chl.fill.hint": "Hint",
    "chl.fill.showHint": "Show me a hint",

    "chl.result.perfect": "Nailed it 🎯",
    "chl.result.close": "So close 👏",
    "chl.result.again": "Let's look again 💡",
    "chl.result.accuracy": "Accuracy",
    "chl.result.xp": "+{xp} XP",
    "chl.result.noXp": "No new XP — you already earned it. The repetition still counts.",
    "chl.result.parsons": "{right} of {total} in the right place.",
    "chl.result.fill": "{right} of {total} blanks correct.",
    "chl.result.parsonsAll": "Every line at the right position and depth.",
    "chl.result.fillAll": "Every blank correct.",
    "chl.result.hit": "You read the code exactly the way the computer does.",
    "chl.result.miss": "Not this time — the explanation below is worth a minute.",
    "chl.result.explanation": "Why?",
    "chl.result.retry": "Try again",
    "chl.result.next": "Next challenge",
    "chl.result.last": "Back to the challenge list",
  } as Record<string, string>,
};
