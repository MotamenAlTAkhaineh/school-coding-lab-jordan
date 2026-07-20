import type {
  AiLog,
  Announcement,
  Assignment,
  Certificate,
  Challenge,
  ChallengeAttempt,
  ClassStudent,
  CustomLesson,
  Competition,
  CompetitionEntry,
  DailyGoal,
  Feedback,
  Klass,
  LessonUnlock,
  Notification,
  Profile,
  Project,
  ProjectComment,
  ProjectReaction,
  Quiz,
  QuizAttempt,
  ReviewItem,
  School,
  Snippet,
  StudentBadge,
  Submission,
} from "@/types";
// Explicit .ts extension: scripts/generate-seed.mjs loads this module directly
// through Node's ESM loader, which (unlike the bundler) will not guess it.
import { LESSONS, QUIZZES } from "./lessons.ts";
import type { GeneratedLesson, StudioBrief } from "../ai/studio";

/** Fixed reference point so seeded history is stable within a server process. */
const NOW = Date.now();
const DAY = 24 * 60 * 60 * 1000;
const iso = (offsetDays: number) => new Date(NOW + offsetDays * DAY).toISOString();

/**
 * A tiny deterministic PRNG. We avoid Math.random in the seed so that a page
 * rendered on the server and the numbers a principal sees in a demo don't
 * shuffle on every refresh.
 */
function makeRng(seed: number) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

export const DEMO_SCHOOL: School = {
  id: "sch-1",
  name_ar: "مدرسة الرواد الدولية",
  name_en: "Al-Rowad International School",
  city: "عمّان",
  plan: "pilot",
  created_at: iso(-120),
};

/** The three accounts a salesperson clicks during a demo. */
export const DEMO_ACCOUNTS = {
  admin: "admin@demo.com",
  teacher: "teacher@demo.com",
  student: "student@demo.com",
} as const;

const STUDENT_NAMES = [
  "ليان", "أحمد", "سارة", "عمر", "جنى", "يوسف", "رغد", "زيد",
  "مريم", "كرم", "لين", "حمزة", "دانا", "علي", "تالا", "مالك",
  "شهد", "آدم", "ريما", "قصي", "نور", "سيف", "هيا", "بشار",
];

const AVATARS = ["🦊", "🐼", "🦁", "🐧", "🦉", "🐨", "🐯", "🦄", "🐸", "🐙", "🦕", "🐝"];

function buildProfiles(): Profile[] {
  const rng = makeRng(42);
  const profiles: Profile[] = [
    {
      id: "usr-admin",
      school_id: "sch-1",
      role: "admin",
      first_name: "هالة",
      last_name: "المصري",
      school_student_id: null,
      email: DEMO_ACCOUNTS.admin,
      grade_level: null,
      avatar_emoji: "👩‍💼",
      points: 0,
      streak_days: 0,
      last_active_date: null,
      created_at: iso(-120),
    },
    {
      id: "usr-teacher",
      school_id: "sch-1",
      role: "teacher",
      first_name: "رامي",
      last_name: "الخطيب",
      school_student_id: null,
      email: DEMO_ACCOUNTS.teacher,
      grade_level: null,
      avatar_emoji: "👨‍🏫",
      points: 0,
      streak_days: 0,
      last_active_date: null,
      created_at: iso(-115),
    },
    {
      id: "usr-teacher-2",
      school_id: "sch-1",
      role: "teacher",
      first_name: "نداء",
      last_name: "العبادي",
      school_student_id: null,
      email: "nidaa@demo.com",
      grade_level: null,
      avatar_emoji: "👩‍🏫",
      points: 0,
      streak_days: 0,
      last_active_date: null,
      created_at: iso(-110),
    },
  ];

  // Students carry a first name and a school ID only — no surname, no personal
  // email. This is the privacy rule the schema and the UI both enforce.
  STUDENT_NAMES.forEach((name, i) => {
    const grade = i < 8 ? 6 : i < 16 ? 7 : 8;
    const isDemoStudent = i === 0;
    profiles.push({
      id: isDemoStudent ? "usr-student" : `usr-s${i + 1}`,
      school_id: "sch-1",
      role: "student",
      first_name: name,
      last_name: null,
      school_student_id: `S-${1001 + i}`,
      email: isDemoStudent ? DEMO_ACCOUNTS.student : null,
      grade_level: grade,
      avatar_emoji: AVATARS[i % AVATARS.length],
      points: isDemoStudent ? 240 : Math.floor(rng() * 300) + 40,
      // The demo student's streak is live: their last activity was yesterday,
      // so the first exercise they pass in a demo visibly bumps 3 → 4.
      streak_days: isDemoStudent ? 3 : Math.floor(rng() * 6),
      last_active_date: isDemoStudent ? iso(-1) : rng() > 0.4 ? iso(-Math.floor(rng() * 5) - 1) : null,
      created_at: iso(-90 + i),
    });
  });

  return profiles;
}

