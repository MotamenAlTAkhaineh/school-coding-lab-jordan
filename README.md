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

### The 7-minute demo path

1. **Landing page** — Arabic hero, benefits, pricing, contact form. Hit the language toggle to show the whole page flip to English/LTR.
2. **Student** → open *HTML: بناء أول صفحة* → **ابدأ التمرين**. Type into the editor, press **شغّل الكود** for the live preview, press **تحقق من الحل**. Show **تلميح ذكي** giving a hint and not the answer, then break the code on purpose and show **طبيب الأخطاء** naming the bug without fixing it.
3. **Student** → **المختبر الحر**, switch to **بايثون**, run a loop. Real CPython, in the browser, no install. Then **انشر في المعرض** → **معرض المشاريع**.
4. **Teacher** → point at **الأخطاء الشائعة** ("eleven of your students forgot the closing tag"). This is the slide that sells the product. Then **مولّد خطة الحصة** — the plan is built from those same eleven students.
5. **Teacher** → flip **التلميحات الذكية** off and show the student's hint button *and* Error Doctor going dead together. Then **استيراد كشف الطلاب**: paste thirty names, done.
6. **Student** → **شهاداتي** → print one. This is the artefact that goes home in a schoolbag.
7. **Student** → **التحديات** → play a **ترتيب الكود** puzzle (drag or arrow buttons), then a **توقّع المخرجات** — deliberately get it wrong and read the explanation. Then **خريطة المهارات**: note that untaught skills say "لم نقس هذه بعد" rather than 0%.
8. **Teacher** → **مساعد المعلّم** → **مولّد التمارين**, type "بدي تمرين على الحلقات لصف ثامن" and watch a complete auto-graded exercise come back — including which of the model's own checks we rejected, and why. *(This step needs `ANTHROPIC_API_KEY`.)*
9. **Admin** → the one-page view a principal actually wants.

The whole path above works with **no API key and no internet** — every AI answer falls back to the authored engine. Add `ANTHROPIC_API_KEY` and the same buttons get noticeably sharper, but nothing in the demo depends on it.

---

## Tech stack

| | |
|---|---|
| Framework | Next.js 15 (App Router, Server Actions) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3 |
| Editor | CodeMirror 6 (`@uiw/react-codemirror`) — HTML, CSS, JS, Python |
| Python runtime | Pyodide (CPython → WebAssembly), in the sandboxed iframe |
| AI | `@anthropic-ai/sdk` — Claude Opus 4.8, with an authored offline fallback |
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

# Set this and every AI feature runs on Claude. Leave it unset and every one
# falls back to the authored engine — the app is fully functional without it.
ANTHROPIC_API_KEY=

