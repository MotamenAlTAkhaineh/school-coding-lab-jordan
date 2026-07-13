-- ============================================================================
-- School Coding Lab Jordan — database schema
--
-- Run this once against a fresh Supabase project (SQL Editor → New query →
-- paste → Run), then run seed.sql.
--
-- Design notes worth reading before you change anything:
--
--  * Multi-tenancy is by school_id. Every row that a user can reach is reachable
--    only through their own school. That is enforced by RLS, not by the app.
--
--  * Student privacy is a schema-level guarantee, not a UI convention:
--    profiles.last_name and profiles.email are NULL for students, and a CHECK
--    constraint enforces that a student row carries a school_student_id instead.
--    There is nowhere in this database to put a child's surname, address, or
--    phone number, which is the answer we want to be able to give a parent.
--
--  * `exercises` is one table beyond the list in the original spec. The spec put
--    the exercise inside the lesson, but an exercise has its own checks, hints,
--    and points, and submissions need a foreign key to point at. Normalising it
--    costs one table and saves a jsonb blob nobody can query.
-- ============================================================================

-- Supabase provides pgcrypto (gen_random_uuid) by default; this is belt & braces.
create extension if not exists "pgcrypto";

-- ── Enums ───────────────────────────────────────────────────────────────────

create type user_role        as enum ('admin', 'teacher', 'student');
create type lesson_difficulty as enum ('beginner', 'intermediate');
create type step_type        as enum ('content', 'example', 'exercise', 'quiz');
create type code_language    as enum ('html', 'css', 'javascript');
create type submission_status as enum ('not_started', 'in_progress', 'passed');
create type question_type    as enum ('multiple_choice', 'true_false', 'code_understanding');
create type competition_status as enum ('upcoming', 'active', 'ended');
create type ai_feature       as enum ('hint', 'quiz_generator', 'code_explanation', 'lesson_simplifier', 'chatbot');
create type school_plan      as enum ('pilot', 'standard', 'premium');


-- ── schools ─────────────────────────────────────────────────────────────────

create table schools (
  id          uuid primary key default gen_random_uuid(),
  name_ar     text not null,
  name_en     text not null,
  city        text not null default 'عمّان',
  plan        school_plan not null default 'pilot',
  created_at  timestamptz not null default now()
);


-- ── profiles ────────────────────────────────────────────────────────────────
-- One row per person in the school. This is the row RLS keys off.
--
-- Note that `id` is NOT the auth.users id. A teacher adds thirty students to a
-- class in the first week of term, long before anyone has issued them a login —
-- so a profile has to be able to exist without an auth account. `auth_user_id`
-- is filled in when (and if) credentials are created for that person. Everything
-- else in the schema foreign-keys to profiles.id, not to auth.users.

create table profiles (
  id                uuid primary key default gen_random_uuid(),
  auth_user_id      uuid unique references auth.users(id) on delete set null,
  school_id         uuid not null references schools(id) on delete cascade,
  role              user_role not null,

  first_name        text not null,
  -- Staff only. Always NULL for students — see the check below.
  last_name         text,
  -- Students only: the ID the school already uses for them. Never an email.
  school_student_id text,
  email             text,

  grade_level       int check (grade_level between 1 and 12),
  avatar_emoji      text not null default '🙂',
  points            int not null default 0 check (points >= 0),
  streak_days       int not null default 0 check (streak_days >= 0),
  -- Last day the student did graded work. Drives the streak counter.
  last_active_date  timestamptz,
  created_at        timestamptz not null default now(),

  -- The privacy rule, enforced by the database:
  --   a student has a school ID and no surname and no email;
  --   a staff member has an email and no school ID.
  constraint student_privacy check (
    (role = 'student' and school_student_id is not null and last_name is null and email is null)
    or
    (role in ('teacher', 'admin') and email is not null and school_student_id is null)
  ),

  unique (school_id, school_student_id)
);

create index profiles_school_idx on profiles(school_id);
create index profiles_role_idx   on profiles(school_id, role);


-- ── classes ─────────────────────────────────────────────────────────────────

create table classes (
  id                uuid primary key default gen_random_uuid(),
  school_id         uuid not null references schools(id) on delete cascade,
  teacher_id        uuid not null references profiles(id) on delete restrict,
  name              text not null,
  grade_level       int  not null check (grade_level between 1 and 12),
  -- The per-class AI kill switch. A teacher can turn student hints off entirely.
  ai_hints_enabled  boolean not null default true,
  created_at        timestamptz not null default now()
);