const PROFILES = buildProfiles();
const STUDENTS = PROFILES.filter((p) => p.role === "student");

const CLASSES: Klass[] = [
  {
    id: "cls-1",
    school_id: "sch-1",
    teacher_id: "usr-teacher",
    name: "السادس - أ",
    grade_level: 6,
    ai_hints_enabled: true,
    lesson_gating_enabled: false,
    created_at: iso(-80),
  },
  {
    id: "cls-2",
    school_id: "sch-1",
    teacher_id: "usr-teacher",
    name: "السابع - ب",
    grade_level: 7,
    ai_hints_enabled: true,
    lesson_gating_enabled: false,
    created_at: iso(-78),
  },
  {
    id: "cls-3",
    school_id: "sch-1",
    teacher_id: "usr-teacher-2",
    name: "الثامن - أ",
    grade_level: 8,
    // Deliberately off, so the demo can show the per-class AI kill switch working.
    ai_hints_enabled: false,
    lesson_gating_enabled: false,
    created_at: iso(-75),
  },
];

const CLASS_STUDENTS: ClassStudent[] = STUDENTS.map((s, i) => ({
  class_id: i < 8 ? "cls-1" : i < 16 ? "cls-2" : "cls-3",
  student_id: s.id,
  joined_at: iso(-70 + i),
}));

const ASSIGNMENTS: Assignment[] = [
  // Grade 6 class: through the CSS lesson.
  ...["lsn-1", "lsn-2", "lsn-3", "lsn-4"].map((lessonId, i) => ({
    id: `asg-1-${i + 1}`,
    class_id: "cls-1",
    lesson_id: lessonId,
    assigned_by: "usr-teacher",
    due_at: iso(-30 + i * 7),
    created_at: iso(-60 + i * 7),
  })),
  // Grade 7 class: pushing into JavaScript.
  ...["lsn-1", "lsn-2", "lsn-3", "lsn-4", "lsn-5", "lsn-6"].map((lessonId, i) => ({
    id: `asg-2-${i + 1}`,
    class_id: "cls-2",
    lesson_id: lessonId,
    assigned_by: "usr-teacher",
    due_at: iso(-35 + i * 6),
    created_at: iso(-65 + i * 6),
  })),
  // Grade 8 class: the full track, including the AI lessons.
  ...["lsn-3", "lsn-5", "lsn-6", "lsn-7", "lsn-8", "lsn-9", "lsn-10"].map((lessonId, i) => ({
    id: `asg-3-${i + 1}`,
    class_id: "cls-3",
    lesson_id: lessonId,
    assigned_by: "usr-teacher-2",
    due_at: iso(-28 + i * 5),
    created_at: iso(-58 + i * 5),
  })),
];

/**
 * Realistic-looking submission history: most students pass the early lessons,
 * fewer pass the later ones, and the failures cluster on a handful of checks so
 * the teacher's "common mistakes" panel has something true to say.
 */