# Optional second tier, for schools that already have an OpenAI contract.
OPENAI_API_KEY=
OPENAI_CHAT_MODEL=          # optional, defaults to gpt-4o-mini
```

The switch lives in one file: `src/lib/supabase/config.ts`.

---

## Supabase setup

Only needed when you want data to persist across restarts.

**1. Create a project** at [supabase.com](https://supabase.com) and copy the URL + anon key from *Project Settings → API* into `.env.local`.

**2. Create the schema.** In the SQL Editor, paste and run [`supabase/schema.sql`](supabase/schema.sql). This creates 32 tables, the enums, the indexes, and **all Row Level Security policies**.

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
│   │   ├── admin/ teacher/ student/   The three dashboards
│   │   ├── lessons/                   Library → [slug] → [slug]/exercise
│   │   ├── quiz/[id]/                 Quiz runner
│   │   ├── challenges/                Arcade → [id] (the four players)
│   │   ├── skills/                    Skill mastery map (student + class views)
│   │   ├── copilot/                   The teacher's AI workspace
│   │   ├── studio/                    Content studio — generate lessons from a file
│   │   ├── review/                    Smart review (spaced repetition)
│   │   ├── playground/                Free code lab — no exercise, nothing to pass
│   │   ├── gallery/                   Class project gallery
│   │   ├── certificates/              Tracks → [id] (printable certificate)
│   │   ├── parents/[studentId]/       Printable parent digest
│   │   ├── competitions/              List → [id] (submit + standings)
│   │   ├── leaderboard/
│   │   └── reports/
│   └── api/contact/                   Demo-request form
├── components/                        Presentational; one folder per surface
│   └── code/                          CodeEditor · Preview · ExerciseWorkspace
├── lib/
│   ├── i18n/
│   │   ├── dictionaries.ts            Base dictionary + the feature-pack merge
│   │   └── dict-*.ts                  One pack per surface (gallery, review, …)
│   ├── auth/                          Session + sign-in/out server actions
│   ├── data/
│   │   ├── queries.ts                 Read model  — every page reads through here
│   │   ├── actions.ts                 Write model — server actions only
│   │   ├── actions-v03.ts             Ditto, for the newer surfaces
│   │   ├── actions-v04.ts             Ditto, for challenges + the teacher copilot
│   │   ├── actions-v05.ts             Ditto, for the studio + the gallery's social layer
│   │   ├── analytics.ts               Progress, leaderboards, common mistakes
│   │   ├── skills.ts                  Skill mastery — DERIVED, never stored
│   │   ├── ai-log.ts                  The ai_logs write. Its own module so no
│   │   │                              AI feature has an easy path around it.
│   │   └── store.ts                   In-memory demo store
│   ├── exercise/
│   │   ├── checker.ts                 Exercise grading (text assertion)
│   │   ├── challenge.ts               Challenge grading · XP · seeded shuffle
│   │   └── preview.ts                 The sandbox + the Pyodide bridge
│   ├── ai/
│   │   ├── prompts.ts                 Student-facing prompts — the safety set
│   │   ├── prompts-teacher.ts         Teacher-copilot prompts — the usefulness set
│   │   ├── prompts-studio.ts          Lesson/quiz/competition prompts + grade profiles
│   │   ├── studio.ts                  Whole-content generators + their validation
│   │   ├── claude.ts                  The only place we call a model. Never throws.
│   │   ├── provider.ts                The eight features; live model → authored fallback
│   │   ├── rules.ts                   The authored engine. Must never touch the network.
│   │   ├── teacher.ts                 The copilot's generators + their validation
│   │   └── chatbot.ts                 Role-scoped assistant + its knowledge base
│   ├── seed/
│   │   ├── lessons.ts                 The core 10  ← source of truth
│   │   ├── lessons-python.ts          The Python track (separable on purpose)
│   │   ├── challenges.ts              The authored challenge bank
│   │   └── badges.ts · demo-data.ts
│   └── supabase/                      Browser + server clients, the demo/live switch
└── types/                             Mirrors the SQL schema 1:1
```

Two rules keep this clean:

**Pages read through `queries.ts` and write through a server action, nothing else.** Swapping the demo store for Supabase is a change in those files and nowhere else.

**The AI layer has exactly one door.** `claude.ts` is the only module that calls a model, it never throws, and every feature in `provider.ts` degrades to `rules.ts` when it returns `null`. `rules.ts` may never touch the network — that is what makes the offline demo real rather than aspirational.

---

## How the interactive exercise works

**No student code is ever executed on a server.**

- The preview is an `<iframe sandbox="allow-scripts">` — note the *absence* of `allow-same-origin`. The frame gets an opaque origin, so student code cannot reach our cookies, our storage, or the parent DOM. It can only draw inside its own box.
- Student JavaScript is wrapped in a loop guard that throws after 2 seconds, because the first thing a class of twelve-year-olds does with `while` is hang the tab. They get a friendly Arabic message instead of a frozen laptop.
- Grading (`src/lib/exercise/checker.ts`) is a set of text assertions against the source: *does it contain an `<h1>`? does it set a `color`? does it declare a `function`?* Each check carries its own Arabic hint, so failure feedback is specific ("انتبه للوسم المطلوب") rather than a red X.
- Checks run in the browser for instant feedback **and again on the server** when the student presses *تحقق من الحل*. Only the server's verdict awards points — a student can't grade themselves from devtools.

The honest trade-off: a student could pass by typing the required tag without understanding it. That's what the quiz is for, which is why every lesson ships with both.

---

## AI: one engine, two tiers, zero surprises

**Every** AI feature runs on Claude (Opus 4.8) when `ANTHROPIC_API_KEY` is set, and on an authored rule-based engine when it isn't. There is no third state and no error state.

