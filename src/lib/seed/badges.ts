import type { Badge } from "@/types";

export const BADGES: Badge[] = [
  {
    code: "html_starter",
    name_ar: "HTML Starter",
    name_en: "HTML Starter",
    description_ar: "أنشأت أول صفحة HTML بنجاح.",
    description_en: "Built your first HTML page.",
    icon: "🏗️",
    color: "amber",
  },
  {
    code: "css_designer",
    name_ar: "CSS Designer",
    name_en: "CSS Designer",
    description_ar: "نسّقت صفحة كاملة باستخدام CSS.",
    description_en: "Styled a full page with CSS.",
    icon: "🎨",
    color: "pink",
  },
  {
    code: "js_beginner",
    name_ar: "JS Beginner",
    name_en: "JS Beginner",
    description_ar: "كتبت أول برنامج بلغة JavaScript.",
    description_en: "Wrote your first JavaScript program.",
    icon: "⚡",
    color: "yellow",
  },
  {
    code: "problem_solver",
    name_ar: "Problem Solver",
    name_en: "Problem Solver",
    description_ar: "أكملت مشروع لعبة تخمين الرقم.",
    description_en: "Finished the number-guessing game project.",
    icon: "🧩",
    color: "emerald",
  },
  {
    code: "ai_explorer",
    name_ar: "AI Explorer",
    name_en: "AI Explorer",
    description_ar: "أنهيت دروس الذكاء الاصطناعي الآمن.",
    description_en: "Completed the safe-AI lessons.",
    icon: "🤖",
    color: "violet",
  },
];

/**
 * Which lesson unlocks which badge. Passing the lesson's exercise awards it.
 */
export const LESSON_BADGE_MAP: Record<string, string> = {
  "lsn-3": "html_starter",
  "lsn-4": "css_designer",
  "lsn-5": "js_beginner",
  "lsn-8": "problem_solver",
  "lsn-10": "ai_explorer",
};

export function getBadge(code: string): Badge | undefined {
  return BADGES.find((b) => b.code === code);
}