function buildSubmissions(): Submission[] {
  const rng = makeRng(7);
  const submissions: Submission[] = [];

  STUDENTS.forEach((student, si) => {
    const classId = CLASS_STUDENTS.find((cs) => cs.student_id === student.id)!.class_id;
    const lessonIds = ASSIGNMENTS.filter((a) => a.class_id === classId).map((a) => a.lesson_id);

    lessonIds.forEach((lessonId, li) => {
      const lesson = LESSONS.find((l) => l.id === lessonId);
      if (!lesson?.exercise) return;

      // Later lessons in the sequence are progressively less likely to be done.
      const progressChance = 1 - li * 0.12;
      const roll = rng();
      if (roll > progressChance) return; // not started

      const passed = rng() > 0.25;
      const failedChecks = passed
        ? []
        : // Failures concentrate on the first and last check of the exercise —
          // in practice that's the forgotten closing tag and the missed count.
          [lesson.exercise.checks[0].id, lesson.exercise.checks[lesson.exercise.checks.length - 1].id].filter(
            (_, idx) => rng() > 0.35 || idx === 0,
          );

      submissions.push({
        id: `sub-${si}-${li}`,
        student_id: student.id,
        lesson_id: lessonId,
        exercise_id: lesson.exercise.id,
        code: lesson.exercise.starter_code,
        status: passed ? "passed" : "in_progress",
        failed_check_ids: failedChecks,
        score: passed ? lesson.exercise.points : 0,
        attempts: passed ? Math.floor(rng() * 3) + 1 : Math.floor(rng() * 4) + 2,
        updated_at: iso(-40 + li * 4 + Math.floor(rng() * 3)),
      });
    });
  });

  return submissions;
}

function buildQuizAttempts(): QuizAttempt[] {
  const rng = makeRng(99);
  const attempts: QuizAttempt[] = [];

  STUDENTS.forEach((student, si) => {
    const classId = CLASS_STUDENTS.find((cs) => cs.student_id === student.id)!.class_id;
    const lessonIds = ASSIGNMENTS.filter((a) => a.class_id === classId).map((a) => a.lesson_id);

    lessonIds.forEach((lessonId, li) => {
      const lesson = LESSONS.find((l) => l.id === lessonId);
      if (!lesson?.quiz_id) return;
      if (rng() > 0.7 - li * 0.05) return;

      const maxScore = 30;
      const score = [10, 20, 20, 30, 30, 30][Math.floor(rng() * 6)];

      attempts.push({
        id: `att-${si}-${li}`,
        quiz_id: lesson.quiz_id,
        student_id: student.id,
        answers: {},
        score,
        max_score: maxScore,
        submitted_at: iso(-38 + li * 4),
      });
    });
  });

  return attempts;
}

