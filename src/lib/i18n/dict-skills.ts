/**
 * The skill map (`/skills`).
 *
 * Two rules govern every string here.
 *
 * First: "we haven't measured this" and "you scored zero" are different claims,
 * and the wording must never let them blur. A child told they are at 0% on a
 * skill nobody has taught them yet learns something false and discouraging in
 * one screen, so the unmeasured state gets its own vocabulary — قياس, not درجة.
 *
 * Second: a mastery band describes a piece of work, never a person. There is no
 * "ضعيف" in this file. The lowest band is an instruction ("تحتاج تمريناً") that
 * comes attached to a link, because a map that delivers a verdict without
 * offering a next step is just a report card with icons.
 */
export const skillsDict = {
  ar: {
    "sk.title": "خريطة المهارات",
    "sk.subtitle.student": "ما الذي تتقنه فعلاً — لا كم درساً أنهيت.",
    "sk.subtitle.staff": "ما الذي أتقنته الشعبة فعلاً، وما الذي يحتاج إعادة شرح.",

    // Bands. Deliberately about the work, not the learner.
    "sk.band.strong": "متمكّن",
    "sk.band.solid": "جيد",
    "sk.band.practice": "تحتاج تمريناً",
    "sk.band.unproven": "لم نقس هذه بعد",

    "sk.unproven.section": "مهارات لم نقسها بعد",
    "sk.unproven.note":
      "لا يوجد لدينا ما يكفي من العمل لنحكم على هذه المهارات — وهذا ليس صفراً، بل يعني ببساطة أنّ دورها لم يأتِ.",
    "sk.unproven.short": "بانتظار أول تمرين",

    // Arabic counts أربع مرات past the singular, so evidence gets four keys.
    "sk.evidence.one": "دليل واحد",
    "sk.evidence.two": "دليلان",
    "sk.evidence.few": "{count} أدلة",
    "sk.evidence.many": "{count} دليلاً",

    // ── Student ──
    "sk.you.measured": "مهارات قِسناها",
    "sk.you.strong": "مهارات متمكّن منها",
    "sk.you.waiting": "بانتظار القياس",
    "sk.you.section": "مهاراتك المقيسة",
    "sk.you.empty": "لم نجمع بعد ما يكفي من العمل لرسم خريطتك. ابدأ بأي درس أو تحدٍّ، وستظهر هنا.",

    "sk.focus.title": "ابدأ من هنا",
    "sk.focus.body": "هذه المهارات هي الأعلى مردوداً لك الآن — تمرين واحد على كل منها يغيّر خريطتك.",
    "sk.focus.empty": "لا شيء يحتاج تمريناً عاجلاً الآن. أكمل على راحتك 🌱",
    "sk.practice.cta": "تمرّن على هذه",

    "sk.explainer.title": "ماذا يعني «التمكّن» هنا؟",
    "sk.explainer.body":
      "التمكّن ليس نسبة إنجاز. نحن لا نسأل «كم درساً أنهيت؟» بل «هل تستطيع أن تفعلها؟» — والفرق بين السؤالين هو سبب وجود هذه الصفحة.",
    "sk.explainer.sources": "من أين يأتي الدليل؟",
    "sk.explainer.exercises": "التمارين — دليل جيد، لكنه يقلّ كلما زادت المحاولات: النجاح من المحاولة الحادية عشرة ليس تمكّناً.",
    "sk.explainer.quizzes": "الاختبارات — دليل خفيف بمفرده، لكنه كثير العدد فيُوازن غيره.",
    "sk.explainer.challenges":
      "التحدّيات — أقوى دليل لدينا. توقّع مخرجات الكود أو ترتيب سطوره لا يمكن تجاوزه بالتخمين أو بنسخ المثال، ولذلك يزن أكثر من غيره.",
    "sk.explainer.recency": "العمل الأحدث يزن أكثر من القديم — الناس يتحسّنون، وخريطة لا تنسى تعثّراً قديماً تتوقف عن قول الحقيقة.",
    "sk.explainer.unproven": "وحين لا يكفي الدليل، نقول ذلك صراحةً بدل أن نخمّن رقماً.",

    // ── Teacher / admin ──
    "sk.class.pick": "الشعبة",
    "sk.class.section": "الأضعف أولاً",
    "sk.class.sectionNote": "مرتّبة من الأقل تمكّناً — هذه أولويات إعادة الشرح.",
    "sk.class.untaught": "لم تُدرَّس بعد",
    "sk.class.untaughtNote":
      "لا يوجد دليل على هذه المهارات لدى أي طالب في الشعبة. غالباً لأنّ دورها لم يأتِ في المنهج — لا لأنّ أحداً أخفق فيها.",
    "sk.class.avg": "متوسط التمكّن",
    "sk.class.students.one": "طالب واحد لديه دليل",
    "sk.class.students.two": "طالبان لديهما دليل",
    "sk.class.students.few": "{count} طلاب لديهم دليل",
    "sk.class.students.many": "{count} طالباً لديهم دليل",
    "sk.class.coverage": "التغطية",
    "sk.class.coverageNote": "المتوسط محسوب على الطلاب الذين لديهم دليل فقط، لا على الشعبة كاملة.",
    "sk.class.planCta": "خطة درس لهذه المهارة",
    "sk.class.empty": "لا يوجد طلاب في هذه الشعبة بعد.",
    "sk.class.noEvidence": "لم نجمع بعد أي عمل من هذه الشعبة، فلا خريطة نرسمها اليوم.",
    "sk.class.noClasses": "لا توجد شعب مرتبطة بحسابك.",
    "sk.class.needsWork": "تحتاج إعادة شرح",
    "sk.class.mastered": "مستقرّة",
  },
  en: {
    "sk.title": "Skill map",
    "sk.subtitle.student": "What you can actually do — not how many lessons you finished.",
    "sk.subtitle.staff": "What the class has actually mastered, and what needs reteaching.",

    "sk.band.strong": "Strong",
    "sk.band.solid": "Solid",
    "sk.band.practice": "Needs practice",
    "sk.band.unproven": "Not measured yet",

    "sk.unproven.section": "Skills we haven't measured yet",
    "sk.unproven.note":
      "There isn't enough work here to judge these skills — that is not a zero, it simply means their turn hasn't come.",
    "sk.unproven.short": "Awaiting first attempt",

    "sk.evidence.one": "1 data point",
    "sk.evidence.two": "2 data points",
    "sk.evidence.few": "{count} data points",
    "sk.evidence.many": "{count} data points",

    "sk.you.measured": "Skills measured",
    "sk.you.strong": "Skills you're strong at",
    "sk.you.waiting": "Awaiting evidence",
    "sk.you.section": "Your measured skills",
    "sk.you.empty": "We haven't gathered enough work to draw your map yet. Start any lesson or challenge and it will appear here.",

    "sk.focus.title": "Start here",
    "sk.focus.body": "These are the highest-return skills for you right now — one practice each changes your map.",
    "sk.focus.empty": "Nothing needs urgent practice right now. Keep going at your own pace 🌱",
    "sk.practice.cta": "Practise this",

    "sk.explainer.title": "What does mastery mean here?",
    "sk.explainer.body":
      "Mastery is not a completion percentage. We don't ask \"how many lessons did you finish?\" but \"can you do it?\" — and the gap between those two questions is why this page exists.",
    "sk.explainer.sources": "Where the evidence comes from",
    "sk.explainer.exercises": "Exercises — decent evidence, discounted by attempts: passing on the eleventh try isn't mastery.",
    "sk.explainer.quizzes": "Quizzes — weak on their own, but plentiful enough to balance the rest.",
    "sk.explainer.challenges":
      "Challenges — the strongest signal we have. Predicting output or ordering lines can't be guessed or copied from the example, so it weighs most.",
    "sk.explainer.recency": "Recent work counts for more than old work — people improve, and a map that never forgets an early stumble stops being true.",
    "sk.explainer.unproven": "And when the evidence isn't enough, we say so instead of guessing a number.",

    "sk.class.pick": "Class",
    "sk.class.section": "Weakest first",
    "sk.class.sectionNote": "Ordered from least mastered — these are your reteaching priorities.",
    "sk.class.untaught": "Not taught yet",
    "sk.class.untaughtNote":
      "No student in this class has evidence on these skills — most likely their turn hasn't come in the curriculum, not that anyone failed them.",
    "sk.class.avg": "Average mastery",
    "sk.class.students.one": "1 student with evidence",
    "sk.class.students.two": "2 students with evidence",
    "sk.class.students.few": "{count} students with evidence",
    "sk.class.students.many": "{count} students with evidence",
    "sk.class.coverage": "Coverage",
    "sk.class.coverageNote": "The average covers only students who have evidence, not the whole class.",
    "sk.class.planCta": "Lesson plan for this skill",
    "sk.class.empty": "No students in this class yet.",
    "sk.class.noEvidence": "We haven't gathered any work from this class yet, so there is no map to draw today.",
    "sk.class.noClasses": "No classes are linked to your account.",
    "sk.class.needsWork": "Needs reteaching",
    "sk.class.mastered": "Steady",
  },
};
