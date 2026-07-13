import { requireRole } from "@/lib/auth/session";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { getSchool } from "@/lib/data/queries";
import { schoolClassStats, schoolStats, topStudents } from "@/lib/data/analytics";

export default async function AdminPage() {
  const session = await requireRole("admin");

  return (
    <AdminDashboard
      school={getSchool()}
      stats={schoolStats(session.school_id)}
      classes={schoolClassStats(session.school_id)}
      top={topStudents(session.school_id, 5).map((r) => ({
        rank: r.rank,
        name: r.student.first_name,
        avatar: r.student.avatar_emoji,
        points: r.points,
        badges: r.badgeCount,
        className: r.className,
      }))}
    />
  );
}
