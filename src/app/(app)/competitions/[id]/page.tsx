import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { CompetitionDetail } from "@/components/competitions/CompetitionDetail";
import { findCompetition, findCompetitionEntry, findProfile, listCompetitionEntries } from "@/lib/data/queries";
import { joinCompetition, submitCompetitionEntry } from "@/lib/data/actions";

export default async function CompetitionPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireSession();
  const { id } = await params;

  const competition = findCompetition(id);
  if (!competition) notFound();

  const entries = listCompetitionEntries(id);
  const mine = findCompetitionEntry(id, session.id);

  // Only submitted entries appear on the board — joining isn't a score.
  const board = entries
    .filter((e) => e.submitted_at)
    .map((e, i) => {
      const profile = findProfile(e.student_id);
      return {
        rank: i + 1,
        studentId: e.student_id,
        name: profile?.first_name ?? "—",
        avatar: profile?.avatar_emoji ?? "🙂",
        points: e.points,
        passed: e.passed,
        submittedAt: e.submitted_at,
      };
    });

  return (
    <CompetitionDetail
      competition={competition}
      board={board}
      currentUserId={session.id}
      isStudent={session.role === "student"}
      myEntry={
        mine
          ? { code: mine.code, points: mine.points, passed: mine.passed, submittedAt: mine.submitted_at }
          : null
      }
      joinCompetition={joinCompetition}
      submitEntry={submitCompetitionEntry}
    />
  );
}