const COMPETITIONS: Competition[] = [
  {
    id: "cmp-1",
    school_id: "sch-1",
    created_by: "usr-teacher",
    title_ar: "تحدي البطاقة الأجمل",
    title_en: "The Prettiest Card Challenge",
    description_ar:
      "صمّم بطاقة تعريف بمدرستك باستخدام HTML و CSS. البطاقة يجب أن تحتوي عنواناً، فقرة، ولوناً للخلفية.\n\nالأسرع في التسليم يحصل على نقاط أعلى — لكن الحل يجب أن يجتاز كل الشروط أولاً!",
    description_en:
      "Design a card for your school using HTML and CSS. It must have a heading, a paragraph, and a background colour.\n\nSubmitting sooner earns more points — but your solution has to pass every requirement first!",
    language: "html",
    starter_code: `<style>
  /* نسّق بطاقتك هنا */

</style>

<h1>...</h1>
<p>...</p>
`,
    checks: [
      {
        id: "cc-1-1",
        kind: "regex",
        pattern: "<h1>\\s*[^\\s.<][\\s\\S]*?</h1>",
        label_ar: "عنوان <h1> غير فارغ",
        label_en: "A non-empty <h1>",
        hint_ar: "أضف عنواناً للبطاقة بين <h1> و </h1>.",
        hint_en: "Add a card title between <h1> and </h1>.",
      },
      {
        id: "cc-1-2",
        kind: "regex",
        pattern: "<p>\\s*[^\\s.<][\\s\\S]*?</p>",
        label_ar: "فقرة <p> غير فارغة",
        label_en: "A non-empty <p>",
        hint_ar: "أضف فقرة تعرّف بمدرستك.",
        hint_en: "Add a paragraph describing your school.",
      },
      {
        id: "cc-1-3",
        kind: "regex",
        pattern: "background(-color)?\\s*:\\s*\\S+",
        label_ar: "لون خلفية",
        label_en: "A background colour",
        hint_ar: "استخدم background-color داخل وسم <style>.",
        hint_en: "Use background-color inside the <style> tag.",
      },
      {
        id: "cc-1-4",
        kind: "regex",
        pattern: "color\\s*:\\s*\\S+",
        label_ar: "لون نص",
        label_en: "A text colour",
        hint_ar: "لوّن النص باستخدام الخاصية color.",
        hint_en: "Colour the text using the color property.",
      },
    ],
    starts_at: iso(-2),
    ends_at: iso(3),
    base_points: 100,
    status: "active",
  },
  {
    id: "cmp-2",
    school_id: "sch-1",
    created_by: "usr-teacher-2",
    title_ar: "سباق الحلقات",
    title_en: "The Loop Race",
    description_ar:
      "اكتب برنامجاً يطبع الأرقام الزوجية من 2 إلى 20 باستخدام حلقة for.\n\nتلميح: الرقم الزوجي هو الذي باقي قسمته على 2 يساوي صفراً.",
    description_en:
      "Write a program that prints the even numbers from 2 to 20 using a for loop.\n\nHint: an even number is one whose remainder when divided by 2 is zero.",
    language: "javascript",
    starter_code: `// اطبع الأرقام الزوجية من 2 إلى 20

`,
    checks: [
      {
        id: "cc-2-1",
        kind: "regex",
        pattern: "for\\s*\\([^)]*;[^)]*;[^)]*\\)",
        label_ar: "حلقة for كاملة",
        label_en: "A complete for loop",
        hint_ar: "الحلقة تحتاج ثلاثة أجزاء: البداية، الشرط، والتقدّم.",
        hint_en: "The loop needs three parts: start, condition, and step.",
      },
      {
        id: "cc-2-2",
        kind: "contains",
        pattern: "console.log",
        label_ar: "طباعة داخل الحلقة",
        label_en: "Prints inside the loop",
        hint_ar: "استخدم console.log لطباعة كل رقم.",
        hint_en: "Use console.log to print each number.",
      },
      {
        id: "cc-2-3",
        kind: "regex",
        pattern: "(%\\s*2|\\+=\\s*2|i\\s*\\*\\s*2)",
        label_ar: "منطق يختار الأرقام الزوجية",
        label_en: "Logic that selects even numbers",
        hint_ar: "إما أن تزيد العدّاد بمقدار 2، أو تستخدم % 2 === 0 لفحص الزوجية.",
        hint_en: "Either step the counter by 2, or test evenness with % 2 === 0.",
      },
    ],
    starts_at: iso(2),
    ends_at: iso(9),
    base_points: 120,
    status: "upcoming",
  },
  {
    id: "cmp-3",
    school_id: "sch-1",
    created_by: "usr-teacher",
    title_ar: "مسابقة أول صفحة ويب",
    title_en: "First Web Page Contest",
    description_ar: "مسابقة الشهر الماضي: أنشئ صفحة تعريف بنفسك.",
    description_en: "Last month's contest: build a page introducing yourself.",
    language: "html",
    starter_code: `<h1>...</h1>\n`,
    checks: [
      {
        id: "cc-3-1",
        kind: "regex",
        pattern: "<h1>\\s*[^\\s.<][\\s\\S]*?</h1>",
        label_ar: "عنوان <h1>",
        label_en: "An <h1> heading",
        hint_ar: "أضف عنواناً.",
        hint_en: "Add a heading.",
      },
    ],
    starts_at: iso(-20),
    ends_at: iso(-13),
    base_points: 80,
    status: "ended",
  },
];

