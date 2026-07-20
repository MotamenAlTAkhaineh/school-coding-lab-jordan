import { requireRole } from "@/lib/auth/session";
import { TeacherDashboard } from "@/components/teacher/TeacherDashboard";
import {
  listAiLogs,
  listAnnouncements,
  listAssignmentsForClass,
  listClassStudents,
  listClassesForTeacher,
  listLessons,
  listSubmissionsForClass,
  listUnlockedLessonIds,
  findFeedbackForSubmission,
} from "@/lib/data/queries";
import { classStats, commonMistakes, studentProgress } from "@/lib/data/analytics";
import { getLessonById } from "@/lib/seed/lessons";
import {
  addStudent,
  approveGeneratedQuiz,
  assignLesson,
  createAnnouncement,
  createClass,
  requestLessonSimplification,
  requestQuizGeneration,
  toggleClassAiHints,
} from "@/lib/data/actions";
import {
  importRosterCsv,
  leaveFeedback,
  requestLessonPlan,
  setLessonUnlocked,
  toggleLessonGating,
} from "@/lib/data/actions-v03";

export default async function TeacherPage({
  searchParams,
}: {
  searchParams: Promise<{ class?: string }>;
}) {
  const session = await requireRole("teacher");
  const params = await searchParams;

  const classes = listClassesForTeacher(session.id);
  const selected = classes.find((c) => c.id === params.class) ?? classes[0];

  // A brand-new teacher has no class yet; the dashboard still renders, with the
  // "create class" form as the only thing on it.
  const detail = selected
    ? {
        klass: selected,
        stats: classStats(selected.id)!,
        students: listClassStudents(selected.id)
          .map((s) => studentProgress(s.id)!)
          .sort((a, b) => b.percent - a.percent),
        submissions: listSubmissionsForClass(selected.id)
          .slice(0, 12)
          .map((s) => {
            const lesson = getLessonById(s.lesson_id);
            const student = listClassStudents(selected.id).find((p) => p.id === s.student_id);
            return {
              submission: s,
              studentName: student?.first_name ?? "—",
              studentAvatar: student?.avatar_emoji ?? "🙂",
              lessonTitleAr: lesson?.title_ar ?? "",
              lessonTitleEn: lesson?.title_en ?? "",
              feedback: findFeedbackForSubmission(s.id) ?? null,
            };
          }),
        mistakes: commonMistakes(selected.id),
        assignedLessonIds: listAssignmentsForClass(selected.id).map((a) => a.lesson_id),
        unlockedLessonIds: listUnlockedLessonIds(selected.id),
      }
    : null;

  return (
    <TeacherDashboard
      classes={classes}
      detail={detail}
      lessons={listLessons()}
      announcements={listAnnouncements(session.school_id, {
        classId: selected?.id ?? null,
        limit: 4,
      })}
      aiLogs={listAiLogs(session.school_id, 8).map((l) => ({
        id: l.id,
        feature: l.feature,
        prompt: l.prompt,
        response: l.response,
        created_at: l.created_at,
        userName: l.user?.first_name ?? "—",
        userRole: l.user?.role ?? "student",
      }))}
      actions={{
        createClass,
        addStudent,
        assignLesson,
        toggleClassAiHints,
        requestQuizGeneration,
        requestLessonSimplification,
        approveGeneratedQuiz,
        createAnnouncement,
        importRosterCsv,
        toggleLessonGating,
        setLessonUnlocked,
        leaveFeedback,
        requestLessonPlan,
      }}
    />
  );
}