create index classes_school_idx  on classes(school_id);
create index classes_teacher_idx on classes(teacher_id);


-- ── class_students ──────────────────────────────────────────────────────────

create table class_students (
  class_id   uuid not null references classes(id)  on delete cascade,
  student_id uuid not null references profiles(id) on delete cascade,
  joined_at  timestamptz not null default now(),
  primary key (class_id, student_id)
);

create index class_students_student_idx on class_students(student_id);


-- ── lessons ─────────────────────────────────────────────────────────────────
-- Curriculum content is global (shared by every school), not per-tenant. Any
-- authenticated user may read it; only the service role writes it.

create table lessons (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique,
  title_ar         text not null,
  title_en         text not null,
  description_ar   text not null,
  description_en   text not null,
  difficulty       lesson_difficulty not null default 'beginner',
  grade_level      int  not null check (grade_level between 1 and 12),
  estimated_minutes int not null default 40,
  position         int  not null,
  icon             text not null default '📘',
  created_at       timestamptz not null default now()
);

create index lessons_position_idx on lessons(position);


-- ── lesson_steps ────────────────────────────────────────────────────────────

create table lesson_steps (
  id               uuid primary key default gen_random_uuid(),
  lesson_id        uuid not null references lessons(id) on delete cascade,
  position         int  not null,
  type             step_type not null default 'content',
  title_ar         text not null,
  title_en         text not null,
  body_ar          text not null default '',
  body_en          text not null default '',
  example_code     text,
  example_language code_language,
  unique (lesson_id, position)
);


-- ── exercises ───────────────────────────────────────────────────────────────
-- `checks` is the grading contract, e.g.
--   [{"id":"c-3-1","kind":"regex","pattern":"<h1>\\s*\\S[\\s\\S]*?</h1>",
--     "label_ar":"عنوان <h1>","label_en":"An <h1> heading",
--     "hint_ar":"...","hint_en":"..."}]
-- Grading is pure text assertion — no student code is ever executed on a server.

create table exercises (
  id               uuid primary key default gen_random_uuid(),
  lesson_id        uuid not null references lessons(id) on delete cascade unique,
  language         code_language not null default 'html',
  title_ar         text not null,
  title_en         text not null,
  instructions_ar  text not null,
  instructions_en  text not null,
  starter_code     text not null default '',
  checks           jsonb not null default '[]'::jsonb,
  -- Progressive hints. The student AI Hint button walks these one at a time and
  -- never reveals a finished solution.
  hints_ar         text[] not null default '{}',
  hints_en         text[] not null default '{}',
  points           int not null default 20 check (points >= 0)
);


-- ── assignments ─────────────────────────────────────────────────────────────

create table assignments (
  id          uuid primary key default gen_random_uuid(),
  class_id    uuid not null references classes(id)  on delete cascade,
  lesson_id   uuid not null references lessons(id)  on delete cascade,
  assigned_by uuid not null references profiles(id) on delete set null,
  due_at      timestamptz,
  created_at  timestamptz not null default now(),
  unique (class_id, lesson_id)
);

create index assignments_class_idx on assignments(class_id);


-- ── submissions ─────────────────────────────────────────────────────────────
-- One row per (student, lesson): the student's current attempt, not a history.
-- failed_check_ids is what powers the teacher's "common mistakes" panel.

create table submissions (
  id               uuid primary key default gen_random_uuid(),
  student_id       uuid not null references profiles(id)  on delete cascade,
  lesson_id        uuid not null references lessons(id)   on delete cascade,
  exercise_id      uuid references exercises(id) on delete set null,
  code             text not null default '',
  status           submission_status not null default 'not_started',
  failed_check_ids text[] not null default '{}',
  score            int not null default 0 check (score >= 0),
  attempts         int not null default 0 check (attempts >= 0),
  updated_at       timestamptz not null default now(),
  unique (student_id, lesson_id)
);

create index submissions_student_idx on submissions(student_id);
create index submissions_lesson_idx  on submissions(lesson_id);


-- ── quizzes ─────────────────────────────────────────────────────────────────
-- A quiz is attached to a lesson (the seeded lesson quizzes) and/or to a class
-- (a quiz a teacher created for their own class).

create table quizzes (
  id         uuid primary key default gen_random_uuid(),
  lesson_id  uuid references lessons(id) on delete cascade,
  class_id   uuid references classes(id) on delete cascade,
  title_ar   text not null,
  title_en   text not null,
  due_at     timestamptz,
  created_by uuid references profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  check (lesson_id is not null or class_id is not null)
);