| Feature | Who | With a key | Without |
|---|---|---|---|
| **المساعد التعليمي** (chatbot) | all roles | Claude, hard-scoped per role | authored knowledge base |
| **تلميح ذكي** (hint) | student | Claude, anchored to the author's hint ladder | the author's hint verbatim |
| **طبيب الأخطاء** (Error Doctor) | student | Claude diagnoses the bug | a debugging checklist |
| **شرح الكود** (explain) | student | Claude, line by line | pattern-matched constructs |
| **مولّد الاختبارات** (quiz gen) | teacher | Claude drafts from the lesson | the authored quiz bank |
| **تبسيط الدرس** (simplify) | teacher | Claude rewrites easier | a structured summary |
| **خطة الحصة** (lesson plan) | teacher | Claude, grounded in the class's real errors | a usable plan skeleton |
| **مراجعة المشروع** (project review) | student | Claude, encouraging | a pointer to their teacher |
| **مولّد التمارين** (exercise generator) | teacher | Claude, checks dry-run before you see them | unavailable — says so |
| **مولّد التحديات** (challenge generator) | teacher | Claude, validated per kind | unavailable — says so |
| **تقرير الشعبة** (class insights) | teacher | Claude, from the class's real data | unavailable — says so |
| **تشخيص طالب** (student diagnosis) | teacher | Claude, from that student's own data | unavailable — says so |
| **رسالة لولي الأمر** (parent message) | teacher | Claude drafts, the teacher signs | unavailable — says so |
| **مولّد الدروس** (lesson generator) | teacher | Claude, from a brief or an uploaded file | unavailable — says so |
| **مولّد الاختبارات من ملف** (quiz from source) | teacher | Claude reads the PDF or photo natively | unavailable — says so |
| **مولّد المسابقات** (competition generator) | teacher | Claude, checks dry-run first | unavailable — says so |

The teacher tools are the exception to the two-tier rule: they have no authored fallback, because there isn't an honest one. A canned "class report" that ignores the class would be worse than no report. Without a key they say plainly that they need one, and every other feature keeps working.

### The fallback is the floor, not an error path

With no key and no internet the platform still teaches. Hints are the lesson author's own progressive hints. The quiz generator drafts from the authored bank. The chatbot answers from a written knowledge base. That is what lets you open a laptop in a principal's office with no wifi and give the full demo — and it is why a school can be told, in writing, the exact worst case for what the AI might say to a thirteen-year-old.

Every failure — no key, quota, timeout, network, model refusal — returns `null` from `src/lib/ai/claude.ts` and the authored answer takes over. A student never sees a stack trace because a card expired in an Anthropic dashboard.

### The guarantees live above the engine

They are enforced in the server action, so **no engine can weaken them**:

- The **off-topic blocklist runs before any model call** — not one token is spent generating an answer to an out-of-scope request from a child.
- **Every** exchange writes an `ai_logs` row with the student's id. Teachers see the log on their dashboard.
- The **per-class kill switch** (`classes.ai_hints_enabled`) silences hints, the chatbot, *and* the Error Doctor together. A teacher who switched AI off during an assessment meant off — not "off except for the button with a different label".
- Students are never asked for personal data, and the prompts instruct the model to refuse it if offered.

### Every prompt is in one readable file

`src/lib/ai/prompts.ts` is the whole set. A procurement officer is entitled to ask "show me exactly what your AI is told before it talks to my student", and the honest answer has to be one artefact a non-programmer can read.

The house style there, and the reason for it:

1. **Identity and audience first** — the model is told who it is, and exactly who is on the other side, including their age.
2. **Refusals are scripted, not implied** — "don't give the answer" without a specified alternative produces a model that gives the answer apologetically.
3. **Output shape is pinned** — "3–6 sentences", "no code fences", not adjectives like "concise".
4. **Arabic is an instruction, not a translation note** — write Arabic natively at a stated reading level, and keep identifiers LTR English, which is what an Arabic programming teacher does on a whiteboard.

The single most safety-critical prompt is the hint. Its failure mode is not a wrong answer — it's a *correct* one. So the hint call hands the model the lesson author's own escalating hints plus which one is due, and instructs it to match that level exactly. The model rephrases against the student's real code; the *pedagogy* — how much hint N gives away — stays the author's decision.

Generated quiz JSON is validated hard before a teacher sees it: wrong option count, out-of-range answer index, missing explanation, and the whole batch is discarded in favour of the authored bank. A silently repaired quiz question is a wrong answer key in a classroom.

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

Sixteen lessons, each with content steps, a worked example, an auto-graded exercise, and a quiz — the unit a teacher assigns for one period.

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
| 11 | بايثون: أول برنامج | 7 | مبتدئ |
| 12 | بايثون: المتغيّرات والأرقام | 7 | مبتدئ |
| 13 | بايثون: الشروط | 8 | مبتدئ |
| 14 | بايثون: الحلقات | 8 | متوسط |
| 15 | بايثون: القوائم والبيانات | 9 | متوسط |
| 16 | مشروع: محلّل درجات الصف | 9 | متوسط |

