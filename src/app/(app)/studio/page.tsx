import { requireRole } from "@/lib/auth/session";
import { listClassesForSchool, listClassesForTeacher } from "@/lib/data/queries";
import {
  discardLessonDraft,
  generateCompetitionForSchool,
  generateLessonDraft,
  generateQuizForClass,
  publishLessonDraft,
} from "@/lib/data/actions-v05";
import { StudioWorkspace } from "@/components/studio/StudioWorkspace";
import type { ClassOption } from "@/components/copilot/shared";

export default async function StudioPage() {
  const session = await requireRole("teacher", "admin");

  // An admin teaches nothing, so their own class list is empty — but they are
  // the person most likely to trial this before a staff meeting. Give them the
  // school's classes; every action re-checks tenancy on its own anyway.
  const klasses =
    session.role === "admin" ? listClassesForSchool(session.school_id) : listClassesForTeacher(session.id);

  // Flattened to id/name/grade so the client bundle never holds a store row.
  const classes: ClassOption[] = klasses.map((c) => ({
    id: c.id,
    name: c.name,
    gradeLevel: c.grade_level,
  }));

  return (
    <StudioWorkspace
      classes={classes}
      // Pre-set to the grade this teacher actually teaches — the grade profile
      // drives the whole generation, so guessing it well matters more here than
      // anywhere else in the product.
      defaultGrade={classes[0]?.gradeLevel ?? 8}
      generateLessonDraft={generateLessonDraft}
      publishLessonDraft={publishLessonDraft}
      discardLessonDraft={discardLessonDraft}
      generateQuizForClass={generateQuizForClass}
      generateCompetitionForSchool={generateCompetitionForSchool}
    />
  );
}
