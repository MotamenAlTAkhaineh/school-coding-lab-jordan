/**
 * Strings for the student project gallery (`/gallery`).
 *
 * Arabic is written, not translated: the audience is a Jordanian ten-to-
 * fifteen-year-old showing classmates something they made, so the tone is a
 * classmate's, not a system's. The English side is a faithful sibling rather
 * than a literal gloss.
 */
export const galleryDict = {
  ar: {
    "gallery.title": "معرض المشاريع",
    "gallery.subtitle": "مشاريع صنعها طلاب مدرستك بأيديهم. افتح أي مشروع وشغّله، وشجّع أصحابه.",
    "gallery.publishCta": "انشر مشروعاً",
    "gallery.count": "{count} مشروع",

    "gallery.card.open": "افتح المشروع",
    "gallery.card.by": "من إعداد",
    "gallery.card.updated": "آخر تحديث",
    "gallery.card.yours": "مشروعك",

    "gallery.like": "أعجبني",
    "gallery.liked": "أعجبك",
    "gallery.likesCount": "إعجاب",
    "gallery.ownProjectNote": "لا يمكنك الإعجاب بمشروعك — دع زملاءك يفعلون ذلك!",

    // Four fixed reactions instead of one blunt "like" — see the note on
    // ReactionKind in src/types for why these four and why not free text.
    "gallery.reaction.love": "أعجبني",
    "gallery.reaction.clever": "ذكي",
    "gallery.reaction.beautiful": "جميل",
    "gallery.reaction.funny": "طريف",
    "gallery.reaction.hint": "اختر ما أعجبك فيه. اضغط اختيارك مرة ثانية لتتراجع.",
    "gallery.reaction.total": "{count} تفاعل",
    "gallery.reaction.none": "لا تفاعلات بعد — كن أول من يشجّعه",
    "gallery.reaction.ownNote": "زملاؤك هم من يتفاعلون مع مشروعك. اتركهم يقولون رأيهم!",

    "gallery.remix.action": "جرّب وطوّره",
    "gallery.remix.working": "جارٍ أخذ نسخة...",
    "gallery.remix.done": "صارت نسخة في مساحتك — طوّرها كما تحب",
    "gallery.remix.goto": "افتح مساحة التجريب",
    "gallery.remix.note":
      "أن تأخذ مشروع زميلك وتبني عليه ليس نسخاً، بل أفضل إطراء في البرمجة. اسم صاحب المشروع الأصلي يبقى مذكوراً على عملك.",
    "gallery.remix.credit": "مبني على «{title}» لـ {author}",

    "gallery.featured.title": "مشروع الشعبة المميّز",
    "gallery.featured.note": "اختاره معلمكم من بين مشاريع الشعبة. جرّبه وشوف كيف بناه.",
    "gallery.featured.badge": "مميّز",
    "gallery.featured.set": "اجعله مشروع الشعبة",
    "gallery.featured.unset": "أزل التمييز",
    "gallery.featured.saving": "جارٍ الحفظ...",
    "gallery.featured.oneOnly": "مشروع واحد مميّز لكل شعبة — اختيارك الجديد يحلّ محل السابق.",

    "gallery.notes.title": "ملاحظات المعلم",
    "gallery.notes.placeholder": "اكتب كلمة تشجيع، أو فكرة تساعده على تطوير مشروعه...",
    "gallery.notes.send": "أرسل الملاحظة",
    "gallery.notes.sending": "جارٍ الإرسال...",
    "gallery.notes.hint": "الطالب وزملاؤه يرون هذه الملاحظة. اجعلها تشجيعاً، لا تصحيحاً.",

    "gallery.sort.label": "الترتيب",
    "gallery.sort.newest": "الأحدث",
    "gallery.sort.reactions": "الأكثر تفاعلاً",
    "gallery.filter.label": "اللغة",
    "gallery.filter.all": "كل اللغات",
    "gallery.filter.empty": "لا مشاريع بهذه اللغة بعد. جرّب لغة أخرى.",

    "gallery.detail.preview": "المشروع وهو يعمل",
    "gallery.detail.source": "الكود",
    "gallery.detail.close": "إغلاق",

    "gallery.ai.action": "راجع مشروعي بالذكاء الاصطناعي",
    "gallery.ai.loading": "جارٍ قراءة مشروعك...",
    "gallery.ai.title": "ملاحظات المساعد الذكي",
    "gallery.ai.note": "هذه ملاحظات لتساعدك على التطوير، وليست علامة. معلمك يطّلع على هذا التفاعل.",
    "gallery.ai.retry": "اطلب مراجعة أخرى",

    "gallery.drafts.title": "مسوداتي",
    "gallery.drafts.note": "هذه المشاريع يراها أنت فقط. انشرها حين تشعر أنها جاهزة — ولا بأس أن تأخذ وقتك.",
    "gallery.drafts.publish": "انشر في المعرض",
    "gallery.drafts.publishing": "جارٍ النشر...",
    "gallery.drafts.delete": "حذف",
    "gallery.drafts.deleteConfirm": "سيُحذف هذا المشروع نهائياً. هل أنت متأكد؟",
    "gallery.drafts.badge": "مسودة",

    "gallery.empty.title": "المعرض ينتظر أول مشروع 🎨",
    "gallery.empty.body":
      "لم ينشر أحد شيئاً بعد — وهذه فرصتك. اكتب صفحة صغيرة، أو لعبة، أو بطاقة تهنئة لصديق، وستكون أول من يعلّق عمله على هذا الجدار.",
    "gallery.empty.cta": "ابدأ مشروعك الأول",

    "gallery.lang.html": "HTML",
    "gallery.lang.css": "CSS",
    "gallery.lang.javascript": "JavaScript",
    "gallery.lang.python": "Python",
  } as Record<string, string>,

  en: {
    "gallery.title": "Project gallery",
    "gallery.subtitle": "Projects your schoolmates built themselves. Open one, run it, and cheer them on.",
    "gallery.publishCta": "Publish a project",
    "gallery.count": "{count} projects",

    "gallery.card.open": "Open project",
    "gallery.card.by": "by",
    "gallery.card.updated": "Updated",
    "gallery.card.yours": "Your project",

    "gallery.like": "Like",
    "gallery.liked": "Liked",
    "gallery.likesCount": "likes",
    "gallery.ownProjectNote": "You can't like your own project — leave that to your classmates!",

    "gallery.reaction.love": "Love it",
    "gallery.reaction.clever": "Clever",
    "gallery.reaction.beautiful": "Beautiful",
    "gallery.reaction.funny": "Funny",
    "gallery.reaction.hint": "Say what you liked about it. Tap your pick again to undo it.",
    "gallery.reaction.total": "{count} reactions",
    "gallery.reaction.none": "No reactions yet — be the first to cheer them on",
    "gallery.reaction.ownNote": "Your classmates react to your project. Let them have their say!",

    "gallery.remix.action": "Try it and build on it",
    "gallery.remix.working": "Taking a copy...",
    "gallery.remix.done": "It's in your playground now — take it further",
    "gallery.remix.goto": "Open the playground",
    "gallery.remix.note":
      "Taking a classmate's project and building on it isn't copying — it's the best compliment in programming. The original author stays credited on your work.",
    "gallery.remix.credit": "Built on “{title}” by {author}",

    "gallery.featured.title": "Featured class project",
    "gallery.featured.note": "Your teacher picked this one. Try it, and see how they built it.",
    "gallery.featured.badge": "Featured",
    "gallery.featured.set": "Feature for the class",
    "gallery.featured.unset": "Remove feature",
    "gallery.featured.saving": "Saving...",
    "gallery.featured.oneOnly": "One featured project per class — a new pick replaces the old one.",

    "gallery.notes.title": "Teacher's notes",
    "gallery.notes.placeholder": "Write a word of encouragement, or an idea to take the project further...",
    "gallery.notes.send": "Send note",
    "gallery.notes.sending": "Sending...",
    "gallery.notes.hint": "The student and their classmates see this. Make it encouragement, not marking.",

    "gallery.sort.label": "Sort",
    "gallery.sort.newest": "Newest",
    "gallery.sort.reactions": "Most reactions",
    "gallery.filter.label": "Language",
    "gallery.filter.all": "All languages",
    "gallery.filter.empty": "No projects in this language yet. Try another one.",

    "gallery.detail.preview": "The project, running",
    "gallery.detail.source": "Code",
    "gallery.detail.close": "Close",

    "gallery.ai.action": "Review my project with AI",
    "gallery.ai.loading": "Reading your project...",
    "gallery.ai.title": "Notes from the AI assistant",
    "gallery.ai.note": "These are notes to help you improve, not a grade. Your teacher can see this interaction.",
    "gallery.ai.retry": "Ask for another review",

    "gallery.drafts.title": "My drafts",
    "gallery.drafts.note": "Only you can see these. Publish one when it feels ready — take your time.",
    "gallery.drafts.publish": "Publish to gallery",
    "gallery.drafts.publishing": "Publishing...",
    "gallery.drafts.delete": "Delete",
    "gallery.drafts.deleteConfirm": "This project will be deleted for good. Are you sure?",
    "gallery.drafts.badge": "Draft",

    "gallery.empty.title": "The gallery is waiting for its first project 🎨",
    "gallery.empty.body":
      "Nobody has published anything yet — so this is your chance. Build a small page, a game, or a card for a friend, and be the first work on this wall.",
    "gallery.empty.cta": "Start your first project",

    "gallery.lang.html": "HTML",
    "gallery.lang.css": "CSS",
    "gallery.lang.javascript": "JavaScript",
    "gallery.lang.python": "Python",
  } as Record<string, string>,
};
