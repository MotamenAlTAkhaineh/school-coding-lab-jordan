/**
 * Domain types. These mirror the tables in supabase/schema.sql one-to-one so
 * the demo data layer and the Supabase data layer are interchangeable.
 */

export type Role = "admin" | "teacher" | "student";
export type Difficulty = "beginner" | "intermediate";
export type Lang = "ar" | "en";

export interface School {
  id: string;
  name_ar: string;
  name_en: string;
  city: string;
  plan: "pilot" | "standard" | "premium";
  created_at: string;
}

export interface Profile {
  id: string;
  school_id: string;
  role: Role;
  /** Students are stored with a first name only — never a full legal name. */
  first_name: string;
  /** Teachers/admins only. Students keep this null for privacy. */
  last_name: string | null;
  /** Students sign in with a school-issued ID, not a personal email. */
  school_student_id: string | null;
  email: string | null;
  grade_level: number | null;
  avatar_emoji: string;
  points: number;
  streak_days: number;
  /** Last day (ISO) the student did graded work — drives the streak counter. */
  last_active_date: string | null;
  created_at: string;
}

export interface Klass {
  id: string;
  school_id: string;
  teacher_id: string;
  name: string;
  grade_level: number;
  /** Teachers can switch the student AI hint button off for a whole class. */
  ai_hints_enabled: boolean;
  /**
   * When on, students only see lessons the teacher has explicitly unlocked
   * (see LessonUnlock). Off by default — the whole library stays open unless a
   * teacher deliberately paces the class.
   */
  lesson_gating_enabled: boolean;
  created_at: string;
}

export interface ClassStudent {
  class_id: string;
  student_id: string;
  joined_at: string;
}

export type LessonStepType = "content" | "example" | "exercise" | "quiz";

export interface LessonStep {
  id: string;
  lesson_id: string;
  position: number;
  type: LessonStepType;
  title_ar: string;
  title_en: string;
  /** Markdown-ish body. Rendered by a small safe renderer, not dangerouslySetInnerHTML of user input. */
  body_ar: string;
  body_en: string;
  /** Present on `example` steps. */
  example_code: string | null;
  example_language: ExerciseLanguage | null;
}

export type ExerciseLanguage = "html" | "css" | "javascript" | "python";

/**
 * A single automated check for a code exercise. The MVP runs these in the
 * browser against the student's source text — no server-side execution.
 */
export interface ExerciseCheck {
  id: string;
  /** `contains` = plain substring, `regex` = case-insensitive pattern. */
  kind: "contains" | "regex";
  pattern: string;
  /** Shown when this specific check fails, so feedback is actionable. */
  hint_ar: string;
  hint_en: string;
  label_ar: string;
  label_en: string;
}

export interface Exercise {
  id: string;
  lesson_id: string;
  language: ExerciseLanguage;
  title_ar: string;
  title_en: string;
  instructions_ar: string;
  instructions_en: string;
  starter_code: string;
  checks: ExerciseCheck[];
  /** Progressive hints. The AI Hint button reveals these one at a time. */
  hints_ar: string[];
  hints_en: string[];
  points: number;
}

export interface Lesson {
  id: string;
  slug: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  difficulty: Difficulty;
  grade_level: number;
  estimated_minutes: number;
  /** Ordering within the library. */
  position: number;
  icon: string;
  steps: LessonStep[];
  exercise: Exercise | null;
  quiz_id: string | null;
}

export interface Assignment {
  id: string;
  class_id: string;
  lesson_id: string;
  assigned_by: string;
  due_at: string | null;
  created_at: string;
}

export type SubmissionStatus = "not_started" | "in_progress" | "passed";

export interface Submission {
  id: string;
  student_id: string;
  lesson_id: string;
  exercise_id: string | null;
  code: string;
  status: SubmissionStatus;
  /** Which checks passed on the last run — powers the "common mistakes" report. */
  failed_check_ids: string[];
  score: number;
  attempts: number;
  updated_at: string;
}

export type QuestionType = "multiple_choice" | "true_false" | "code_understanding";

