/**
 * Strings for the four v0.3 teacher tools: roster import, lesson gating,
 * feedback on submissions, and the AI lesson-plan generator.
 *
 * Arabic is written for a Jordanian teacher who is comfortable with a browser
 * and a spreadsheet but has never met the words "gating" or "override". Every
 * feature explains its default state before asking to be switched on, because a
 * teacher who cannot predict what a toggle does to their students will simply
 * not touch it.
 */
export const teacherToolsDict = {
  ar: {
    // ── Roster import ──────────────────────────────────────────────────────
    "tt.roster.title": "استيراد كشف الطلاب",
    "tt.roster.subtitle": "الصق أسماء طلابك دفعة واحدة بدل إضافتهم واحداً واحداً.",
    "tt.roster.class": "الشعبة",
    "tt.roster.paste": "الصق الأسماء هنا",
    "tt.roster.placeholder": "ليان, S-1025\nعمر, S-1026",
    "tt.roster.formatLabel": "سطر لكل طالب: الاسم الأول، فاصلة، ثم الرقم المدرسي.",
    "tt.roster.exampleTitle": "مثال",
    "tt.roster.example": "الاسم, الرقم المدرسي\nليان, S-1025\nعمر, S-1026",
    "tt.roster.headerOk": "إن نسخت من الإكسل وبقي سطر العناوين في الأعلى، اتركه — سنتجاهله تلقائياً.",
    "tt.roster.privacy":
      "لا نستورد سوى الاسم الأول والرقم المدرسي، لأن هذا كل ما يحفظه النظام عن الطالب: لا اسم عائلة ولا تاريخ ميلاد ولا بريد إلكتروني.",
    "tt.roster.action": "استورد الكشف",
    "tt.roster.importing": "جارٍ الاستيراد...",
    "tt.roster.added": "أُضيف {count} طالباً",
    "tt.roster.skipped": "تخطّينا {count} لأن رقمهم المدرسي مسجّل مسبقاً",
    "tt.roster.errorsTitle": "أسطر لم نستطع قراءتها — راجعها وأعد لصقها:",
    "tt.roster.noClass": "أنشئ شعبة أولاً حتى تستورد كشف طلابها.",
    "tt.roster.needText": "الصق الأسماء أولاً.",

    // ── Lesson gating ──────────────────────────────────────────────────────
    "tt.gate.title": "قفل وفتح الدروس",
    "tt.gate.subtitle": "تحكّم بإيقاع الشعبة: أي درس متاح لطلابك وأيها ينتظر.",
    "tt.gate.switch": "تقييد الدروس لهذه الشعبة",
    "tt.gate.on": "مفعّل",
    "tt.gate.off": "متوقف",
    "tt.gate.offExplain":
      "التقييد متوقف حالياً، أي أن كل دروس المنهاج مفتوحة أمام طلاب هذه الشعبة. فعّله فقط إذا أردت أن تفتح الدروس درساً بعد درس.",
    "tt.gate.onExplain":
      "التقييد مفعّل: لن يرى الطالب إلا الدروس التي تفتحها له أدناه، ويصله إشعار عند فتح كل درس.",
    "tt.gate.unlocked": "مفتوح",
    "tt.gate.locked": "مقفل",
    "tt.gate.unlockAction": "افتح للطلاب",
    "tt.gate.lockAction": "أعد الإقفال",
    "tt.gate.count": "{open} من {total} دروس مفتوحة",

    // ── Feedback on a submission ───────────────────────────────────────────
    "tt.fb.open": "أضف ملاحظة",
    "tt.fb.close": "إخفاء الملاحظة",
    "tt.fb.body": "ملاحظتك للطالب",
    "tt.fb.bodyPlaceholder": "مثلاً: الحل صحيح، لكن جرّب تسمية المتغيرات بأسماء أوضح.",
    "tt.fb.score": "تعديل العلامة (اختياري)",
    "tt.fb.scoreHint":
      "التصحيح الآلي يقارن النص المطلوب فقط، فقد ينجح طالب لم يفهم وقد يرسب طالب كتب أفضل مما توقّعناه. تقديرك يعلو على تقدير النظام رفعاً وخفضاً.",
    "tt.fb.submit": "أرسل الملاحظة",
    "tt.fb.sending": "جارٍ الإرسال...",
    "tt.fb.existingTitle": "ملاحظة سابقة",
    "tt.fb.overrideBadge": "علامة معدّلة: {score}",
    "tt.fb.needBody": "اكتب نص الملاحظة قبل الإرسال.",

    // ── AI lesson plan ─────────────────────────────────────────────────────
    "tt.plan.title": "مولّد خطة الحصة",
    "tt.plan.subtitle": "خطة حصة جاهزة للطباعة، مبنية على أداء طلابك لا على قالب جاهز.",
    "tt.plan.action": "أنشئ الخطة",
    "tt.plan.generating": "جارٍ التحضير...",
    "tt.plan.grounding":
      "هذه ليست خطة عامة: نبنيها من الأخطاء الشائعة التي رصدناها فعلاً في حلول طلاب هذه الشعبة على هذا الدرس.",
    "tt.plan.noClass": "اختر شعبة لتُبنى الخطة على أخطاء طلابها.",
    "tt.plan.copy": "انسخ الخطة",
    "tt.plan.copied": "تم النسخ",
    "tt.plan.failed": "تعذّر إنشاء الخطة. حاول مرة أخرى.",
  } as Record<string, string>,

  en: {
    // ── Roster import ──────────────────────────────────────────────────────
    "tt.roster.title": "Import student roster",
    "tt.roster.subtitle": "Paste your students in one go instead of adding them one by one.",
    "tt.roster.class": "Class",
    "tt.roster.paste": "Paste the names here",
    "tt.roster.placeholder": "Layan, S-1025\nOmar, S-1026",
    "tt.roster.formatLabel": "One line per student: first name, comma, then school ID.",
    "tt.roster.exampleTitle": "Example",
    "tt.roster.example": "name, school id\nLayan, S-1025\nOmar, S-1026",
    "tt.roster.headerOk":
      "If you copied from a spreadsheet and the header row came along, leave it — we skip it automatically.",
    "tt.roster.privacy":
      "Only the first name and school ID are imported, because that is all this platform stores about a child: no surname, no date of birth, no email address.",
    "tt.roster.action": "Import roster",
    "tt.roster.importing": "Importing...",
    "tt.roster.added": "{count} students added",
    "tt.roster.skipped": "{count} skipped — that school ID is already registered",
    "tt.roster.errorsTitle": "Lines we could not read — check them and paste again:",
    "tt.roster.noClass": "Create a class first, then import its roster.",
    "tt.roster.needText": "Paste the names first.",

    // ── Lesson gating ──────────────────────────────────────────────────────
    "tt.gate.title": "Lock and unlock lessons",
    "tt.gate.subtitle": "Set the pace of the room: which lessons are open, and which wait.",
    "tt.gate.switch": "Pace lessons for this class",
    "tt.gate.on": "On",
    "tt.gate.off": "Off",
    "tt.gate.offExplain":
      "Pacing is off, so every lesson in the curriculum is open to this class. Turn it on only if you want to release lessons one at a time.",
    "tt.gate.onExplain":
      "Pacing is on: students see only the lessons you unlock below, and each one gets a notification when you do.",
    "tt.gate.unlocked": "Open",
    "tt.gate.locked": "Locked",
    "tt.gate.unlockAction": "Open to students",
    "tt.gate.lockAction": "Lock again",
    "tt.gate.count": "{open} of {total} lessons open",

    // ── Feedback on a submission ───────────────────────────────────────────
    "tt.fb.open": "Leave a note",
    "tt.fb.close": "Hide the note",
    "tt.fb.body": "Your note to the student",
    "tt.fb.bodyPlaceholder": "e.g. Works correctly, but try clearer names for your variables.",
    "tt.fb.score": "Override the score (optional)",
    "tt.fb.scoreHint":
      "Auto-grading only compares expected text, so a student can pass without understanding and another can be marked down for writing something better than we anticipated. Your judgement outranks the grader in both directions.",
    "tt.fb.submit": "Send note",
    "tt.fb.sending": "Sending...",
    "tt.fb.existingTitle": "Earlier note",
    "tt.fb.overrideBadge": "Score set to {score}",
    "tt.fb.needBody": "Write the note before sending it.",

    // ── AI lesson plan ─────────────────────────────────────────────────────
    "tt.plan.title": "Lesson plan generator",
    "tt.plan.subtitle": "A printable lesson plan built from your students' work, not from a template.",
    "tt.plan.action": "Generate the plan",
    "tt.plan.generating": "Preparing...",
    "tt.plan.grounding":
      "This is not a generic plan: it is built from the mistakes we actually recorded in this class's work on this lesson.",
    "tt.plan.noClass": "Pick a class so the plan can be built from its students' mistakes.",
    "tt.plan.copy": "Copy the plan",
    "tt.plan.copied": "Copied",
    "tt.plan.failed": "Could not generate the plan. Please try again.",
  } as Record<string, string>,
};
