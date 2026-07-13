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
  example_language: "html" | "css" | "javascript" | null;
}

export type ExerciseLanguage = "html" | "css" | "javascript";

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
  | "ai_explorer";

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

export type AiFeature = "hint" | "quiz_generator" | "code_explanation" | "lesson_simplifier" | "chatbot";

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