export interface QuizQuestion {
  id: string;
  quiz_id: string;
  position: number;
  type: QuestionType;
  prompt_ar: string;
  prompt_en: string;
  /** Only for `code_understanding` — shown in a read-only code block. */
  code_snippet: string | null;
  options_ar: string[];
  options_en: string[];
  correct_index: number;
  explanation_ar: string;
  explanation_en: string;
  points: number;
}

export interface Quiz {
  id: string;
  lesson_id: string | null;
  class_id: string | null;
  title_ar: string;
  title_en: string;
  /** Used by the student dashboard "Upcoming quizzes" card. */
  due_at: string | null;
  created_by: string;
  questions: QuizQuestion[];
}

export interface QuizAttempt {
  id: string;
  quiz_id: string;
  student_id: string;
  answers: Record<string, number>;
  score: number;
  max_score: number;
  submitted_at: string;
}

export type CompetitionStatus = "upcoming" | "active" | "ended";

export interface Competition {
  id: string;
  school_id: string;
  created_by: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  language: ExerciseLanguage;
  starter_code: string;
  checks: ExerciseCheck[];
  starts_at: string;
  ends_at: string;
  base_points: number;
  status: CompetitionStatus;
}

export interface CompetitionEntry {
  id: string;
  competition_id: string;
  student_id: string;
  code: string;
  /** Points = base points for passing, minus a small time penalty. */
  points: number;
  passed: boolean;
  submitted_at: string | null;
  joined_at: string;
}

export type BadgeCode =
  | "html_starter"
  | "css_designer"
  | "js_beginner"
  | "problem_solver"
  | "ai_explorer"
  | "python_starter"
  | "data_thinker"
  | "project_builder"
  | "helpful_peer"
  | "streak_7";

export interface Badge {
  code: BadgeCode;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  icon: string;
  color: string;
}

export interface StudentBadge {
  student_id: string;
  badge_code: BadgeCode;
  earned_at: string;
}

export type AiFeature =
  | "hint"
  | "quiz_generator"
  | "code_explanation"
  | "lesson_simplifier"
  | "chatbot"
  | "code_review"
  | "error_doctor"
  | "lesson_plan"
  | "exercise_generator"
  | "challenge_generator"
  | "class_insights"
  | "student_diagnosis"
  | "parent_message"
  | "lesson_generator"
  | "competition_generator";

/** One turn of a chatbot conversation, as the UI and the model see it. */
export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

/**
 * A notice from a teacher (to their class) or the school (class_id null).
 * Single-language on purpose: it's user-generated content, written once in
 * whichever language the author teaches in.
 */
export interface Announcement {
  id: string;
  school_id: string;
  class_id: string | null;
  author_id: string;
  title: string;
  body: string;
  created_at: string;
}

/**
 * Every AI interaction is logged so a teacher can review exactly what their
 * students asked and what the assistant replied.
 */
export interface AiLog {
  id: string;
  school_id: string;
  user_id: string;
  class_id: string | null;
  feature: AiFeature;
  prompt: string;
  response: string;
  created_at: string;
}

// ── v0.3 additions ──────────────────────────────────────────────────────────

/**
 * A project a student built in the free playground and chose to publish to
 * their class gallery. Same safety model as exercises: the code is stored as
 * text and only ever rendered inside the sandboxed preview iframe.
 */
