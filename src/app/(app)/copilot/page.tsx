import { requireRole } from "@/lib/auth/session";
import { listClassStudents, listClassesForSchool, listClassesForTeacher, listLessons } from "@/lib/data/queries";
import {
  generateChallengeForClass,
  generateExerciseDraft,
  requestClassInsights,
  requestParentMessage,
  requestStudentDiagnosis,
} from "@/lib/data/actions-v04";
import { CopilotWorkspace } from "@/components/copilot/CopilotWorkspace";
import type { ClassOption, StudentOption } from "@/components/copilot/shared";

export default async function CopilotPage() {
  const session = await requireRole("teacher", "admin");

  // An admin teaches nothing, so their own class list is empty — but they are
  // exactly the person piloting these tools before the staff meeting. Give them
  // the school's classes; the actions re-check tenancy on every call anyway.
  const klasses =
    session.role === "admin" ? listClassesForSchool(session.school_id) : listClassesForTeacher(session.id);

  const classes: ClassOption[] = klasses.map((c) => ({
    id: c.id,
    name: c.name,
    gradeLevel: c.grade_level,
  }));

  // Flattened to id + first name here, so the client bundle never holds a
  // profile row. Students have no surname stored to leak, but the shape of the
  // payload should not be the reason for that.
  const students: StudentOption[] = klasses.flatMap((c) =>
    listClassStudents(c.id).map((s) => ({ id: s.id, classId: c.id, name: s.first_name })),
  );

  const lessons = listLessons().map((l) => ({
    id: l.id,
    position: l.position,
    titleAr: l.title_ar,
    titleEn: l.title_en,
  }));

  return (
    <CopilotWorkspace
      classes={classes}
      students={students}
      lessons={lessons}
      // Pre-set the exercise generator to the grade this teacher actually
      // teaches; grade 8 only when we have nothing better to guess from.
      defaultGrade={classes[0]?.gradeLevel ?? 8}
      generateExerciseDraft={generateExerciseDraft}
      generateChallengeForClass={generateChallengeForClass}
      requestClassInsights={requestClassInsights}
      requestStudentDiagnosis={requestStudentDiagnosis}
      requestParentMessage={requestParentMessage}
    />
  );
}