function buildCompetitionEntries(): CompetitionEntry[] {
  const rng = makeRng(21);
  const entries: CompetitionEntry[] = [];

  // Active competition: about half the school has submitted so far.
  STUDENTS.forEach((student, i) => {
    if (rng() > 0.55) return;
    const passed = rng() > 0.2;
    const hoursIn = Math.floor(rng() * 40) + 1;
    entries.push({
      id: `ent-1-${i}`,
      competition_id: "cmp-1",
      student_id: student.id,
      code: "<h1>مدرستي</h1>",
      // Correctness first, speed second: a passing solution submitted later
      // still beats a failing one submitted instantly.
      points: passed ? Math.max(40, 100 - hoursIn) : 0,
      passed,
      submitted_at: iso(-2 + hoursIn / 24),
      joined_at: iso(-2),
    });
  });

  // Ended competition: full participation from the two older classes.
  STUDENTS.slice(8).forEach((student, i) => {
    if (rng() > 0.75) return;
    entries.push({
      id: `ent-3-${i}`,
      competition_id: "cmp-3",
      student_id: student.id,
      code: "<h1>صفحتي</h1>",
      points: Math.max(30, 80 - Math.floor(rng() * 40)),
      passed: true,
      submitted_at: iso(-15),
      joined_at: iso(-19),
    });
  });

  return entries;
}

function buildStudentBadges(submissions: Submission[]): StudentBadge[] {
  const badges: StudentBadge[] = [];
  const map: Record<string, string> = {
    "lsn-3": "html_starter",
    "lsn-4": "css_designer",
    "lsn-5": "js_beginner",
    "lsn-8": "problem_solver",
    "lsn-10": "ai_explorer",
  };

  for (const sub of submissions) {
    if (sub.status !== "passed") continue;
    const code = map[sub.lesson_id];
    if (!code) continue;
    if (badges.some((b) => b.student_id === sub.student_id && b.badge_code === code)) continue;
    badges.push({
      student_id: sub.student_id,
      badge_code: code as StudentBadge["badge_code"],
      earned_at: sub.updated_at,
    });
  }

  return badges;
}

const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    school_id: "sch-1",
    class_id: null,
    author_id: "usr-admin",
    title: "انطلاق مسابقة البطاقة الأجمل 🏆",
    body: "بدأت مسابقة هذا الأسبوع! صمّموا بطاقة تعريف بالمدرسة باستخدام HTML و CSS. آخر موعد للتسليم بعد ثلاثة أيام — بالتوفيق للجميع.",
    created_at: iso(-2),
  },
  {
    id: "ann-2",
    school_id: "sch-1",
    class_id: "cls-1",
    author_id: "usr-teacher",
    title: "مراجعة درس CSS يوم الأربعاء",
    body: "لاحظت أن عدداً منكم واجه صعوبة في الفاصلة المنقوطة وخاصية background-color. سنراجع الدرس معاً في حصة الأربعاء — أنهوا التمرين قبلها لو سمحتم.",
    created_at: iso(-1),
  },
  {
    id: "ann-3",
    school_id: "sch-1",
    class_id: null,
    author_id: "usr-admin",
    title: "معرض مشاريع نهاية الفصل",
    body: "سيعرض طلاب البرمجة مشاريعهم أمام أولياء الأمور في نهاية الفصل. أفضل ثلاثة مشاريع ستحصل على شهادات تقدير.",
    created_at: iso(-6),
  },
];

/**
 * A teacher-created class quiz (as opposed to the global lesson quizzes): the
 * CSS quiz, approved for class 6-A with a due date. This is what makes the
 * student dashboard's "upcoming quizzes" show a real dated deadline in a demo.
 */
function buildClassQuizzes(): Quiz[] {
  const source = QUIZZES.find((q) => q.id === "qz-4")!;
  return [
    {
      id: "qz-cls-1",
      lesson_id: source.lesson_id,
      class_id: "cls-1",
      title_ar: "اختبار الشعبة: مراجعة CSS",
      title_en: "Class quiz: CSS review",
      due_at: iso(3),
      created_by: "usr-teacher",
      questions: source.questions.map((q, i) => ({ ...q, id: `q-cls1-${i + 1}`, quiz_id: "qz-cls-1" })),
    },
  ];
}