export interface Project {
  id: string;
  school_id: string;
  class_id: string | null;
  student_id: string;
  title: string;
  description: string;
  language: ExerciseLanguage;
  code: string;
  /** Unpublished projects are drafts, visible only to their author. */
  published: boolean;
  /** A teacher's pick for the class gallery's featured slot. */
  featured: boolean;
  /**
   * The project this was built from, if the student remixed a classmate's work.
   * Reading and extending someone else's code is how people actually learn, so
   * remixing is encouraged — and attributed, so the original author gets credit
   * rather than feeling copied.
   */
  remixed_from: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * A per-class gate on a lesson. A row here means the lesson is explicitly
 * unlocked; with `lesson_gating_enabled` on the class, anything without a row
 * is locked. Absence of rows therefore means "everything open", which is the
 * behaviour a teacher who never touches the feature expects.
 */
export interface LessonUnlock {
  class_id: string;
  lesson_id: string;
  unlocked_at: string;
  unlocked_by: string;
}

/** Earned once a student passes every exercise and quiz in a track. */
export type TrackCode = "web_basics" | "javascript" | "python" | "ai_literacy";

export interface Certificate {
  id: string;
  student_id: string;
  track: TrackCode;
  /** Frozen at issue time so a printed certificate never silently changes. */
  student_name: string;
  school_name: string;
  score_percent: number;
  issued_at: string;
  /** Short human-readable code a parent can quote back to the school. */
  serial: string;
}

export type NotificationKind =
  | "badge"
  | "quiz_due"
  | "announcement"
  | "feedback"
  | "certificate"
  | "project_like"
  | "lesson_unlocked";

/** In-app notification. Single-language: composed from the actor's own words. */
export interface Notification {
  id: string;
  user_id: string;
  kind: NotificationKind;
  title_ar: string;
  title_en: string;
  body_ar: string;
  body_en: string;
  /** Where clicking it should take the user. */
  href: string | null;
  read: boolean;
  created_at: string;
}

/** A teacher's written note on one student's submission. */
export interface Feedback {
  id: string;
  submission_id: string;
  student_id: string;
  teacher_id: string;
  body: string;
  /** Optional manual score override, 0–100. Null means "comment only". */
  score_override: number | null;
  created_at: string;
}

/**
 * The student's own daily target. Deliberately small and self-set: research on
 * this age group says externally-imposed quotas backfire where self-chosen
 * ones don't.
 */
export interface DailyGoal {
  student_id: string;
  /** ISO date (yyyy-mm-dd). One row per student per day. */
  date: string;
  target_minutes: number;
  target_exercises: number;
  completed_exercises: number;
  created_at: string;
}

/**
 * One quiz question the student got wrong, queued for spaced repetition. The
 * interval doubles on each correct answer and resets to 1 day on a wrong one.
 */
export interface ReviewItem {
  id: string;
  student_id: string;
  quiz_id: string;
  question_id: string;
  /** Days until the next review. */
  interval_days: number;
  due_at: string;
  times_correct: number;
  times_wrong: number;
}

/** A saved scratch file from the free playground. */
export interface Snippet {
  id: string;
  student_id: string;
  title: string;
  language: ExerciseLanguage;
  code: string;
  updated_at: string;
}

// ── v0.4: challenges, skills, adaptive assessment ───────────────────────────

/**
 * The four challenge types.
 *
 * Each one is here because computing-education research says it teaches
 * something writing-from-scratch doesn't, not because it makes a fun screen:
 *
 *  - `parsons`         — reorder scrambled lines. Teaches structure and order
 *                        at a fraction of the cognitive load of typing, which
 *                        matters doubly for Arabic-speaking beginners who are
 *                        fighting an English keyboard at the same time. In
 *                        Python the indent *is* the answer.
 *  - `predict_output`  — say what the code prints *before* running it. The
 *                        single highest-value activity in the literature: it
 *                        builds the "notional machine", the mental model of
 *                        what the computer actually does.
 *  - `bug_hunt`        — find the broken line. Debugging is the skill we ask
 *                        students to use constantly and never teach directly.
 *  - `fill_blanks`     — complete code with holes at chosen points. The bridge
 *                        between reading code and writing it.
 */
export type ChallengeKind = "parsons" | "predict_output" | "bug_hunt" | "fill_blanks";

/** One draggable line. `indent` is graded too — it is the lesson in Python. */
export interface ParsonsLine {
  id: string;
  code: string;
  /** Correct indent level (0, 1, 2…). */
  indent: number;
  /**
   * A plausible-but-wrong line that belongs in no correct solution. Distractors
   * are what stop Parsons problems from being solvable by shape alone.
   */
  distractor?: boolean;
}

export interface ParsonsPayload {
  /** Stored in the CORRECT order; the player shuffles deterministically. */
  lines: ParsonsLine[];
}

export interface PredictOutputPayload {
  code: string;
  options: string[];
  correct_index: number;
  explanation_ar: string;
  explanation_en: string;
}

export interface BugHuntPayload {
  /** One entry per line, in order. The player numbers and makes them clickable. */
  lines: string[];
  buggy_line: number;
  why_ar: string;
  why_en: string;
  fix_hint_ar: string;
  fix_hint_en: string;
}

export interface FillBlank {
  id: string;
  /** Everything here is accepted, compared case-insensitively and trimmed. */
  accepted: string[];
  hint_ar: string;
  hint_en: string;
}

export interface FillBlanksPayload {
  /** Code with `{{blank_id}}` markers where the holes go. */
  template: string;
  blanks: FillBlank[];
}

export type ChallengePayload =
  | { kind: "parsons"; data: ParsonsPayload }
  | { kind: "predict_output"; data: PredictOutputPayload }
  | { kind: "bug_hunt"; data: BugHuntPayload }
  | { kind: "fill_blanks"; data: FillBlanksPayload };

export interface Challenge {
  id: string;
  lesson_id: string;
  kind: ChallengeKind;
  title_ar: string;
  title_en: string;
  prompt_ar: string;
  prompt_en: string;
  language: ExerciseLanguage;
  payload: ChallengePayload;
  /** Skills this exercises — drives the mastery map. */
  skills: SkillCode[];
  xp: number;
  /** Null means untimed. A timer is motivating on short tasks, cruel on long ones. */
  time_limit_seconds: number | null;
  /** Null for seeded challenges; a teacher id for generated ones. */
  created_by: string | null;
  /** Set when a teacher generated it for one class rather than the library. */
  class_id: string | null;
}

export interface ChallengeAttempt {
  id: string;
  challenge_id: string;
  student_id: string;
  correct: boolean;
  /** 0–100. Partial credit matters: 7 of 8 lines ordered right is not a zero. */
  accuracy: number;
  seconds: number;
  xp_awarded: number;
  attempted_at: string;
}

/**
 * Skills, tracked across every lesson, quiz and challenge.
 *
 * The point is to replace "finished lesson 7" with "can write a loop", which
 * are very different claims. A student can complete every lesson and still not
 * have a loop; the mastery map is what makes that visible to their teacher
 * instead of hiding it behind a completion percentage.
 */
export type SkillCode =
  | "html_structure"
  | "css_styling"
  | "variables"
  | "conditions"
  | "loops"
  | "functions"
  | "lists"
  | "algorithms"
  | "debugging"
  | "ai_safety";

export interface SkillMastery {
  skill: SkillCode;
  /** 0–100, weighted toward recent evidence. */
  mastery: number;
  attempts: number;
  /** Not enough evidence yet to make a claim either way. */
  unproven: boolean;
}

// ── v0.5: teacher-authored content, richer gallery ──────────────────────────

/**
 * A lesson a teacher generated, sitting alongside the seeded curriculum.
 *
 * It carries the same `Lesson` shape so every screen that renders a lesson
 * renders this one too, plus provenance: who made it, which class it belongs
 * to, and whether it came from an uploaded file. `class_id: null` means the
 * teacher published it to the whole school.
 */
export interface CustomLesson extends Lesson {
  school_id: string;
  class_id: string | null;
  created_by: string;
  created_at: string;
  /** The teacher's original brief, kept so they can see what produced this. */
  source_note: string;
}

/**
 * How a student reacted to a classmate's project.
 *
 * Four fixed reactions rather than free text. The reasoning that ruled out
 * comments still holds — a text box in a class of thirteen-year-olds is a
 * moderation surface someone has to staff — but a single "like" was too blunt
 * to say anything. These four let a student be specific about *what* they
 * admired without any of them being usable as an insult.
 */
export type ReactionKind = "love" | "clever" | "beautiful" | "funny";

export interface ProjectReaction {
  project_id: string;
  student_id: string;
  kind: ReactionKind;
  created_at: string;
}

/**
 * A teacher's public note on a student's project.
 *
 * Teacher-only by design: it's the one comment surface that is moderated by
 * definition, because the person writing it is accountable for it.
 */
export interface ProjectComment {
  id: string;
  project_id: string;
  teacher_id: string;
  body: string;
  created_at: string;
}

/** The authenticated user as the UI sees it. */
export interface SessionUser {
  id: string;
  role: Role;
  first_name: string;
  last_name: string | null;
  school_id: string;
  avatar_emoji: string;
  points: number;
  grade_level: number | null;
}
