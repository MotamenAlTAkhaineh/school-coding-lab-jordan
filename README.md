# School Coding Lab Jordan · مختبر البرمجة المدرسي

A bilingual (Arabic-first, English switch) platform for teaching programming and safe AI to **grades 5–10** in Jordanian private schools.

Teachers get a ready curriculum, auto-graded exercises, and a common-mistakes panel. Students get an in-browser code editor with a live preview, quizzes, competitions, points and badges. School management gets the numbers.

---

## Quick start (60 seconds, no accounts, no database)

```bash
npm install
npm run dev
```

Open **http://localhost:3000**.

That's it. The app ships in **Demo Mode**: a complete, clickable product backed by in-memory seed data — one school, 24 students, 3 classes, 10 lessons, live competitions, real progress numbers. No Supabase project, no `.env` file, no signup.

This is deliberate. You should be able to open a laptop in a principal's office with no wifi and still give the full demo.

### Demo accounts

On `/login`, click any of the three cards to sign in instantly (no password):

| Account | Role | What to show |
|---|---|---|
| `admin@demo.com` | School Admin | Totals, class performance table, top students |
| `teacher@demo.com` | Teacher | Class roster, progress, **common mistakes**, AI quiz generator |
| `student@demo.com` | Student | Assigned lessons, points, badges, exercise, quiz, competition |

The landing page's **"جرّب تجربة الطالب"** button drops you straight into the student account.

### The 3-minute demo path

1. **Landing page** — Arabic hero, benefits, pricing, contact form. Hit the language toggle to show the whole page flip to English/LTR.
2. **Student** → open *HTML: بناء أول صفحة* → **ابدأ التمرين**. Type into the editor, press **شغّل الكود** to see the live preview, press **تحقق من الحل**. Show the **تلميح ذكي** button giving a hint, not the answer.
3. **Teacher** → point at **الأخطاء الشائعة** ("eleven of your students forgot the closing tag"). This is the slide that sells the product.
4. **Teacher** → **توليد اختبار بالذكاء الاصطناعي**, then flip the **التلميحات الذكية** switch off and show the student's hint button going dead.
5. **Admin** → the one-page view a principal actually wants.

---

## Tech stack

| | |
|---|---|
| Framework | Next.js 15 (App Router, Server Actions) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3 |
| Editor | CodeMirror 6 (`@uiw/react-codemirror`) |
| Auth | Supabase Auth (with a cookie-based demo fallback) |
| Database | Supabase Postgres + Row Level Security |
| Icons | lucide-react |

---

## Environment variables

Copy `.env.example` to `.env.local`. **Every variable is optional** — with none of them set, the app runs in Demo Mode.

```bash
# Supabase — needed only for real, persisted data
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=      # server-side only, never expose to the browser

# "true"  -> always use local seed data (best for sales demos)
# "false" -> use Supabase when configured
# unset   -> auto: Supabase if configured, otherwise demo data
NEXT_PUBLIC_DEMO_MODE=true

# Chatbot: set a key and المساعد التعليمي answers with gpt-4o-mini instead of
# the rule-based engine. Optional — the app is fully functional without it.
OPENAI_API_KEY=
OPENAI_CHAT_MODEL=          # optional, defaults to gpt-4o-mini
```

The switch lives in one file: `src/lib/supabase/config.ts`.

---

## Supabase setup

Only needed when you want data to persist across restarts.

