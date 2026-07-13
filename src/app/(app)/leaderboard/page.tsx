import { requireSession } from "@/lib/auth/session";
import { LeaderboardView } from "@/components/leaderboard/LeaderboardView";
import { findStudentClass } from "@/lib/data/queries";
import { leaderboard } from "@/lib/data/analytics";

export default async function LeaderboardPage({
  searchParams,
}: {
  searchParams: Promise<{ scope?: string }>;
}) {
  const session = await requireSession();
  const { scope } = await searchParams;

  const klass = findStudentClass(session.id);

  const rows = leaderboard(session.school_id, {
    classId: scope === "class" && klass ? klass.id : undefined,
    gradeLevel: scope === "grade" && session.grade_level ? session.grade_level : undefined,
  });

  return (
    <LeaderboardView
      rows={rows.map((r) => ({
        rank: r.rank,
        studentId: r.student.id,
        name: r.student.first_name,
        avatar: r.student.avatar_emoji,
        points: r.points,
        badges: r.badgeCount,
        className: r.className,
      }))}
      currentUserId={session.id}
      scope={scope === "class" || scope === "grade" ? scope : "school"}
      canScopeClass={Boolean(klass)}
      canScopeGrade={Boolean(session.grade_level)}
    />
  );
}
