/**
 * Strings for the two printable surfaces: the certificate track list, the
 * certificate itself, and the parent digest.
 *
 * The parent digest is the only screen in the product whose reader is not a
 * user of the product. Its Arabic is written for a parent who has never seen a
 * line of HTML, so it names what the child can now *do* rather than which
 * lesson id they completed — and it never uses a word the platform invented.
 */
export const certificatesDict = {
  ar: {
    // ── Track list ──────────────────────────────────────────────────────────
    "cert.title": "الشهادات",
    "cert.subtitle": "كل مسار تُنهيه يمنحك شهادة موقّعة من المدرسة، جاهزة للطباعة.",
    "cert.progressLabel": "أنجزت {done} من {total} تمارين",
    "cert.issue": "استخرج الشهادة",
    "cert.issuing": "جارٍ الإصدار...",
    "cert.view": "افتح الشهادة",
    "cert.issuedOn": "صدرت في {date}",
    "cert.ready": "أنهيت المسار كاملاً — شهادتك بانتظارك.",
    "cert.remainingOne": "بقي تمرين واحد فقط. أنت على بعد خطوة من الشهادة.",
    "cert.remainingTwo": "بقي تمرينان لتُنهي المسار.",
    "cert.remainingMany": "بقي {count} تمارين لتُنهي المسار.",
    "cert.notStarted": "ابدأ بأول درس في هذا المسار متى ما أردت.",
    "cert.nextStep": "الخطوة التالية",
    "cert.goToLessons": "اذهب إلى الدروس",
    "cert.issueFailed": "لم يكتمل المسار بعد، فتعذّر إصدار الشهادة.",

    // ── The printed certificate ─────────────────────────────────────────────
    "cert.doc.heading": "شهادة إتمام",
    "cert.doc.sub": "مختبر البرمجة المدرسي",
    "cert.doc.awarded": "تشهد إدارة المدرسة بأنّ الطالب",
    "cert.doc.completed": "قد أتمّ بنجاح مسار",
    "cert.doc.score": "بمعدّل {score}٪",
    "cert.doc.issuedOn": "صدرت بتاريخ {date}",
    "cert.doc.serial": "رمز التحقق",
    "cert.doc.signTeacher": "معلّم المادة",
    "cert.doc.signSchool": "إدارة المدرسة",
    "cert.doc.footer": "صُنع في الأردن للمدارس الأردنية",
    "cert.print": "طباعة",
    "cert.backToList": "كل الشهادات",
    "cert.notFound": "لم نعثر على هذه الشهادة.",
    "cert.printHint": "الشهادة مصمَّمة على مقاس A4 أفقي. اختر «أفقي» في نافذة الطباعة للحصول على أفضل نتيجة.",

    // ── Parent digest ───────────────────────────────────────────────────────
    "parents.title": "ملخّص ولي الأمر",
    "parents.generatedBy":
      "أعدّت هذه الصفحة {school} لولي أمر الطالب. لا يملك ولي الأمر حساباً في المنصة حالياً، فيطبعها المعلم أو يرسلها إليكم.",
    "parents.class": "الشعبة",
    "parents.noClass": "غير مسجّل في شعبة بعد",
    "parents.print": "طباعة",

    "parents.lead.strong":
      "أنهى {name} هذا الأسبوع {count} من دروس البرمجة، وواصل التعلّم {streak} يوماً متتالياً. الاستمرار يوماً بعد يوم أهم من أي درجة في هذا العمر.",
    "parents.lead.some": "أنهى {name} هذا الأسبوع {count} من دروس البرمجة، ويكمل بثبات.",
    "parents.lead.quiet":
      "أنجز {name} حتى الآن {percent}٪ من منهج البرمجة وجمع {points} نقطة. لم يُضِف درساً جديداً هذا الأسبوع تحديداً.",

    "parents.numbers": "الأرقام باختصار",
    "parents.overall": "من منهج البرمجة",
    "parents.points": "نقطة مجمّعة",
    "parents.streak": "يوم تعلّم متتالٍ",
    "parents.quizAvg": "متوسط الاختبارات",
    "parents.lessonsThisWeek": "درساً هذا الأسبوع",

    "parents.learned": "ماذا تعلّم {name} هذا الأسبوع؟",
    "parents.learnedNote": "بجانب كل درس شرح بلغة بسيطة لما تدرّب عليه فعلياً على الحاسوب.",
    "parents.learnedEmpty":
      "لم يُنهِ {name} درساً جديداً هذا الأسبوع. يحدث هذا في أسابيع الامتحانات والمناسبات ولا يعني تراجعاً — تمرين واحد قصير هذا المساء يكفي للعودة إلى الإيقاع.",

    "parents.badges": "الشارات التي حصل عليها",
    "parents.badgesEmpty": "لم يحصل على شارة بعد. أول شارة تأتي عادةً مع أول تمرين ناجح.",
    "parents.projects": "مشاريعه المنشورة",
    "parents.projectsNote": "مشاريع اختار {name} بنفسه أن يبنيها ويعرضها على زملائه في الشعبة.",
    "parents.projectsEmpty": "لم ينشر مشروعاً خاصاً به بعد.",
    "parents.feedback": "ملاحظات المعلم",
    "parents.feedbackEmpty": "لا توجد ملاحظات مكتوبة من المعلم حتى الآن.",

    "parents.help": "كيف تساعدونه في البيت؟",
    "parents.help1": "اسألوه أن يريكم ما بناه على الشاشة. الشرح لشخص آخر هو أقوى طريقة لترسيخ ما تعلّمه.",
    "parents.help2": "عشرون دقيقة في ثلاثة أيام أفضل من ساعتين مرة واحدة في الأسبوع.",
    "parents.help3": "حين يتعثّر، لا تعطوه الحل. اسألوه: «ما الذي جرّبته حتى الآن؟» — هذا بالضبط ما يفعله المبرمجون.",

    "parents.privacy":
      "الخصوصية: لا تحتفظ المنصة عن ابنكم بأكثر من الاسم الأول والرقم المدرسي. لا اسم عائلة، ولا صورة، ولا عنوان، ولا رقم هاتف.",
    "parents.notFound": "لم نعثر على هذا الطالب.",
  },

  en: {
    "cert.title": "Certificates",
    "cert.subtitle": "Finish a track and the school issues you a certificate, ready to print.",
    "cert.progressLabel": "{done} of {total} exercises done",
    "cert.issue": "Get the certificate",
    "cert.issuing": "Issuing...",
    "cert.view": "Open certificate",
    "cert.issuedOn": "Issued {date}",
    "cert.ready": "Track complete — your certificate is waiting.",
    "cert.remainingOne": "Just one exercise to go. You're a step away from the certificate.",
    "cert.remainingTwo": "Two exercises left to finish the track.",
    "cert.remainingMany": "{count} exercises left to finish the track.",
    "cert.notStarted": "Start with the first lesson of this track whenever you like.",
    "cert.nextStep": "Next step",
    "cert.goToLessons": "Go to lessons",
    "cert.issueFailed": "The track isn't complete yet, so the certificate couldn't be issued.",

    "cert.doc.heading": "Certificate of Completion",
    "cert.doc.sub": "School Coding Lab",
    "cert.doc.awarded": "The school hereby certifies that",
    "cert.doc.completed": "has successfully completed the track",
    "cert.doc.score": "with an average of {score}%",
    "cert.doc.issuedOn": "Issued on {date}",
    "cert.doc.serial": "Verification code",
    "cert.doc.signTeacher": "Subject teacher",
    "cert.doc.signSchool": "School management",
    "cert.doc.footer": "Made in Jordan for Jordanian schools",
    "cert.print": "Print",
    "cert.backToList": "All certificates",
    "cert.notFound": "We couldn't find that certificate.",
    "cert.printHint": "The certificate is laid out for A4 landscape. Choose “Landscape” in the print dialog for the best result.",

    "parents.title": "Parent summary",
    "parents.generatedBy":
      "This page was produced by {school} for the student's parent. Parents don't have platform accounts yet, so a teacher prints or forwards it to you.",
    "parents.class": "Class",
    "parents.noClass": "Not in a class yet",
    "parents.print": "Print",

    "parents.lead.strong":
      "{name} finished {count} coding lessons this week and kept learning {streak} days in a row. At this age, showing up day after day matters more than any single mark.",
    "parents.lead.some": "{name} finished {count} coding lessons this week and is making steady progress.",
    "parents.lead.quiet":
      "{name} has completed {percent}% of the coding curriculum so far and collected {points} points. No new lesson was finished this particular week.",

    "parents.numbers": "The numbers, briefly",
    "parents.overall": "of the curriculum",
    "parents.points": "points collected",
    "parents.streak": "day learning streak",
    "parents.quizAvg": "quiz average",
    "parents.lessonsThisWeek": "lessons this week",

    "parents.learned": "What did {name} learn this week?",
    "parents.learnedNote": "Next to each lesson is a plain-language note on what they actually practised at the computer.",
    "parents.learnedEmpty":
      "{name} didn't finish a new lesson this week. That happens during exam weeks and holidays and isn't a step back — one short exercise this evening is enough to pick the rhythm back up.",

    "parents.badges": "Badges earned",
    "parents.badgesEmpty": "No badges yet. The first one usually arrives with the first exercise they pass.",
    "parents.projects": "Published projects",
    "parents.projectsNote": "Projects {name} chose to build and show to classmates.",
    "parents.projectsEmpty": "No projects published yet.",
    "parents.feedback": "Teacher's notes",
    "parents.feedbackEmpty": "No written notes from the teacher so far.",

    "parents.help": "How you can help at home",
    "parents.help1": "Ask them to show you what they built on screen. Explaining it to someone else is the strongest way to make it stick.",
    "parents.help2": "Twenty minutes on three days beats two hours once a week.",
    "parents.help3": "When they get stuck, don't hand over the answer. Ask “what have you tried so far?” — that's exactly what programmers do.",

    "parents.privacy":
      "Privacy: the platform stores nothing about your child beyond a first name and a school ID. No surname, no photo, no address, no phone number.",
    "parents.notFound": "We couldn't find that student.",
  },
};
