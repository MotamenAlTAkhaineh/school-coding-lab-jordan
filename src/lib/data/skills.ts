import { LESSONS } from "@/lib/seed/lessons";
import { CHALLENGES } from "@/lib/seed/challenges";
import { getStore } from "./store";
import type { SkillCode, SkillMastery } from "@/types";

/**
 * The skill mastery map.
 *
 * The claim "finished lesson 7" and the claim "can write a loop" are not the
 * same claim, and only one of them is worth anything to a teacher. A student
 * can complete every lesson — passing text-assertion checks by pattern-matching
 * the example — and still not have a loop. Completion percentages hide that;
 * this makes it visible.
 *
 * Mastery is **derived, never stored.** Every input already exists (submissions,
 * quiz attempts, challenge attempts), so recomputing costs nothing and there is
 * no second copy to drift out of sync with the evidence it summarises. If we
 * change how mastery is judged, every student's map updates — there is no
 * migration and no stale row claiming a student mastered something under rules
 * we no longer believe in.
 */

export const SKILLS: { code: SkillCode; name_ar: string; name_en: string; icon: string }[] = [
  { code: "html_structure", name_ar: "بنية الصفحة", name_en: "Page structure", icon: "🏗️" },
  { code: "css_styling", name_ar: "التنسيق", name_en: "Styling", icon: "🎨" },
  { code: "variables", name_ar: "المتغيّرات", name_en: "Variables", icon: "📦" },
  { code: "conditions", name_ar: "الشروط", name_en: "Conditions", icon: "🔀" },
  { code: "loops", name_ar: "الحلقات", name_en: "Loops", icon: "🔁" },
  { code: "functions", name_ar: "الدوال", name_en: "Functions", icon: "⚙️" },
  { code: "lists", name_ar: "القوائم والبيانات", name_en: "Lists and data", icon: "📊" },
  { code: "algorithms", name_ar: "التفكير الخوارزمي", name_en: "Algorithmic thinking", icon: "🧠" },
  { code: "debugging", name_ar: "تصحيح الأخطاء", name_en: "Debugging", icon: "🔍" },
  { code: "ai_safety", name_ar: "الذكاء الاصطناعي الآمن", name_en: "Safe AI", icon: "🤖" },
];

/**
 * Which lesson exercises which skills.
 *
 * A map rather than a field on the lesson, because a skill is a claim *about*
 * the curriculum rather than part of it: rethinking what "loops" covers should
 * be one edit here, not a sweep through 2,000 lines of authored content.
 */
const LESSON_SKILLS: Record<string, SkillCode[]> = {
  "lsn-1": ["algorithms"],
  "lsn-2": ["algorithms"],
  "lsn-3": ["html_structure"],
  "lsn-4": ["css_styling"],
  "lsn-5": ["variables"],
  "lsn-6": ["conditions"],
  "lsn-7": ["loops"],
  "lsn-8": ["loops", "conditions", "variables", "algorithms"],
  "lsn-9": ["ai_safety"],
  "lsn-10": ["ai_safety"],
  "lsn-11": ["variables"],
  "lsn-12": ["variables"],
  "lsn-13": ["conditions"],
  "lsn-14": ["loops"],
  "lsn-15": ["lists"],
  "lsn-16": ["lists", "loops", "conditions", "algorithms"],
};

export function skillsForLesson(lessonId: string): SkillCode[] {
  return LESSON_SKILLS[lessonId] ?? [];
}

/** Below this, we say "not enough evidence" rather than guessing a number. */
const MIN_EVIDENCE = 2;

interface Evidence {
  /** 0–1. */
  score: number;
  /** How much this *kind* of evidence proves, independent of when it happened. */
  weight: number;
  /** ISO timestamp. Recency is applied by date, not by insertion order. */
  at: string;
}

/**
 * Mastery for one student across every skill.
 *
 * Evidence, in rising order of what it proves:
 *  - a **passed exercise** is decent evidence, discounted by how many attempts
 *    it took (eleven tries at a text assertion is not mastery);
 *  - a **quiz question** is weak on its own but plentiful;
 *  - a **challenge** is the strongest signal we have, because predicting output
 *    or ordering lines cannot be brute-forced the way a text assertion can.
 */