const AI_LOGS: AiLog[] = [
  {
    id: "ai-1",
    school_id: "sch-1",
    user_id: "usr-student",
    class_id: "cls-1",
    feature: "hint",
    prompt: "تمرين: ابنِ صفحة التعريف الخاصة بك — طلب تلميح رقم 1",
    response: "ابدأ بالعنوان: <h1>اسمي ...</h1>. استخدم اسمك الأول فقط.",
    created_at: iso(-3),
  },
  {
    id: "ai-2",
    school_id: "sch-1",
    user_id: "usr-s3",
    class_id: "cls-1",
    feature: "hint",
    prompt: "تمرين: نسّق صفحتك — طلب تلميح رقم 2",
    response: "داخل الأقواس المعقوفة ضع الخصائص. مثال: h1 { color: #2546eb; text-align: center; }",
    created_at: iso(-2),
  },
  {
    id: "ai-3",
    school_id: "sch-1",
    user_id: "usr-s6",
    class_id: "cls-1",
    feature: "code_explanation",
    prompt: "اشرح لي هذا الكود: for (let i = 1; i <= 5; i++) { console.log(i); }",
    response: "هذه حلقة تكرار. تبدأ من 1 وتستمر ما دام i أصغر من أو يساوي 5، وفي كل دورة تزيد i بمقدار واحد وتطبع قيمته.",
    created_at: iso(-1),
  },
  {
    id: "ai-4",
    school_id: "sch-1",
    user_id: "usr-teacher",
    class_id: null,
    feature: "quiz_generator",
    prompt: "ولّد اختباراً من درس: CSS — تنسيق الصفحة",
    response: "تم توليد 3 أسئلة (اختيار من متعدد، صح/خطأ، فهم كود).",
    created_at: iso(-1),
  },
  {
    id: "ai-5",
    school_id: "sch-1",
    user_id: "usr-teacher",
    class_id: null,
    feature: "lesson_simplifier",
    prompt: "بسّط درس: JavaScript — الحلقات",
    response: "نسخة مبسّطة بلغة أسهل، مع أمثلة من الحياة اليومية.",
    created_at: iso(-4),
  },
];

// ── v0.3 seed: gallery, review queue, goals, notifications ─────────────────

/**
 * A handful of published student projects, so the gallery is never an empty
 * state during a demo. Deliberately imperfect code — this is what grade-6 work
 * actually looks like, and a teacher recognises it instantly.
 */
const PROJECTS: Project[] = [
  {
    id: "prj-1",
    school_id: "sch-1",
    class_id: "cls-1",
    student_id: "usr-s3",
    title: "بطاقة عن كوكب المريخ",
    description: "صفحة صغيرة عن المريخ مع ألوان الفضاء.",
    language: "html",
    code: `<style>
  body { background: #0b1026; color: #ffd8a8; text-align: center; font-family: sans-serif; }
  h1 { color: #ff7043; }
  .card { background: #16204a; padding: 20px; border-radius: 16px; max-width: 320px; margin: 30px auto; }
</style>
<div class="card">
  <h1>المريخ 🔴</h1>
  <p>الكوكب الرابع من الشمس، ولونه أحمر بسبب أكسيد الحديد في تربته.</p>
  <p>يوم على المريخ = 24 ساعة و37 دقيقة.</p>
</div>`,
    published: true,
    // The teacher's pick — so the gallery's featured slot has something in it
    // the first time anyone opens the page.
    featured: true,
    remixed_from: null,
    created_at: iso(-6),
    updated_at: iso(-6),
  },
  {
    id: "prj-2",
    school_id: "sch-1",
    class_id: "cls-1",
    student_id: "usr-s7",
    title: "آلة حاسبة للأعمار",
    description: "تحسب كم يوماً عشت.",
    language: "javascript",
    code: `let age = 12;
let days = age * 365;
console.log("عشت تقريباً " + days + " يوماً!");
console.log("وهذا يعني " + (days * 24) + " ساعة.");`,
    published: true,
    featured: false,
    remixed_from: null,
    created_at: iso(-4),
    updated_at: iso(-4),
  },
  {
    id: "prj-3",
    school_id: "sch-1",
    class_id: "cls-2",
    student_id: "usr-s11",
    title: "جدول الضرب بالبايثون",
    description: "يطبع جدول الضرب لأي رقم.",
    language: "python",
    code: `number = 7
for i in range(1, 11):
    print(number, "x", i, "=", number * i)`,
    published: true,
    featured: false,
    remixed_from: null,
    created_at: iso(-2),
    updated_at: iso(-2),
  },
];


