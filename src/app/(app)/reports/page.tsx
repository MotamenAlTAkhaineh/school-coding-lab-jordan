import { requireRole } from "@/lib/auth/session";
import { ReportsView } from "@/components/reports/ReportsView";
import { lessonStats, schoolClassStats, schoolStats } from "@/lib/data/analytics";

export default async function ReportsPage() {
  // Staff-only surface. A student who navigates here is bounced to their own
  // dashboard by requireRole.
  const session = await requireRole("admin", "teacher");

  return (
    <ReportsView
      stats={schoolStats(session.school_id)}
      classes={schoolClassStats(session.school_id)}
      lessons={lessonStats(session.school_id).map((l) => ({
        id: l.lesson.id,
        titleAr: l.lesson.title_ar,
        titleEn: l.lesson.title_en,
        icon: l.lesson.icon,
        position: l.lesson.position,
        difficulty: l.lesson.difficulty,
        attempted: l.attempted,
        passed: l.passed,
        passRate: l.passRate,
        avgAttempts: l.avgAttempts,
      }))}
    />
  );
}
