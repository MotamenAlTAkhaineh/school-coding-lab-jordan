/**
 * Generates supabase/seed.sql from the SAME TypeScript seed the app runs on
 * (src/lib/seed/*). The curriculum therefore has one source of truth: if you fix
 * a typo in a lesson, you regenerate the SQL rather than editing Arabic prose in
 * two places and letting them drift.
 *
 *   npm run seed:sql
 *
 * Node 24 strips the TS types on import, so no build step is needed.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

// A bare Windows path ("C:\...") isn't a URL the ESM loader accepts.
const load = (relative) => import(pathToFileURL(join(root, relative)).href);

const { LESSONS, QUIZZES } = await load("src/lib/seed/lessons.ts");
const { BADGES } = await load("src/lib/seed/badges.ts");
const { buildDemoData } = await load("src/lib/seed/demo-data.ts");

const demo = buildDemoData();

// ── SQL literal helpers ─────────────────────────────────────────────────────

const s = (value) => (value === null || value === undefined ? "null" : `'${String(value).replace(/'/g, "''")}'`);
const n = (value) => (value === null || value === undefined ? "null" : String(value));
const b = (value) => (value ? "true" : "false");
const json = (value) => `'${JSON.stringify(value).replace(/'/g, "''")}'::jsonb`;
const arr = (values) =>
  values?.length ? `ARRAY[${values.map((v) => s(v)).join(", ")}]::text[]` : "'{}'::text[]";

/**
 * Stable UUIDs derived from the seed's own string ids ("lsn-3", "usr-student"),
 * so re-running the seed is idempotent and so the ids stay legible while you're
 * debugging in the Supabase table editor.
 */
function uuid(kind, id) {
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  const input = `${kind}:${id}`;
  for (let i = 0; i < input.length; i++) {
    h1 = Math.imul(h1 ^ input.charCodeAt(i), 16777619) >>> 0;
    h2 = Math.imul(h2 + input.charCodeAt(i), 2246822519) >>> 0;
  }
  const hex = (v) => v.toString(16).padStart(8, "0");
  const raw = `${hex(h1)}${hex(h2)}${hex(h1 ^ h2)}${hex((h1 + h2) >>> 0)}`;
  // Stamp version 4 / variant bits so Postgres accepts it as a well-formed uuid.
  return [
    raw.slice(0, 8),
    raw.slice(8, 12),
    `4${raw.slice(13, 16)}`,
    `8${raw.slice(17, 20)}`,
    raw.slice(20, 32),
  ].join("-");
}

const out = [];
const w = (line = "") => out.push(line);

w("-- ============================================================================");
w("-- School Coding Lab Jordan — seed data");
w("--");
w("-- GENERATED FILE. Do not edit by hand: run `npm run seed:sql` instead.");
w("-- Source of truth: src/lib/seed/{lessons,badges,demo-data}.ts");
w("--");
w("-- Run this AFTER schema.sql, in the Supabase SQL editor.");
w("--");
w("-- It is idempotent: every insert is ON CONFLICT DO UPDATE / DO NOTHING, so you");
w("-- can re-run it after changing a lesson without wiping student progress.");
w("--");
w("-- Demo logins. Create these three users first (Supabase Dashboard →");
w("-- Authentication → Users → Add user, 'Auto Confirm' on), then run this file —");
w("-- the last section links them to their profiles by email:");
w("--     admin@demo.com    (School Admin)");
w("--     teacher@demo.com  (Teacher)");
w("--     student@demo.com  (Student)");
w("-- Any password you like; the demo does not care which.");
w("-- ============================================================================");
w();
w("begin;");
w();

// ── School ──────────────────────────────────────────────────────────────────

const schoolId = uuid("school", demo.school.id);

w("-- ── School ─────────────────────────────────────────────────────────────────");
w("insert into schools (id, name_ar, name_en, city, plan) values");
w(
  `  (${s(schoolId)}, ${s(demo.school.name_ar)}, ${s(demo.school.name_en)}, ${s(demo.school.city)}, ${s(demo.school.plan)})`,
);
w("on conflict (id) do update set name_ar = excluded.name_ar, name_en = excluded.name_en;");
w();

// ── Badges ──────────────────────────────────────────────────────────────────

