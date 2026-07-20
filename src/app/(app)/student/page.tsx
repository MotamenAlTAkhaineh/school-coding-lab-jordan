import { requireRole } from "@/lib/auth/session";
import { StudentDashboard } from "@/components/student/StudentDashboard";
import {
  listAnnouncements,
  listAssignedLessons,
  listCompetitions,
  listStudentBadges,
  listSubmissionsForStudent,
  listUpcomingQuizzes,
  listBadges,
  findStudentClass,
  TRACKS,
  countDueReviews,
  findTodaysGoal,
  listCertificates,
  listFeedbackForStudent,
  listProjectsByStudent,
  trackProgress,
} from "@/lib/data/queries";
import { nextLessonFor, studentProgress } from "@/lib/data/analytics";
import { leaderboard } from "@/lib/data/analytics";

export default async function StudentPage() {
  const session = await requireRole("student");

  const progress = studentProgress(session.id)!;
  const assigned = listAssignedLessons(session.id);
  const submissions = listSubmissionsForStudent(session.id);
  const quizzes = listUpcomingQuizzes(session.id);
  const competitions = listCompetitions(session.school_id).filter((c) => c.status === "active");
  const earned = listStudentBadges(session.id);
  const next = nextLessonFor(session.id);
  const klass = findStudentClass(session.id);

  const rank = leaderboard(session.school_id).find((r) => r.student.id === session.id)?.rank ?? null;

  // Lesson status is precomputed here so the client component stays presentational.
  const statuses = Object.fromEntries(
    assigned.map((l) => [
      l.id,
      submissions.find((s) => s.lesson_id === l.id)?.status ?? "not_started",
    ]),
  ) as Record<string, "passed" | "in_progress" | "not_started">;

  // Track completion is folded into its definition here so the dashboard never
  // has to know that TRACKS and trackProgress are two separate things.
  const tracks = TRACKS.map((track) => ({
    code: track.code,
    name_ar: track.name_ar,
    name_en: track.name_en,
    icon: track.icon,
    ...trackProgress(session.id, track.code),
  })).filter((track) => track.total > 0);

  return (
    <StudentDashboard
      user={session}
      progress={{
        percent: progress.percent,
        points: progress.points,
        badgeCount: progress.badgeCount,
        passedCount: progress.passedCount,
        assignedCount: progress.assignedCount,
        streak: progress.student.streak_days,
        rank,
      }}
      announcements={listAnnouncements(session.school_id, { classId: klass?.id ?? null, limit: 3 })}
      className={klass?.name ?? null}
      lessons={assigned}
      statuses={statuses}
      quizzes={quizzes}
      competitions={competitions}
      allBadges={listBadges()}
      earnedBadges={earned}
      nextLesson={next}
      dailyGoal={findTodaysGoal(session.id) ?? null}
      dueReviews={countDueReviews(session.id)}
      tracks={tracks}
      certificates={listCertificates(session.id)}
      feedback={listFeedbackForStudent(session.id).slice(0, 3)}
      publishedProjects={listProjectsByStudent(session.id).filter((p) => p.published).length}
    />
  );
}