**1. Create a project** at [supabase.com](https://supabase.com) and copy the URL + anon key from *Project Settings → API* into `.env.local`.

**2. Create the schema.** In the SQL Editor, paste and run [`supabase/schema.sql`](supabase/schema.sql). This creates 17 tables, the enums, the indexes, and **all Row Level Security policies**.

**3. Create the three demo users.** *Authentication → Users → Add user*, with **Auto Confirm** on:
`admin@demo.com`, `teacher@demo.com`, `student@demo.com`. Any password.

**4. Seed the data.** Paste and run [`supabase/seed.sql`](supabase/seed.sql). It inserts the curriculum, the demo school, and the class history — then links the three auth users to their profiles by email. It is idempotent: re-running it won't wipe student progress.

**5. Set `NEXT_PUBLIC_DEMO_MODE=false`** and restart.

### About the seed file

`supabase/seed.sql` is **generated**, not hand-written:

```bash
npm run seed:sql   # regenerates supabase/seed.sql from src/lib/seed/*.ts
```

The curriculum has exactly one source of truth (`src/lib/seed/lessons.ts`). Fix a typo in an Arabic lesson, run that command, and the SQL follows. Editing `seed.sql` by hand will get overwritten — don't.

---

## Architecture

```
src/
├── app/
│   ├── page.tsx                       Landing (sales page)
│   ├── login/                         Login + one-click demo accounts
│   ├── (app)/                         Everything behind auth — shares the sidebar shell
│   │   ├── admin/                     School admin dashboard
│   │   ├── teacher/                   Teacher dashboard
│   │   ├── student/                   Student dashboard
│   │   ├── lessons/                   Library → [slug] → [slug]/exercise
│   │   ├── quiz/[id]/                 Quiz runner
│   │   ├── competitions/              List → [id] (submit + standings)
│   │   ├── leaderboard/
│   │   └── reports/
│   └── api/contact/                   Demo-request form
├── components/                        Presentational; one folder per surface
│   └── code/                          CodeEditor · Preview · ExerciseWorkspace
├── lib/
│   ├── i18n/                          Dictionaries + server/client translators
│   ├── auth/                          Session + sign-in/out server actions
│   ├── data/
│   │   ├── queries.ts                 Read model  — every page reads through here
│   │   ├── actions.ts                 Write model — server actions only
│   │   ├── analytics.ts               Progress, leaderboards, common mistakes
│   │   └── store.ts                   In-memory demo store
│   ├── exercise/                      checker.ts (grading) · preview.ts (sandbox)
│   ├── ai/provider.ts                 All four AI features
│   ├── seed/                          Lessons, badges, demo school  ← source of truth
│   └── supabase/                      Browser + server clients, the demo/live switch
└── types/                             Mirrors the SQL schema 1:1
```

The rule that keeps this clean: **pages read through `queries.ts` and write through `actions.ts`, nothing else.** Swapping the demo store for Supabase is a change in those two files and nowhere else.

---

## How the interactive exercise works

**No student code is ever executed on a server.**

- The preview is an `<iframe sandbox="allow-scripts">` — note the *absence* of `allow-same-origin`. The frame gets an opaque origin, so student code cannot reach our cookies, our storage, or the parent DOM. It can only draw inside its own box.
- Student JavaScript is wrapped in a loop guard that throws after 2 seconds, because the first thing a class of twelve-year-olds does with `while` is hang the tab. They get a friendly Arabic message instead of a frozen laptop.
- Grading (`src/lib/exercise/checker.ts`) is a set of text assertions against the source: *does it contain an `<h1>`? does it set a `color`? does it declare a `function`?* Each check carries its own Arabic hint, so failure feedback is specific ("انتبه للوسم المطلوب") rather than a red X.
- Checks run in the browser for instant feedback **and again on the server** when the student presses *تحقق من الحل*. Only the server's verdict awards points — a student can't grade themselves from devtools.

The honest trade-off: a student could pass by typing the required tag without understanding it. That's what the quiz is for, which is why every lesson ships with both.

---

## The chatbot (المساعد التعليمي)

Every signed-in user gets a floating chat assistant, scoped to their role:

- **Student** — coding concepts and platform help, in encouraging kid-level Arabic. It refuses to solve exercises ("that's what hints are for"), refuses off-topic requests (sports, games, TikTok...), and shows the student a permanent notice that the conversation is logged for their teacher.
- **Teacher** — platform workflows, teaching ideas, question drafting.
- **Admin** — reading reports, rollout planning, privacy policy.

Two engines behind one interface:

1. **Rule-based** (default, no key needed) — an authored knowledge base. 100% predictable, works offline, which is what you want in a principal's office.
2. **OpenAI** (`OPENAI_API_KEY` set) — gpt-4o-mini behind a hard-scoped system prompt. Any failure (quota, timeout, network) silently falls back to the rule-based engine; a student never sees an error.

The guarantees hold regardless of engine, because they live in the server action, not the model: the **off-topic blocklist runs before any model call**, every exchange writes an **ai_logs row**, and the **per-class kill switch** silences the chatbot for students along with hints.

## The other AI features, and why they're placeholders

The hint, quiz-generator, code-explainer, and lesson-simplifier features work end to end, but none of them call a model. They're deterministic and rule-based, and that is a product decision, not an unfinished corner:

1. **Teacher quiz generator** — drafts questions from the lesson for the teacher to review.
2. **Student hint** — walks the lesson author's *progressive* hints, one at a time. This is genuinely better than a live model here: a real model will hand over the whole answer if a student asks nicely.
3. **Code explanation** — explains the constructs it recognises in a snippet.
4. **Lesson simplifier** — rewrites a lesson at an easier level for a struggling student.

A school will not sign a pilot if you can't tell them exactly what the AI will say to a thirteen-year-old. Canned, teacher-reviewed responses are something you can put in a contract.

Meanwhile the *governance* around AI is real, not mocked:

- **Every** AI call writes an `ai_logs` row, with the student's id attached. Teachers see the log on their dashboard.
- Teachers can **disable AI hints per class** (`classes.ai_hints_enabled`). Flip it off and the student's hint button refuses, server-side.
- Students are never asked for personal data.

To go live with a real model: implement the provider in `src/lib/ai/provider.ts`. Keep `getHint()` rule-based — the pedagogy depends on it.

---

## Privacy by design

Student privacy is enforced **in the database**, not by UI convention. From `schema.sql`:

```sql
constraint student_privacy check (
  (role = 'student' and school_student_id is not null
                    and last_name is null and email is null)
  or
  (role in ('teacher','admin') and email is not null and school_student_id is null)
)
```

There is nowhere in this database to put a child's surname, address, or phone number. The "add student" form has a first name field and a school ID field, and that's all it has. When a parent asks what you store about their child, the answer is a first name and the ID the school already gave them.

`profiles.id` is deliberately **not** the `auth.users` id: a teacher adds thirty students in the first week of term, long before anyone issues them logins. A profile exists first; `auth_user_id` is filled in later if and when credentials are created.

---

## Deploy

**Vercel** (recommended — zero config):

```bash
npm i -g vercel
vercel
```

Add the environment variables in *Project → Settings → Environment Variables*. For a pure sales-demo deployment, set only `NEXT_PUBLIC_DEMO_MODE=true` and skip Supabase entirely.

Any Node host works too:

```bash
npm run build
npm start        # serves on $PORT, default 3000
```

⚠️ **One caveat for demo deployments:** the demo store lives in server memory, so on a serverless platform it resets between cold starts and isn't shared across instances. That's fine for a demo (and arguably good — every visitor gets a clean school), but it means Demo Mode is not a substitute for the database in a real pilot. Point a pilot school at Supabase.

---

## Scripts

| Command | |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run seed:sql` | Regenerate `supabase/seed.sql` from the TypeScript seed |

---

## The curriculum

Ten lessons, each with content steps, a worked example, an auto-graded exercise, and a quiz — the unit a teacher assigns for one period.

| # | Lesson | Grade | Level |
|---|---|---|---|
| 1 | مقدمة في التفكير البرمجي | 5 | مبتدئ |
| 2 | ما هي الخوارزمية؟ | 5 | مبتدئ |
| 3 | HTML: بناء أول صفحة | 6 | مبتدئ |
| 4 | CSS: تنسيق الصفحة | 6 | مبتدئ |
| 5 | JavaScript: المتغيرات | 7 | مبتدئ |
| 6 | JavaScript: الشروط | 7 | مبتدئ |
| 7 | JavaScript: الحلقات | 8 | متوسط |
| 8 | مشروع صغير: لعبة تخمين الرقم | 8 | متوسط |
| 9 | مقدمة آمنة للذكاء الاصطناعي | 9 | مبتدئ |
| 10 | كيف تكتب Prompt جيد؟ | 9 | مبتدئ |

Badges: **HTML Starter · CSS Designer · JS Beginner · Problem Solver · AI Explorer**.

Lesson 9 has no code exercise — it's a discussion lesson, and pretending otherwise would have meant inventing busywork.

---

## What shipped in v0.2

- **Role-scoped chatbot** on every page (see above), with OpenAI upgrade path
- **Real streaks** — computed from graded activity; a missed day resets to 1, never rubbed in (streaks are the most anxiety-prone mechanic for this age group)
- **Announcements** — teacher → class, admin/teacher → whole school; shown on the student dashboard
- **Quiz approval flow** — generate → review → "approve as class quiz" → appears in students' upcoming quizzes with a due date
- **Real CSV exports** — Reports page and the admin monthly report, BOM-prefixed so Arabic opens correctly in Excel
- **Motion layer** — confetti on exercise pass (< 2s), count-up stats, staggered card entrances, streak flame; all honor `prefers-reduced-motion`
- **Leaderboard "personal best" banner** — students below the podium see their own progress before anyone's rank (rank tables demotivate the bottom half)
- **`docs/market-research.md`** — 21 target private schools in Jordan, competitor analysis, outreach angles
- **`docs/feature-roadmap.md`** — benchmark-driven roadmap and the UX principles this build follows

## Known gaps (deliberate)

- **PDF export** — CSV is live; formatted PDF is next.
- **Custom competition checks** — `createCompetition` produces a standard HTML card challenge; per-competition checks are authored in the seed only.
- **Parent digest, project gallery, printable certificates, lesson locking** — next batch; see `docs/feature-roadmap.md`.
- **Password auth in Demo Mode** — demo sign-in doesn't check a password by design. Real password auth arrives with Supabase.