export function skillMastery(studentId: string): SkillMastery[] {
  const store = getStore();
  const evidence = new Map<SkillCode, Evidence[]>();

  const add = (skill: SkillCode, score: number, weight: number, at: string) => {
    const list = evidence.get(skill) ?? [];
    list.push({ score: Math.max(0, Math.min(1, score)), weight, at });
    evidence.set(skill, list);
  };

  // ── Exercises ──
  for (const submission of store.submissions) {
    if (submission.student_id !== studentId) continue;
    if (submission.status === "not_started") continue;

    const skills = skillsForLesson(submission.lesson_id);
    if (!skills.length) continue;

    // Passing on the third go is real, but it isn't the same as passing first
    // time — and pretending otherwise is how a mastery map starts lying.
    const attemptPenalty = Math.min(0.4, Math.max(0, submission.attempts - 1) * 0.1);
    const score = submission.status === "passed" ? 1 - attemptPenalty : 0.25;

    for (const skill of skills) add(skill, score, 1, submission.updated_at);
  }

  // ── Quizzes ──
  for (const attempt of store.quizAttempts) {
    if (attempt.student_id !== studentId) continue;
    if (attempt.max_score <= 0) continue;

    const lesson = LESSONS.find((l) => l.quiz_id === attempt.quiz_id);
    const skills = lesson ? skillsForLesson(lesson.id) : [];
    if (!skills.length) continue;

    for (const skill of skills) add(skill, attempt.score / attempt.max_score, 0.7, attempt.submitted_at);
  }

  // ── Challenges ──
  for (const attempt of store.challengeAttempts) {
    if (attempt.student_id !== studentId) continue;

    const challenge = CHALLENGES.find((c) => c.id === attempt.challenge_id);
    const skills = challenge?.skills ?? [];
    if (!skills.length) continue;

    for (const skill of skills) add(skill, attempt.accuracy / 100, 1.4, attempt.attempted_at);
  }

  return SKILLS.map(({ code }) => {
    const items = evidence.get(code) ?? [];
    if (items.length < MIN_EVIDENCE) {
      return { skill: code, mastery: 0, attempts: items.length, unproven: true };
    }

    // Recency ramp across this skill's own evidence, oldest to newest.
    //
    // Sorting by date first is load-bearing. Evidence is collected by *source*
    // — every exercise, then every quiz, then every challenge — so ramping over
    // insertion order would hand the recency bonus to challenges permanently,
    // regardless of when anything happened, and a challenge from last term
    // would outrank an exercise passed this morning. Nothing about that would
    // be visible; the number would just quietly stop meaning what the screen
    // says it means.
    const ordered = [...items].sort((a, b) => a.at.localeCompare(b.at));

    let weighted = 0;
    let total = 0;
    ordered.forEach((item, index) => {
      const recency = 1 + index / ordered.length;
      const w = item.weight * recency;
      weighted += item.score * w;
      total += w;
    });

    return {
      skill: code,
      mastery: Math.round((weighted / Math.max(total, 0.001)) * 100),
      attempts: items.length,
      unproven: false,
    };
  });
}

/**
 * The skills a student is weakest at, for "what should I practise?" and for the
 * teacher's diagnosis panel. Unproven skills are excluded on purpose: "we have
 * no evidence" is not the same finding as "they're struggling", and conflating
 * the two would send a teacher chasing a student who simply hasn't got there.
 */
export function weakestSkills(studentId: string, limit = 3): SkillMastery[] {
  return skillMastery(studentId)
    .filter((s) => !s.unproven && s.mastery < 70)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, limit);
}

/**
 * Class-level mastery: the average across students who have any evidence.
 *
 * This is the number that answers "what do I reteach on Sunday?" — and it
 * deliberately ignores students with no evidence rather than counting them as
 * zero, which would make every not-yet-taught skill look like a crisis.
 */
export function classSkillMastery(studentIds: string[]): (SkillMastery & { students: number })[] {
  const perSkill = new Map<SkillCode, number[]>();

  for (const id of studentIds) {
    for (const entry of skillMastery(id)) {
      if (entry.unproven) continue;
      const list = perSkill.get(entry.skill) ?? [];
      list.push(entry.mastery);
      perSkill.set(entry.skill, list);
    }
  }

  return SKILLS.map(({ code }) => {
    const scores = perSkill.get(code) ?? [];
    return {
      skill: code,
      mastery: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
      attempts: scores.length,
      unproven: scores.length === 0,
      students: scores.length,
    };
  });
}

export function skillName(code: SkillCode, lang: "ar" | "en"): string {
  const skill = SKILLS.find((s) => s.code === code);
  if (!skill) return code;
  return lang === "ar" ? skill.name_ar : skill.name_en;
}
