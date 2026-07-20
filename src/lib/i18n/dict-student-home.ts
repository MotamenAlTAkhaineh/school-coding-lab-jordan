/**
 * Strings for the student home surface and the notification bell.
 *
 * The nav labels live here too, under the base `app.nav.*` namespace rather
 * than `home.*`: they sit beside the original nav keys in the sidebar, and a
 * translator editing "الدروس" and "المختبر الحر" wants to see them together.
 */
export const studentHomeDict = {
  ar: {
    "app.nav.playground": "المختبر الحر",
    "app.nav.gallery": "معرض المشاريع",
    "app.nav.review": "المراجعة الذكية",
    "app.nav.certificates": "شهاداتي",

    // Notification bell
    "notif.title": "الإشعارات",
    "notif.open": "الإشعارات",
    "notif.unread": "{count} إشعار جديد",
    "notif.new": "جديد",
    "notif.empty": "لا شيء جديد الآن — كل شيء هادئ هنا 🌙",

    // Daily goal — self-set, never imposed, never scolding.
    "home.goal.title": "هدف اليوم",
    "home.goal.ask": "كم تمريناً تودّ أن تنجز اليوم؟ القرار قرارك وحدك.",
    "home.goal.private": "هدف تختاره لنفسك — لا يراه معلمك ولا يدخل في علامتك.",
    "home.goal.saving": "جارٍ الحفظ...",
    "home.goal.count": "{done} من {target}",
    "home.goal.exercises": "تمارين",
    "home.goal.reached": "وصلت إلى هدفك اليوم 🎉 وأي تمرين بعده مكسب إضافي.",
    "home.goal.onTrack": "خذ وقتك — التمرين الواحد اليوم أفضل من عشرة مؤجّلة.",
    "home.goal.change": "غيّر هدفك",

    // Smart review
    "home.review.title": "المراجعة الذكية",
    "home.review.due": "{count} سؤال حان وقت مراجعته",
    "home.review.hint": "أسئلة سبق أن أخطأت فيها، تعود إليك في الوقت المناسب لتثبت.",
    "home.review.start": "ابدأ المراجعة",
    "home.review.none": "لا شيء للمراجعة اليوم ✨",

    // Tracks & certificates
    "home.tracks.title": "مساري وشهاداتي",
    "home.tracks.subtitle": "كل مسار تُنهيه يمنحك شهادة تطبعها وتأخذها معك.",
    "home.tracks.lessons": "{done} من {total} دروس",
    "home.tracks.ready": "شهادتك جاهزة",
    "home.tracks.myCertificates": "افتح شهاداتي",
    "home.tracks.earned": "شهادة بين يديك",
    "home.tracks.noneYet": "لم تصدر شهادتك الأولى بعد — أنت في منتصف الطريق إليها.",

    // Teacher feedback
    "home.feedback.title": "ملاحظات معلمي",
    "home.feedback.empty": "لا توجد ملاحظات بعد.",
    "home.feedback.on": "على درس",

    // Projects
    "home.projects.title": "مشاريعي",
    "home.projects.published": "مشروع منشور في المعرض",
    "home.projects.none": "لم تنشر مشروعاً بعد — والمشروع الأول دائماً أمتع مما تتوقع.",
    "home.projects.gallery": "افتح المعرض",
    "home.projects.start": "ابدأ مشروعاً",
  } as Record<string, string>,

  en: {
    "app.nav.playground": "Playground",
    "app.nav.gallery": "Project gallery",
    "app.nav.review": "Smart review",
    "app.nav.certificates": "My certificates",

    "notif.title": "Notifications",
    "notif.open": "Notifications",
    "notif.unread": "{count} new notifications",
    "notif.new": "New",
    "notif.empty": "Nothing new right now — all quiet here 🌙",

    "home.goal.title": "Today's goal",
    "home.goal.ask": "How many exercises do you feel like finishing today? Entirely your call.",
    "home.goal.private": "A goal you set for yourself — your teacher never sees it and it never affects your grade.",
    "home.goal.saving": "Saving...",
    "home.goal.count": "{done} of {target}",
    "home.goal.exercises": "exercises",
    "home.goal.reached": "You hit your goal today 🎉 Anything past this is a bonus.",
    "home.goal.onTrack": "Take your time — one exercise today beats ten you keep postponing.",
    "home.goal.change": "Change your goal",

    "home.review.title": "Smart review",
    "home.review.due": "{count} questions are due for a look",
    "home.review.hint": "Questions you once got wrong, coming back at the right moment to stick.",
    "home.review.start": "Start reviewing",
    "home.review.none": "Nothing to review today ✨",

    "home.tracks.title": "My tracks & certificates",
    "home.tracks.subtitle": "Every track you finish earns a certificate you can print and keep.",
    "home.tracks.lessons": "{done} of {total} lessons",
    "home.tracks.ready": "Your certificate is ready",
    "home.tracks.myCertificates": "Open my certificates",
    "home.tracks.earned": "certificates earned",
    "home.tracks.noneYet": "No certificate yet — you're on your way to the first one.",

    "home.feedback.title": "Notes from my teacher",
    "home.feedback.empty": "No notes yet.",
    "home.feedback.on": "on",

    "home.projects.title": "My projects",
    "home.projects.published": "projects published to the gallery",
    "home.projects.none": "You haven't published a project yet — the first one is more fun than you'd think.",
    "home.projects.gallery": "Open the gallery",
    "home.projects.start": "Start a project",
  } as Record<string, string>,
};