/**
 * A few reactions so the gallery reads as a place people visit, not a wall
 * nobody has looked at.
 */
const PROJECT_REACTIONS: ProjectReaction[] = [
  { project_id: "prj-1", student_id: "usr-student", kind: "beautiful", created_at: iso(-5) },
  { project_id: "prj-1", student_id: "usr-s5", kind: "love", created_at: iso(-5) },
  { project_id: "prj-1", student_id: "usr-s8", kind: "clever", created_at: iso(-4) },
  { project_id: "prj-2", student_id: "usr-student", kind: "clever", created_at: iso(-3) },
  { project_id: "prj-2", student_id: "usr-s2", kind: "funny", created_at: iso(-3) },
  { project_id: "prj-3", student_id: "usr-s12", kind: "clever", created_at: iso(-1) },
];

const FEEDBACK: Feedback[] = [
  {
    id: "fb-1",
    submission_id: "sub-usr-student-lsn-3",
    student_id: "usr-student",
    teacher_id: "usr-teacher",
    body: "ممتاز يا ليان! العنوان واضح والفقرة مرتّبة. جرّبي في المرة القادمة أن تضيفي قائمة <ul> بهواياتك.",
    score_override: null,
    created_at: iso(-5),
  },
];

const NOTIFICATIONS: Notification[] = [
  {
    id: "ntf-1",
    user_id: "usr-student",
    kind: "feedback",
    title_ar: "ملاحظة من معلمك",
    title_en: "A note from your teacher",
    body_ar: "الأستاذ رامي علّق على حلّك في درس HTML.",
    body_en: "Mr. Rami commented on your HTML exercise.",
    href: "/student",
    read: false,
    created_at: iso(-5),
  },
  {
    id: "ntf-2",
    user_id: "usr-student",
    kind: "badge",
    title_ar: "شارة جديدة! 🏗️",
    title_en: "New badge! 🏗️",
    body_ar: "حصلت على شارة HTML Starter.",
    body_en: "You earned the HTML Starter badge.",
    href: "/student",
    read: true,
    created_at: iso(-7),
  },
];

/**
 * A small review backlog for the demo student, so "المراجعة الذكية" opens with
 * something in it rather than an empty congratulations screen.
 */
function buildReviewItems(): ReviewItem[] {
  const lesson3 = QUIZZES.find((q) => q.id === "qz-3");
  const lesson5 = QUIZZES.find((q) => q.id === "qz-5");
  const items: ReviewItem[] = [];
  if (lesson3?.questions[1]) {
    items.push({
      id: "rev-1",
      student_id: "usr-student",
      quiz_id: lesson3.id,
      question_id: lesson3.questions[1].id,
      interval_days: 1,
      due_at: iso(-1),
      times_correct: 0,
      times_wrong: 1,
    });
  }
  if (lesson5?.questions[0]) {
    items.push({
      id: "rev-2",
      student_id: "usr-student",
      quiz_id: lesson5.id,
      question_id: lesson5.questions[0].id,
      interval_days: 2,
      due_at: iso(0),
      times_correct: 1,
      times_wrong: 1,
    });
  }
  return items;
}

const SNIPPETS: Snippet[] = [
  {
    id: "snp-1",
    student_id: "usr-student",
    title: "تجربة ألوان",
    language: "html",
    code: `<style>body { background: linear-gradient(#f6d365, #fda085); }</style>
<h1>أجرّب التدرّج اللوني</h1>`,
    updated_at: iso(-2),
  },
];