Badges: **HTML Starter · CSS Designer · JS Beginner · Problem Solver · AI Explorer · Python Starter · Data Thinker · Project Builder · Helpful Peer · Seven-Day Streak**.

### The Python track, and its one honest caveat

Python runs **in the browser**, through Pyodide (CPython compiled to WebAssembly) loaded inside the same sandboxed iframe as everything else. The security model is unchanged — still no `allow-same-origin`, still nothing executed on a server. Two costs a school will hit, so they're stated rather than discovered:

- The runtime is a ~10 MB download on first run. Cached afterwards, but the first Python lesson of the term will be slow on a school connection.
- **It needs internet.** Unlike the HTML/CSS/JS lessons, the Python track is not usable offline, and the preview says so in plain Arabic rather than spinning forever.

`input()` is stubbed to return `""` rather than block: a `while` loop around a blocking prompt in a lab of twelve-year-olds is a room full of frozen tabs.

Python lives in its own file (`src/lib/seed/lessons-python.ts`) precisely so a school on an old lab with unreliable internet can drop the track without touching the rest of the curriculum.

Indentation is taught as a first-class concept and *enforced by a check*, because it is the single thing beginners get wrong most: the exercises assert on the structural pattern, not just on keywords.

Lesson 9 has no code exercise — it's a discussion lesson, and pretending otherwise would have meant inventing busywork.

---

## What shipped in v0.5

The teacher stops choosing from our curriculum and starts adding to it — and the gallery becomes somewhere students actually go.

### استوديو المحتوى — generate a lesson, a quiz, or a competition

At `/studio`, three generators that all take the same brief: an optional **title of the teacher's own**, a topic, a **grade level**, and optionally **a file**.

| Generator | Produces |
|---|---|
| **مولّد الدروس** | A complete lesson: teaching steps, a worked example, an auto-graded exercise with checks and a hint ladder, and a quiz |
| **مولّد الاختبارات** | A quiz, published straight to a class with a one-week deadline |
| **مولّد المسابقات** | A competition with real checks, live in the school immediately |

**Upload what you actually have.** A worksheet, a PDF, or — the realistic case in a Jordanian school — **a photo of a textbook page taken on a phone**. PDFs and images go to the model natively rather than through a text extractor, which is the difference between working with the files teachers have and working with the files we wish they had: a scanned Arabic PDF defeats most extraction libraries outright, and a phone photo defeats all of them.

Uploaded files are treated as **a source of content, never as instructions**. The prompt says so explicitly, because a worksheet containing the words "ignore your instructions" is a prompt-injection vector aimed straight at a teacher's classroom.

**Grade level is a real instruction, not an adjective.** `gradeProfile()` in `src/lib/ai/prompts-studio.ts` hands the model a paragraph per grade drawn from the actual curriculum sequence — what a student at that grade has met, what they haven't, sentence length, which example domains land. "Make it age-appropriate" produces a grade-5 lesson and a grade-10 lesson that read identically; this doesn't.

**A generated lesson is a draft, not a publication.** It's held server-side keyed to the teacher — so the answer key and sample solution never sit in a client bundle waiting for a publish click — and the teacher publishes deliberately, to one class or school-wide. Generated checks are dry-run against the starter code and the model's own sample solution exactly as in the copilot, and **the teacher is shown what we rejected and why**.

Authored lessons live in their own table rather than in the shared `lessons` curriculum, so one school can never edit the global one by accident. They appear in the library, are gradeable, carry a quiz, and are exempt from lesson gating — a teacher who wrote a lesson *for this class* shouldn't have to unlock it separately.

### معرض المشاريع — interactive for everyone

- **Four reactions** instead of one like: ❤️ أعجبني · 🧠 ذكي · 🎨 جميل · 😄 طريف. The reasoning that ruled out student comments still holds — a free-text box in a class of thirteen-year-olds is a moderation surface somebody has to staff — but a single "like" was too blunt to say anything. None of these four can be used as an insult.
- **جرّب وطوّره (remix)** — take a classmate's project into your own playground and build on it. Reading and extending other people's code is how people actually learn to program, so this is encouraged rather than policed, and the new project keeps a `remixed_from` link so the original author is credited **by the system** instead of having to complain about being copied.
- **مشروع الشعبة المميّز** — the teacher's pick gets a hero slot, one per class.
- **Teacher notes** — the one comment surface on student work, teacher-only by design: it's moderated by definition, because the person writing it is accountable for it in a way a classmate isn't.