w("-- ── Badges ─────────────────────────────────────────────────────────────────");
w("insert into badges (code, name_ar, name_en, description_ar, description_en, icon, color) values");
w(
  BADGES.map(
    (x) =>
      `  (${s(x.code)}, ${s(x.name_ar)}, ${s(x.name_en)}, ${s(x.description_ar)}, ${s(x.description_en)}, ${s(x.icon)}, ${s(x.color)})`,
  ).join(",\n"),
);
w("on conflict (code) do update set name_ar = excluded.name_ar, icon = excluded.icon;");
w();

// ── Lessons ─────────────────────────────────────────────────────────────────

w("-- ── Lessons ────────────────────────────────────────────────────────────────");
w(
  "insert into lessons (id, slug, title_ar, title_en, description_ar, description_en, difficulty, grade_level, estimated_minutes, position, icon) values",
);
w(
  LESSONS.map(
    (l) =>
      `  (${s(uuid("lesson", l.id))}, ${s(l.slug)}, ${s(l.title_ar)}, ${s(l.title_en)}, ${s(l.description_ar)}, ${s(l.description_en)}, ${s(l.difficulty)}, ${n(l.grade_level)}, ${n(l.estimated_minutes)}, ${n(l.position)}, ${s(l.icon)})`,
  ).join(",\n"),
);
w("on conflict (id) do update set");
w("  title_ar = excluded.title_ar, title_en = excluded.title_en,");
w("  description_ar = excluded.description_ar, description_en = excluded.description_en,");
w("  difficulty = excluded.difficulty, grade_level = excluded.grade_level,");
w("  estimated_minutes = excluded.estimated_minutes, position = excluded.position, icon = excluded.icon;");
w();

// ── Lesson steps ────────────────────────────────────────────────────────────

const steps = LESSONS.flatMap((l) => l.steps);

w("-- ── Lesson steps ───────────────────────────────────────────────────────────");
w(
  "insert into lesson_steps (id, lesson_id, position, type, title_ar, title_en, body_ar, body_en, example_code, example_language) values",
);
w(
  steps
    .map(
      (st) =>
        `  (${s(uuid("step", st.id))}, ${s(uuid("lesson", st.lesson_id))}, ${n(st.position)}, ${s(st.type)}, ${s(st.title_ar)}, ${s(st.title_en)}, ${s(st.body_ar)}, ${s(st.body_en)}, ${s(st.example_code)}, ${st.example_language ? s(st.example_language) : "null"})`,
    )
    .join(",\n"),
);
w("on conflict (id) do update set");
w("  title_ar = excluded.title_ar, title_en = excluded.title_en,");
w("  body_ar = excluded.body_ar, body_en = excluded.body_en, example_code = excluded.example_code;");
w();

// ── Exercises ───────────────────────────────────────────────────────────────

const exercises = LESSONS.map((l) => l.exercise).filter(Boolean);

w("-- ── Exercises ──────────────────────────────────────────────────────────────");
w("-- `checks` is the grading contract: pure text assertions run in the browser.");
w("-- `hints_*` are the progressive hints behind the student AI Hint button.");
w(
  "insert into exercises (id, lesson_id, language, title_ar, title_en, instructions_ar, instructions_en, starter_code, checks, hints_ar, hints_en, points) values",
);
w(
  exercises
    .map(
      (e) =>
        `  (${s(uuid("exercise", e.id))}, ${s(uuid("lesson", e.lesson_id))}, ${s(e.language)}, ${s(e.title_ar)}, ${s(e.title_en)}, ${s(e.instructions_ar)}, ${s(e.instructions_en)}, ${s(e.starter_code)}, ${json(e.checks)}, ${arr(e.hints_ar)}, ${arr(e.hints_en)}, ${n(e.points)})`,
    )
    .join(",\n"),
);
w("on conflict (id) do update set");
w("  instructions_ar = excluded.instructions_ar, instructions_en = excluded.instructions_en,");
w("  starter_code = excluded.starter_code, checks = excluded.checks,");
w("  hints_ar = excluded.hints_ar, hints_en = excluded.hints_en, points = excluded.points;");
w();

// ── Quizzes ─────────────────────────────────────────────────────────────────

