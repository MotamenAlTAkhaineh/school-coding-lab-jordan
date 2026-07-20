import { requireSession } from "@/lib/auth/session";
import { listClassStudents, listClassesForSchool, listClassesForTeacher } from "@/lib/data/queries";
import { SKILLS, classSkillMastery, skillMastery, weakestSkills } from "@/lib/data/skills";
import { StudentSkillMap } from "@/components/skills/StudentSkillMap";
import { ClassSkillMap } from "@/components/skills/ClassSkillMap";
import type { ClassSkillMapData } from "@/components/skills/ClassSkillMap";
import type { SkillMastery } from "@/types";

/**
 * One route, two audiences.
 *
 * A student sees their own map and a teacher sees their class's, but they are
 * the same artefact answering the same question — "who can actually do this?" —
 * so splitting them into /skills and /teacher/skills would only mean two places
 * to keep the honesty rules in sync.
 */

/** Folds each skill's display metadata into its mastery row for the client. */
function decorate<R extends SkillMastery>(rows: R[]) {
  return rows.map((row) => {
    const meta = SKILLS.find((s) => s.code === row.skill);
    return {
      ...row,
      name_ar: meta?.name_ar ?? row.skill,
      name_en: meta?.name_en ?? row.skill,
      icon: meta?.icon ?? "•",
    };
  });
}

export default async function SkillsPage() {
  const session = await requireSession();

  if (session.role === "student") {
    return (
      <StudentSkillMap
        rows={decorate(skillMastery(session.id))}
        // Computed here rather than re-derived in the component: weakestSkills
        // already encodes the rule that "unproven" is never a weakness.
        focus={weakestSkills(session.id, 3).map((s) => s.skill)}
      />
    );
  }

  // A teacher sees the classes they teach; an admin sees the whole school, since
  // they typically own no classes of their own.
  const classes =
    session.role === "teacher" ? listClassesForTeacher(session.id) : listClassesForSchool(session.school_id);

  const maps: ClassSkillMapData[] = classes.map((klass) => {
    const students = listClassStudents(klass.id);

    return {
      id: klass.id,
      name: klass.name,
      studentCount: students.length,
      rows: decorate(classSkillMastery(students.map((s) => s.id))),
    };
  });

  return <ClassSkillMap classes={maps} />;
}