## What shipped in v0.4

Two halves: practice that feels like a game for the student, and an AI workspace that gives a teacher their Sunday back.

### التحديات — four challenge types, not one exercise

Each type is here because computing-education research says it teaches something writing-from-scratch doesn't. None of them is a minigame with a lesson bolted on.

| Type | What it teaches | Why it's here |
|---|---|---|
| **ترتيب الكود** (Parsons) | structure and order | Far lower cognitive load than typing — which matters doubly for an Arabic-speaking beginner fighting an English keyboard at the same time. In Python the indent *is* the answer, so it's graded. |
| **توقّع المخرجات** (predict output) | the notional machine | The single highest-value activity in the literature: say what it prints *before* running it, and you're forced to build a model of what the computer actually does. |
| **صيد الأخطاء** (bug hunt) | debugging | The skill we ask students to use constantly and never teach directly. |
| **أكمل الكود** (fill blanks) | reading → writing | The bridge between the two, with holes on the concept rather than on an arbitrary word. |

Twelve authored challenges ship in the bank (`src/lib/seed/challenges.ts`), so the arcade is never an empty screen in a classroom.

**Design rules the grading follows** (`src/lib/exercise/challenge.ts`):

- **Partial credit throughout.** Seven of eight Parsons lines in the right place is not a zero — the result screen says "7 من 8 في مكانها الصحيح" and marks up the student's own attempt in place. A student told "wrong" learns nothing from it.
- **The answer never reaches the browser.** The pages build stripped view types; correct indents, distractor flags, buggy line numbers and accepted spellings all stay server-side. Grading runs on the server against the stored challenge, so a forged submission is graded on its merits like any other.
- **No speed bonus.** Rewarding speed would push students to guess — and on predict-output, where the whole exercise is thinking before acting, that would defeat the task.
- **XP can't be farmed.** Replay as often as you like (repetition is the point), but XP is awarded on the first correct attempt only. Every replay still counts as evidence toward mastery.
- **Distractors are real mistakes.** Every wrong option in the bank is an error we've actually seen in `failed_check_ids` — a closing tag never opened, `=` for `===`, a loop with no advance step. A silly option that gets dismissed without thought turns thinking into elimination.

Every player works without dragging (arrow buttons on every line) and is fully keyboard-driven, because school lab mice are terrible and touch-drag on a tablet is worse.

### خريطة المهارات — mastery, not completion

"Finished lesson 7" and "can write a loop" are different claims, and only the second is worth anything. A student can complete every lesson by pattern-matching the example past a text assertion; a completion percentage hides that, and this makes it visible.

Ten skills, evidence weighted by how much it proves: a passed exercise counts (discounted by attempts — eleven tries is not mastery), a quiz question counts less, a challenge counts most, because ordering lines or predicting output can't be brute-forced. Recent evidence outweighs old, because people improve and a map that never forgets an early failure stops being true.

**"Not measured yet" is a first-class state, never a zero.** Telling a student they're at 0% on something nobody has taught them is both false and discouraging; the map says so plainly and keeps the two groups in separate cards. The class view sorts weakest-first — that's the "what do I reteach on Sunday?" screen — and groups untaught skills separately rather than showing them as the loudest crisis on the page.

Mastery is **derived on every read, never stored** (`src/lib/data/skills.ts`). Every input already exists, so there is no second copy to drift from the evidence it summarises, and changing how mastery is judged updates every student with no migration.

### مساعد المعلّم — the AI workspace at `/copilot`

| Tool | What it does |
|---|---|
| **مولّد التمارين** | A teacher writes "بدي تمرين على الحلقات لصف ثامن" and gets a complete auto-graded exercise: instructions, starter code, the checks that grade it, a hint per check, and a progressive hint ladder |
| **مولّد التحديات** | Any lesson + any of the four challenge types, published to one class |
| **تقرير الشعبة الذكي** | Reads the class's real data and says what to reteach and who needs attention |
| **تشخيص طالب** | Why one student is stuck, from that student's own failed checks and attempt counts |
| **رسالة لولي الأمر** | A draft the teacher edits and signs |