/**
 * A little challenge history for the demo student, so the skill map opens with
 * a real shape rather than ten empty bars — and so at least one skill reads as
 * genuinely weak, because a mastery map where everything is green teaches a
 * teacher nothing.
 */
function buildChallengeAttempts(): ChallengeAttempt[] {
  return [
    {
      id: "cha-1",
      challenge_id: "chl-1",
      student_id: "usr-student",
      correct: true,
      accuracy: 100,
      seconds: 74,
      xp_awarded: 15,
      attempted_at: iso(-4),
    },
    {
      id: "cha-2",
      challenge_id: "chl-2",
      student_id: "usr-student",
      correct: true,
      accuracy: 100,
      seconds: 31,
      xp_awarded: 10,
      attempted_at: iso(-4),
    },
    // Loops are where this student is actually struggling — the map should say so.
    {
      id: "cha-3",
      challenge_id: "chl-6",
      student_id: "usr-student",
      correct: false,
      accuracy: 0,
      seconds: 22,
      xp_awarded: 0,
      attempted_at: iso(-2),
    },
    {
      id: "cha-4",
      challenge_id: "chl-4",
      student_id: "usr-student",
      correct: false,
      accuracy: 0,
      seconds: 40,
      xp_awarded: 0,
      attempted_at: iso(-2),
    },
    {
      id: "cha-5",
      challenge_id: "chl-3",
      student_id: "usr-s3",
      correct: true,
      accuracy: 100,
      seconds: 55,
      xp_awarded: 10,
      attempted_at: iso(-3),
    },
    {
      id: "cha-6",
      challenge_id: "chl-5",
      student_id: "usr-s7",
      correct: true,
      accuracy: 100,
      seconds: 48,
      xp_awarded: 15,
      attempted_at: iso(-1),
    },
  ];
}

/** One immutable snapshot of the demo school, built once per server process. */
export function buildDemoData() {
  const submissions = buildSubmissions();
  return {
    school: DEMO_SCHOOL,
    profiles: PROFILES,
    classes: CLASSES,
    classStudents: CLASS_STUDENTS,
    assignments: ASSIGNMENTS,
    submissions,
    quizAttempts: buildQuizAttempts(),
    competitions: COMPETITIONS,
    competitionEntries: buildCompetitionEntries(),
    studentBadges: buildStudentBadges(submissions),
    aiLogs: AI_LOGS,
    announcements: ANNOUNCEMENTS,
    /** Teacher-created quizzes. Grows at runtime when a teacher approves a generated quiz. */
    classQuizzes: buildClassQuizzes(),
    // v0.3
    projects: PROJECTS,
    lessonUnlocks: [] as LessonUnlock[],
    certificates: [] as Certificate[],
    notifications: NOTIFICATIONS,
    feedback: FEEDBACK,
    dailyGoals: [] as DailyGoal[],
    reviewItems: buildReviewItems(),
    snippets: SNIPPETS,
    // v0.4 — teacher-generated challenges land here; the seeded bank lives in
    // src/lib/seed/challenges.ts alongside the curriculum it belongs to.
    classChallenges: [] as Challenge[],
    challengeAttempts: buildChallengeAttempts(),
    // v0.5
    customLessons: [] as CustomLesson[],
    /**
     * Generated lessons a teacher hasn't published yet, keyed by teacher id.
     * Held server-side so the answer key and sample solution never sit in a
     * client bundle waiting for a publish click.
     */
    lessonDrafts: new Map<string, { draft: GeneratedLesson; brief: StudioBrief }>(),
    projectReactions: PROJECT_REACTIONS,
    projectComments: [] as ProjectComment[],
    /**
     * Snippet id → the project it was remixed from.
     *
     * Recorded server-side at remix time rather than carried on the client,
     * because attribution the student could assert is attribution anyone could
     * fake — and the point of it is to credit the original author.
     */
    remixOrigins: new Map<string, string>(),
  };
}

export type DemoData = ReturnType<typeof buildDemoData>;