w("-- ── Quizzes ────────────────────────────────────────────────────────────────");
w("-- created_by is left null: these are curriculum quizzes, not a teacher's own.");
w("insert into quizzes (id, lesson_id, class_id, title_ar, title_en, due_at, created_by) values");
w(
  QUIZZES.map(
    (q) =>
      `  (${s(uuid("quiz", q.id))}, ${s(uuid("lesson", q.lesson_id))}, null, ${s(q.title_ar)}, ${s(q.title_en)}, null, null)`,
  ).join(",\n"),
);
w("on conflict (id) do update set title_ar = excluded.title_ar, title_en = excluded.title_en;");
w();

const questions = [...QUIZZES, ...demo.classQuizzes].flatMap((q) => q.questions);

w("-- ── Teacher-created class quizzes ──────────────────────────────────────────");
w("insert into quizzes (id, lesson_id, class_id, title_ar, title_en, due_at, created_by) values");
w(
  demo.classQuizzes
    .map(
      (q) =>
        `  (${s(uuid("quiz", q.id))}, ${q.lesson_id ? s(uuid("lesson", q.lesson_id)) : "null"}, ${q.class_id ? s(uuid("class", q.class_id)) : "null"}, ${s(q.title_ar)}, ${s(q.title_en)}, ${s(q.due_at)}, ${s(uuid("profile", q.created_by))})`,
    )
    .join(",\n"),
);
w("on conflict (id) do update set title_ar = excluded.title_ar, due_at = excluded.due_at;");
w();

w("-- ── Quiz questions ─────────────────────────────────────────────────────────");
w(
  "insert into quiz_questions (id, quiz_id, position, type, prompt_ar, prompt_en, code_snippet, options_ar, options_en, correct_index, explanation_ar, explanation_en, points) values",
);
w(
  questions
    .map(
      (q) =>
        `  (${s(uuid("question", q.id))}, ${s(uuid("quiz", q.quiz_id))}, ${n(q.position)}, ${s(q.type)}, ${s(q.prompt_ar)}, ${s(q.prompt_en)}, ${s(q.code_snippet)}, ${arr(q.options_ar)}, ${arr(q.options_en)}, ${n(q.correct_index)}, ${s(q.explanation_ar)}, ${s(q.explanation_en)}, ${n(q.points)})`,
    )
    .join(",\n"),
);
w("on conflict (id) do update set");
w("  prompt_ar = excluded.prompt_ar, prompt_en = excluded.prompt_en,");
w("  options_ar = excluded.options_ar, options_en = excluded.options_en,");
w("  correct_index = excluded.correct_index;");
w();

// ── People ──────────────────────────────────────────────────────────────────

w("-- ── Profiles ───────────────────────────────────────────────────────────────");
w("-- auth_user_id stays null here. A profile exists as soon as a teacher adds the");
w("-- student to a class; credentials are attached later (see the last section).");
w("-- Students carry a first name and a school ID, and nothing else — the");
w("-- student_privacy CHECK in schema.sql will reject anything more.");
w(
  "insert into profiles (id, school_id, role, first_name, last_name, school_student_id, email, grade_level, avatar_emoji, points, streak_days, last_active_date) values",
);
w(
  demo.profiles
    .map(
      (p) =>
        `  (${s(uuid("profile", p.id))}, ${s(schoolId)}, ${s(p.role)}, ${s(p.first_name)}, ${s(p.last_name)}, ${s(p.school_student_id)}, ${s(p.email)}, ${n(p.grade_level)}, ${s(p.avatar_emoji)}, ${n(p.points)}, ${n(p.streak_days)}, ${s(p.last_active_date)})`,
    )
    .join(",\n"),
);
w("on conflict (id) do update set first_name = excluded.first_name, points = excluded.points;");
w();

w("-- ── Classes ────────────────────────────────────────────────────────────────");
w("insert into classes (id, school_id, teacher_id, name, grade_level, ai_hints_enabled) values");
w(
  demo.classes
    .map(
      (c) =>
        `  (${s(uuid("class", c.id))}, ${s(schoolId)}, ${s(uuid("profile", c.teacher_id))}, ${s(c.name)}, ${n(c.grade_level)}, ${b(c.ai_hints_enabled)})`,
    )
    .join(",\n"),
);
w("on conflict (id) do update set name = excluded.name, ai_hints_enabled = excluded.ai_hints_enabled;");
w();