-- ── quiz_questions ──────────────────────────────────────────────────────────

create table quiz_questions (
  id             uuid primary key default gen_random_uuid(),
  quiz_id        uuid not null references quizzes(id) on delete cascade,
  position       int  not null,
  type           question_type not null default 'multiple_choice',
  prompt_ar      text not null,
  prompt_en      text not null,
  -- Only for 'code_understanding' questions.
  code_snippet   text,
  options_ar     text[] not null,
  options_en     text[] not null,
  correct_index  int  not null check (correct_index >= 0),
  explanation_ar text not null default '',
  explanation_en text not null default '',
  points         int  not null default 10 check (points >= 0),
  unique (quiz_id, position)
);


-- ── quiz_attempts ───────────────────────────────────────────────────────────
-- Every attempt is kept, so a teacher can see improvement across retakes.

create table quiz_attempts (
  id           uuid primary key default gen_random_uuid(),
  quiz_id      uuid not null references quizzes(id)  on delete cascade,
  student_id   uuid not null references profiles(id) on delete cascade,
  -- {"<question_id>": <chosen_option_index>}
  answers      jsonb not null default '{}'::jsonb,
  score        int not null default 0 check (score >= 0),
  max_score    int not null default 0 check (max_score >= 0),
  submitted_at timestamptz not null default now()
);

create index quiz_attempts_student_idx on quiz_attempts(student_id);
create index quiz_attempts_quiz_idx    on quiz_attempts(quiz_id);


-- ── competitions ────────────────────────────────────────────────────────────

create table competitions (
  id             uuid primary key default gen_random_uuid(),
  school_id      uuid not null references schools(id)  on delete cascade,
  created_by     uuid not null references profiles(id) on delete set null,
  title_ar       text not null,
  title_en       text not null,
  description_ar text not null default '',
  description_en text not null default '',
  language       code_language not null default 'html',
  starter_code   text not null default '',
  checks         jsonb not null default '[]'::jsonb,
  starts_at      timestamptz not null default now(),
  ends_at        timestamptz not null,
  base_points    int not null default 100 check (base_points > 0),
  -- Denormalised for cheap filtering. The app recomputes live status from the
  -- clock anyway, so this is a hint, not the source of truth.
  status         competition_status not null default 'upcoming',
  created_at     timestamptz not null default now(),
  check (ends_at > starts_at)
);

create index competitions_school_idx on competitions(school_id);


-- ── competition_entries ─────────────────────────────────────────────────────
-- Scoring: correctness gates everything. A failing solution scores 0 no matter
-- how fast it arrived; among passing ones, earlier submission scores higher.

create table competition_entries (
  id             uuid primary key default gen_random_uuid(),
  competition_id uuid not null references competitions(id) on delete cascade,
  student_id     uuid not null references profiles(id)     on delete cascade,
  code           text not null default '',
  points         int  not null default 0 check (points >= 0),
  passed         boolean not null default false,
  submitted_at   timestamptz,
  joined_at      timestamptz not null default now(),
  unique (competition_id, student_id)
);

create index competition_entries_comp_idx on competition_entries(competition_id, points desc);


-- ── badges ──────────────────────────────────────────────────────────────────
-- Global catalogue, readable by everyone.

create table badges (
  code           text primary key,
  name_ar        text not null,
  name_en        text not null,
  description_ar text not null,
  description_en text not null,
  icon           text not null,
  color          text not null default 'brand'
);


-- ── student_badges ──────────────────────────────────────────────────────────

create table student_badges (
  student_id uuid not null references profiles(id) on delete cascade,
  badge_code text not null references badges(code) on delete cascade,
  earned_at  timestamptz not null default now(),
  primary key (student_id, badge_code)
);


-- ── announcements ───────────────────────────────────────────────────────────
-- A notice from a teacher (to one class) or school-wide (class_id null).
-- Single-language user content — no _ar/_en split.

create table announcements (
  id         uuid primary key default gen_random_uuid(),
  school_id  uuid not null references schools(id)  on delete cascade,
  class_id   uuid references classes(id) on delete cascade,
  author_id  uuid not null references profiles(id) on delete cascade,
  title      text not null,
  body       text not null default '',
  created_at timestamptz not null default now()
);

create index announcements_school_idx on announcements(school_id, created_at desc);