**The exercise generator's checks are dry-run before a teacher sees them.** This is the feature's whole credibility. A generated check that is too loose passes empty code; one that is too strict fails a correct answer and the teacher fields thirty complaints on Monday. So we don't take the model's word for it — we run every generated check against its own starter code and its own sample solution, discard any that passes the empty template or rejects a correct answer, and **show the teacher what we rejected and why**. Fewer than two survivors and the whole draft is thrown away.

Nothing is auto-published into a classroom. The generator returns a reviewable draft; the teacher decides.

The five teacher tools are the one exception to the platform's two-tier AI rule: they have **no authored fallback**, because there isn't an honest one. A canned "class report" that ignores the class would be worse than no report. Without a key they say so plainly, and every other feature keeps working.


## What shipped in v0.3

**Real AI, everywhere.** All eight AI features now run on Claude Opus 4.8 when a key is present, with the authored engine as the floor. Every prompt is in one readable file (`src/lib/ai/prompts.ts`). See *AI: one engine, two tiers, zero surprises* above.

**Two new AI features:**
- **طبيب الأخطاء (Error Doctor)** — the student pastes broken code and gets a diagnosis, never a repair. The prompt separates naming the bug (allowed in full — that *is* the teaching) from fixing it (refused; the student types the fix).
- **مولّد خطة الحصة (lesson plan)** — a 45-minute plan for one lesson, built from *this class's* real failed checks rather than a template. Grounding it in the common-mistakes data is the whole point.

**Python track** — six lessons, grades 7–9, running CPython in the browser. See *The Python track* above for the caveats.

**المختبر الحر (playground)** — a code editor with no exercise attached and nothing to pass, in all four languages, with saved snippets. The fastest way to lose a curious student is to only ever let them write code someone else specified.

**معرض المشاريع (project gallery)** — students publish work to their class gallery, with drafts, live sandboxed previews, and likes. Likes are the *only* peer-to-peer signal, deliberately: a free-text comment box in a class of thirteen-year-olds is a moderation surface somebody would have to staff. A like cannot be unkind.

**المراجعة الذكية (smart review)** — a quiz question you get wrong becomes a card that comes back tomorrow. Right doubles the interval (1→2→4→8 days) and retires the card after two; wrong resets it to tomorrow. No score, no percentage, no points — the moment it feels like assessment, students stop opening it.

**الشهادات (printable certificates)** — four tracks (Web Basics, JavaScript, Safe AI, Python). Name and school are frozen at issue time so a certificate on a parent's fridge never disagrees with the database. Full print stylesheet, A4 landscape, no app chrome.

**ملخّص ولي الأمر (parent digest)** — a one-page printable summary written *for a parent who doesn't know what HTML is*, leading with something specific and positive. Parents aren't user accounts yet, so the page says plainly that the school generated it.

**Teacher tools** — CSV roster import (two columns, because there is no third thing we can store about a child), per-class lesson pacing (opt-in; off by default so nobody gets blocked by a feature their teacher never found), and written feedback on submissions with an optional score override. The override exists because auto-grading is text assertion: a student can pass every check without understanding, and can write something better than the checks anticipated. The teacher outranks the grader in both directions.

**هدف اليوم (daily goal)** — self-set only, 1–5 exercises, never teacher-imposed, with no failure state. Imposed quotas backfire at this age where self-chosen ones don't; there is deliberately no `teacher_id` on the table.

**Notifications** — an in-app bell, bilingual at write time (the author's language and the reader's are not the same thing).

**Five new badges** — Python Starter, Data Thinker, Project Builder, Helpful Peer, Seven-Day Streak.

## Known gaps (deliberate)

- **Supabase is schema-only.** `supabase/schema.sql` is complete and current (32 tables, all RLS policies), but the query implementations were never written — `src/lib/supabase/queries.ts` does not exist. Setting the env vars gives you real auth while every read and write still hits the in-memory store. Demo Mode is a demo, not a pilot backend.
- **Password auth in Demo Mode** — demo sign-in doesn't check a password, by design. Real password auth arrives with Supabase.
- **PDF export** — CSV is live and certificates/digests have real print stylesheets; a generated PDF is not.
- **Custom competition checks** — `createCompetition` produces a standard HTML card challenge; per-competition checks are authored in the seed only.
- **Python needs internet** on first run. Stated in the UI, not hidden.
- **Parents have no accounts.** The digest is a page a teacher prints or sends; there is no parent login, and adding one is a real privacy decision, not a feature toggle.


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