w("-- ── Class roster ───────────────────────────────────────────────────────────");
w("insert into class_students (class_id, student_id) values");
w(
  demo.classStudents
    .map((cs) => `  (${s(uuid("class", cs.class_id))}, ${s(uuid("profile", cs.student_id))})`)
    .join(",\n"),
);
w("on conflict do nothing;");
w();

w("-- ── Assignments ────────────────────────────────────────────────────────────");
w("insert into assignments (id, class_id, lesson_id, assigned_by, due_at) values");
w(
  demo.assignments
    .map(
      (a) =>
        `  (${s(uuid("assignment", a.id))}, ${s(uuid("class", a.class_id))}, ${s(uuid("lesson", a.lesson_id))}, ${s(uuid("profile", a.assigned_by))}, ${s(a.due_at)})`,
    )
    .join(",\n"),
);
w("on conflict (class_id, lesson_id) do nothing;");
w();

// ── Student activity ────────────────────────────────────────────────────────

w("-- ── Submissions ────────────────────────────────────────────────────────────");
w("-- Realistic history so the teacher's 'common mistakes' panel and the admin's");
w("-- progress numbers have something true to say on day one of a demo.");
w(
  "insert into submissions (id, student_id, lesson_id, exercise_id, code, status, failed_check_ids, score, attempts, updated_at) values",
);
w(
  demo.submissions
    .map(
      (sub) =>
        `  (${s(uuid("submission", sub.id))}, ${s(uuid("profile", sub.student_id))}, ${s(uuid("lesson", sub.lesson_id))}, ${sub.exercise_id ? s(uuid("exercise", sub.exercise_id)) : "null"}, ${s(sub.code)}, ${s(sub.status)}, ${arr(sub.failed_check_ids)}, ${n(sub.score)}, ${n(sub.attempts)}, ${s(sub.updated_at)})`,
    )
    .join(",\n"),
);
w("on conflict (student_id, lesson_id) do nothing;");
w();

w("-- ── Quiz attempts ──────────────────────────────────────────────────────────");
w("insert into quiz_attempts (id, quiz_id, student_id, answers, score, max_score, submitted_at) values");
w(
  demo.quizAttempts
    .map(
      (a) =>
        `  (${s(uuid("attempt", a.id))}, ${s(uuid("quiz", a.quiz_id))}, ${s(uuid("profile", a.student_id))}, ${json(a.answers)}, ${n(a.score)}, ${n(a.max_score)}, ${s(a.submitted_at)})`,
    )
    .join(",\n"),
);
w("on conflict (id) do nothing;");
w();

w("-- ── Competitions ───────────────────────────────────────────────────────────");
w(
  "insert into competitions (id, school_id, created_by, title_ar, title_en, description_ar, description_en, language, starter_code, checks, starts_at, ends_at, base_points, status) values",
);
w(
  demo.competitions
    .map(
      (c) =>
        `  (${s(uuid("competition", c.id))}, ${s(schoolId)}, ${s(uuid("profile", c.created_by))}, ${s(c.title_ar)}, ${s(c.title_en)}, ${s(c.description_ar)}, ${s(c.description_en)}, ${s(c.language)}, ${s(c.starter_code)}, ${json(c.checks)}, ${s(c.starts_at)}, ${s(c.ends_at)}, ${n(c.base_points)}, ${s(c.status)})`,
    )
    .join(",\n"),
);
w("on conflict (id) do update set ends_at = excluded.ends_at, status = excluded.status;");
w();

w("-- ── Competition entries ────────────────────────────────────────────────────");
w(
  "insert into competition_entries (id, competition_id, student_id, code, points, passed, submitted_at, joined_at) values",
);
w(
  demo.competitionEntries
    .map(
      (e) =>
        `  (${s(uuid("entry", e.id))}, ${s(uuid("competition", e.competition_id))}, ${s(uuid("profile", e.student_id))}, ${s(e.code)}, ${n(e.points)}, ${b(e.passed)}, ${s(e.submitted_at)}, ${s(e.joined_at)})`,
    )
    .join(",\n"),
);
w("on conflict (competition_id, student_id) do nothing;");
w();