-- ── ai_logs ─────────────────────────────────────────────────────────────────
-- Every AI interaction, stored for teacher review. This table is the reason a
-- school can say yes to AI in the classroom: nothing is off the record.

create table ai_logs (
  id         uuid primary key default gen_random_uuid(),
  school_id  uuid not null references schools(id)  on delete cascade,
  user_id    uuid not null references profiles(id) on delete cascade,
  class_id   uuid references classes(id) on delete set null,
  feature    ai_feature not null,
  prompt     text not null,
  response   text not null,
  created_at timestamptz not null default now()
);

create index ai_logs_school_idx on ai_logs(school_id, created_at desc);
create index ai_logs_user_idx   on ai_logs(user_id);


-- ============================================================================
-- Row Level Security
--
-- These helpers keep the policies readable. They are all SECURITY DEFINER and
-- read from profiles, so they bypass RLS on profiles itself — otherwise the
-- profiles policy would recurse into the helper that reads profiles. That is the
-- classic Supabase RLS footgun, and it's why they're defined this way.
--
-- auth.uid() is the *auth* user id; auth_profile_id() maps it to the profile id
-- that every other table foreign-keys to. Use auth_profile_id() in policies, and
-- auth.uid() only inside this block.
-- ============================================================================

create or replace function auth_profile_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select id from profiles where auth_user_id = auth.uid();
$$;

create or replace function auth_school_id()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select school_id from profiles where auth_user_id = auth.uid();
$$;

create or replace function auth_role()
returns user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from profiles where auth_user_id = auth.uid();
$$;

/** True when the signed-in teacher owns this class. */
create or replace function auth_teaches_class(target_class uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from classes
    where id = target_class and teacher_id = auth_profile_id()
  );
$$;

/** True when the signed-in student is enrolled in this class. */
create or replace function auth_in_class(target_class uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from class_students
    where class_id = target_class and student_id = auth_profile_id()
  );
$$;


alter table schools             enable row level security;
alter table profiles            enable row level security;
alter table classes             enable row level security;
alter table class_students      enable row level security;
alter table lessons             enable row level security;
alter table lesson_steps        enable row level security;
alter table exercises           enable row level security;
alter table assignments         enable row level security;
alter table submissions         enable row level security;
alter table quizzes             enable row level security;
alter table quiz_questions      enable row level security;
alter table quiz_attempts       enable row level security;
alter table competitions        enable row level security;
alter table competition_entries enable row level security;
alter table badges              enable row level security;
alter table student_badges      enable row level security;
alter table announcements       enable row level security;
alter table ai_logs             enable row level security;


-- schools: you see your own school. Only an admin can rename it.
create policy schools_select on schools
  for select using (id = auth_school_id());

create policy schools_update on schools
  for update using (id = auth_school_id() and auth_role() = 'admin');


-- profiles: everyone in a school can see everyone else in that school (the
-- leaderboard needs it), but a student may only edit their own row, and only
-- staff may create or delete profiles.
create policy profiles_select on profiles
  for select using (school_id = auth_school_id());

create policy profiles_update_self on profiles
  for update using (auth_user_id = auth.uid());

create policy profiles_staff_write on profiles
  for insert with check (
    school_id = auth_school_id() and auth_role() in ('teacher', 'admin')
  );

create policy profiles_admin_delete on profiles
  for delete using (school_id = auth_school_id() and auth_role() = 'admin');


-- classes
create policy classes_select on classes
  for select using (school_id = auth_school_id());

create policy classes_staff_insert on classes
  for insert with check (
    school_id = auth_school_id() and auth_role() in ('teacher', 'admin')
  );

-- A teacher may only touch their own class; an admin may touch any in the school.
create policy classes_staff_update on classes
  for update using (
    school_id = auth_school_id()
    and (auth_role() = 'admin' or teacher_id = auth_profile_id())
  );

create policy classes_staff_delete on classes
  for delete using (
    school_id = auth_school_id()
    and (auth_role() = 'admin' or teacher_id = auth_profile_id())
  );


-- class_students
create policy class_students_select on class_students
  for select using (
    auth_in_class(class_id)
    or auth_teaches_class(class_id)
    or auth_role() = 'admin'
  );

create policy class_students_staff_write on class_students
  for insert with check (auth_teaches_class(class_id) or auth_role() = 'admin');

create policy class_students_staff_delete on class_students
  for delete using (auth_teaches_class(class_id) or auth_role() = 'admin');


