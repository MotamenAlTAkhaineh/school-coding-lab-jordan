/**
 * Strings for the free playground (`/playground`).
 *
 * Arabic is written here first and English is the translation, not the other way
 * round — the tone below is deliberately the tone of a friend sitting next to
 * the student, because this is the one screen in the product where nobody is
 * grading them and the copy should say so.
 */
export const playgroundDict = {
  ar: {
    "playground.title": "المختبر الحر",
    "playground.subtitle": "اكتب ما تريد. لا تمرين، ولا علامة، ولا أحد يصحّح.",
    "playground.freeNote": "كل ما تكتبه هنا لك وحدك، حتى تختار أن تنشره.",

    "playground.language": "اللغة",
    "playground.lang.html": "HTML",
    "playground.lang.css": "CSS",
    "playground.lang.javascript": "JavaScript",
    "playground.lang.python": "بايثون",

    "playground.editor": "المحرّر",
    "playground.preview": "النتيجة",
    "playground.run": "شغّل الكود",
    "playground.reset": "أعد الكود الأصلي",
    "playground.resetConfirm": "سيُمسح ما كتبته في هذه اللغة ويعود الكود الأصلي. أتريد المتابعة؟",

    "playground.pythonNote":
      "بايثون يعمل داخل متصفحك. أول تشغيل ينزّل محرّك بايثون ويحتاج اتصال إنترنت، وقد يستغرق بضع ثوانٍ — هذا طبيعي.",

    "playground.mySnippets": "أكوادي المحفوظة",
    "playground.empty": "لا يوجد كود محفوظ بعد. اكتب شيئاً ثم اضغط «احفظ».",
    "playground.new": "كود جديد",
    "playground.titleLabel": "اسم الكود",
    "playground.titlePlaceholder": "مثلاً: صفحتي الملوّنة",
    "playground.save": "احفظ",
    "playground.saving": "جارٍ الحفظ...",
    "playground.saved": "تم الحفظ ✓",
    "playground.unsaved": "تعديلات غير محفوظة",
    "playground.delete": "حذف",
    "playground.deleteConfirm": "أتريد حذف «{title}»؟ لا يمكن التراجع عن هذا.",

    "playground.doctor": "طبيب الأخطاء",
    "playground.doctorWorking": "يفحص كودك...",
    "playground.doctorTitle": "رأي طبيب الأخطاء",
    "playground.doctorIntro": "شغّل كودك أولاً، ثم اسأل الطبيب إن لم تظهر النتيجة كما تتوقع.",
    "playground.doctorLogged": "سيُحفظ هذا التفاعل ليطّلع عليه معلمك.",
    "playground.doctorPaused": "المساعدة الذكية متوقفة الآن",
    "playground.doctorEmpty": "اكتب بعض الكود أولاً — لا يوجد ما أفحصه بعد.",

    "playground.publish": "انشر في المعرض",
    "playground.publish.title": "انشر مشروعك",
    "playground.publish.intro": "أعطِ مشروعك عنواناً وكلمة تعريف، وسيراه زملاؤك في المعرض.",
    "playground.publish.name": "عنوان المشروع",
    "playground.publish.namePlaceholder": "مثلاً: بطاقة عيد ميلاد",
    "playground.publish.desc": "وصف قصير",
    "playground.publish.descPlaceholder": "ما الذي يميّز مشروعك؟",
    "playground.publish.submit": "انشر",
    "playground.publish.publishing": "جارٍ النشر...",
    "playground.publish.done": "تم النشر! مشروعك الآن في المعرض 🎉",
    "playground.publish.viewGallery": "افتح المعرض",
    "playground.publish.error": "نحتاج عنواناً وبعض الكود قبل النشر.",
  } as Record<string, string>,

  en: {
    "playground.title": "Free Playground",
    "playground.subtitle": "Write whatever you like. No exercise, no score, nobody grading.",
    "playground.freeNote": "Everything you write here is yours alone, until you choose to publish it.",

    "playground.language": "Language",
    "playground.lang.html": "HTML",
    "playground.lang.css": "CSS",
    "playground.lang.javascript": "JavaScript",
    "playground.lang.python": "Python",

    "playground.editor": "Editor",
    "playground.preview": "Result",
    "playground.run": "Run code",
    "playground.reset": "Restore the starter code",
    "playground.resetConfirm": "This clears what you wrote in this language and brings back the starter. Continue?",

    "playground.pythonNote":
      "Python runs inside your browser. The first run downloads the Python engine and needs an internet connection — it can take a few seconds, and that's normal.",

    "playground.mySnippets": "My saved code",
    "playground.empty": "Nothing saved yet. Write something, then press “Save”.",
    "playground.new": "New file",
    "playground.titleLabel": "File name",
    "playground.titlePlaceholder": "e.g. My colourful page",
    "playground.save": "Save",
    "playground.saving": "Saving...",
    "playground.saved": "Saved ✓",
    "playground.unsaved": "Unsaved changes",
    "playground.delete": "Delete",
    "playground.deleteConfirm": "Delete “{title}”? This can't be undone.",

    "playground.doctor": "Error Doctor",
    "playground.doctorWorking": "Looking at your code...",
    "playground.doctorTitle": "The Error Doctor says",
    "playground.doctorIntro": "Run your code first, then ask the doctor if the result isn't what you expected.",
    "playground.doctorLogged": "This interaction is saved for your teacher to review.",
    "playground.doctorPaused": "AI help is paused right now",
    "playground.doctorEmpty": "Write some code first — there's nothing to look at yet.",

    "playground.publish": "Publish to gallery",
    "playground.publish.title": "Publish your project",
    "playground.publish.intro": "Give your project a title and a line of description, and your classmates will see it in the gallery.",
    "playground.publish.name": "Project title",
    "playground.publish.namePlaceholder": "e.g. Birthday card",
    "playground.publish.desc": "Short description",
    "playground.publish.descPlaceholder": "What makes your project special?",
    "playground.publish.submit": "Publish",
    "playground.publish.publishing": "Publishing...",
    "playground.publish.done": "Published! Your project is in the gallery now 🎉",
    "playground.publish.viewGallery": "Open the gallery",
    "playground.publish.error": "We need a title and some code before publishing.",
  } as Record<string, string>,
};