w("-- ── Earned badges ──────────────────────────────────────────────────────────");
w("insert into student_badges (student_id, badge_code, earned_at) values");
w(
  demo.studentBadges
    .map((sb) => `  (${s(uuid("profile", sb.student_id))}, ${s(sb.badge_code)}, ${s(sb.earned_at)})`)
    .join(",\n"),
);
w("on conflict do nothing;");
w();

w("-- ── Announcements ──────────────────────────────────────────────────────────");
w("insert into announcements (id, school_id, class_id, author_id, title, body, created_at) values");
w(
  demo.announcements
    .map(
      (a) =>
        `  (${s(uuid("announcement", a.id))}, ${s(schoolId)}, ${a.class_id ? s(uuid("class", a.class_id)) : "null"}, ${s(uuid("profile", a.author_id))}, ${s(a.title)}, ${s(a.body)}, ${s(a.created_at)})`,
    )
    .join(",\n"),
);
w("on conflict (id) do update set title = excluded.title, body = excluded.body;");
w();

w("-- ── AI logs ────────────────────────────────────────────────────────────────");
w("-- Every AI interaction is on the record for the teacher. Seeded so the review");
w("-- surface isn't empty when you show it to a principal.");
w("insert into ai_logs (id, school_id, user_id, class_id, feature, prompt, response, created_at) values");
w(
  demo.aiLogs
    .map(
      (l) =>
        `  (${s(uuid("ailog", l.id))}, ${s(schoolId)}, ${s(uuid("profile", l.user_id))}, ${l.class_id ? s(uuid("class", l.class_id)) : "null"}, ${s(l.feature)}, ${s(l.prompt)}, ${s(l.response)}, ${s(l.created_at)})`,
    )
    .join(",\n"),
);
w("on conflict (id) do nothing;");
w();

// ── Link auth users ─────────────────────────────────────────────────────────

w("-- ============================================================================");
w("-- Link the demo logins to their profiles.");
w("--");
w("-- Create the three users in Authentication → Users first. This block then");
w("-- matches them by email and fills in profiles.auth_user_id, which is what every");
w("-- RLS policy resolves through. Re-running it is harmless.");
w("--");
w("-- The student profile's own `email` column stays NULL (the student_privacy");
w("-- CHECK forbids it) — the address lives in auth.users, not in the student's");
w("-- school record. That distinction is the point.");
w("-- ============================================================================");
w();
w("update profiles p set auth_user_id = u.id");
w("from auth.users u");
w("where u.email = 'admin@demo.com' and p.id = " + s(uuid("profile", "usr-admin")) + ";");
w();
w("update profiles p set auth_user_id = u.id");
w("from auth.users u");
w("where u.email = 'teacher@demo.com' and p.id = " + s(uuid("profile", "usr-teacher")) + ";");
w();
w("update profiles p set auth_user_id = u.id");
w("from auth.users u");
w("where u.email = 'student@demo.com' and p.id = " + s(uuid("profile", "usr-student")) + ";");
w();
w("commit;");
w();
w("-- Sanity check — expected: 1 school, 10 lessons, 10 exercises, 30 questions,");
w("-- 27 profiles, 3 classes, 3 competitions.");
w("-- select");
w("--   (select count(*) from schools)        as schools,");
w("--   (select count(*) from lessons)        as lessons,");
w("--   (select count(*) from exercises)      as exercises,");
w("--   (select count(*) from quiz_questions) as questions,");
w("--   (select count(*) from profiles)       as profiles,");
w("--   (select count(*) from classes)        as classes,");
w("--   (select count(*) from competitions)   as competitions;");

mkdirSync(join(root, "supabase"), { recursive: true });
writeFileSync(join(root, "supabase", "seed.sql"), out.join("\n"), "utf8");

console.log(
  `Wrote supabase/seed.sql — ${LESSONS.length} lessons, ${steps.length} steps, ${exercises.length} exercises, ` +
    `${QUIZZES.length} quizzes, ${questions.length} questions, ${demo.profiles.length} profiles, ` +
    `${demo.submissions.length} submissions.`,
);