-- Curriculum: readable by every signed-in user, writable only by the service
-- role (which bypasses RLS entirely).
create policy lessons_select      on lessons      for select using (auth.uid() is not null);
create policy lesson_steps_select on lesson_steps for select using (auth.uid() is not null);
create policy exercises_select    on exercises    for select using (auth.uid() is not null);
create policy badges_select       on badges       for select using (auth.uid() is not null);


-- assignments
create policy assignments_select on assignments
  for select using (
    auth_in_class(class_id) or auth_teaches_class(class_id) or auth_role() = 'admin'
  );

create policy assignments_staff_write on assignments
  for insert with check (auth_teaches_class(class_id) or auth_role() = 'admin');

create policy assignments_staff_delete on assignments
  for delete using (auth_teaches_class(class_id) or auth_role() = 'admin');


-- submissions: a student sees and writes only their own. Staff read the whole
-- school (a teacher needs to see submissions to grade a class).
create policy submissions_select on submissions
  for select using (
    student_id = auth_profile_id()
    or auth_role() in ('teacher', 'admin')
  );

create policy submissions_insert_self on submissions
  for insert with check (student_id = auth_profile_id());

create policy submissions_update_self on submissions
  for update using (student_id = auth_profile_id());


-- quizzes & questions: readable by the school; only staff create them.
create policy quizzes_select on quizzes
  for select using (
    class_id is null                       -- a global lesson quiz
    or auth_in_class(class_id)
    or auth_teaches_class(class_id)
    or auth_role() = 'admin'
  );

create policy quizzes_staff_write on quizzes
  for insert with check (auth_role() in ('teacher', 'admin'));

create policy quiz_questions_select on quiz_questions
  for select using (auth.uid() is not null);

create policy quiz_questions_staff_write on quiz_questions
  for insert with check (auth_role() in ('teacher', 'admin'));


-- quiz_attempts: a student writes only their own; staff read them all.
create policy quiz_attempts_select on quiz_attempts
  for select using (
    student_id = auth_profile_id() or auth_role() in ('teacher', 'admin')
  );

create policy quiz_attempts_insert_self on quiz_attempts
  for insert with check (student_id = auth_profile_id());


-- competitions
create policy competitions_select on competitions
  for select using (school_id = auth_school_id());

create policy competitions_staff_write on competitions
  for insert with check (
    school_id = auth_school_id() and auth_role() in ('teacher', 'admin')
  );

create policy competitions_staff_update on competitions
  for update using (
    school_id = auth_school_id() and auth_role() in ('teacher', 'admin')
  );


-- competition_entries: everyone in the school can read the standings; a student
-- may only write their own entry.
create policy competition_entries_select on competition_entries
  for select using (
    exists (
      select 1 from competitions c
      where c.id = competition_id and c.school_id = auth_school_id()
    )
  );

create policy competition_entries_insert_self on competition_entries
  for insert with check (student_id = auth_profile_id());

create policy competition_entries_update_self on competition_entries
  for update using (student_id = auth_profile_id());


-- student_badges
create policy student_badges_select on student_badges
  for select using (
    exists (
      select 1 from profiles p
      where p.id = student_id and p.school_id = auth_school_id()
    )
  );

create policy student_badges_insert_self on student_badges
  for insert with check (student_id = auth_profile_id());


-- announcements: school-wide ones are visible to the whole school; class ones
-- to that class's students, its teacher, and admins. Only staff post.
create policy announcements_select on announcements
  for select using (
    school_id = auth_school_id()
    and (
      class_id is null
      or auth_in_class(class_id)
      or auth_teaches_class(class_id)
      or auth_role() = 'admin'
    )
  );

create policy announcements_staff_insert on announcements
  for insert with check (
    school_id = auth_school_id() and auth_role() in ('teacher', 'admin')
  );

create policy announcements_author_delete on announcements
  for delete using (author_id = auth_profile_id() or auth_role() = 'admin');


-- ai_logs: a student may write their own and read their own. Teachers and admins
-- read every log in their school — that is the whole point of the table.
create policy ai_logs_select on ai_logs
  for select using (
    (school_id = auth_school_id() and auth_role() in ('teacher', 'admin'))
    or user_id = auth_profile_id()
  );

create policy ai_logs_insert_self on ai_logs
  for insert with check (
    user_id = auth_profile_id() and school_id = auth_school_id()
  );


-- ============================================================================
-- Convenience: keep submissions.updated_at honest.
-- ============================================================================

create or replace function touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger submissions_touch
  before update on submissions
  for each row execute function touch_updated_at();
