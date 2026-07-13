import { requireSession } from "@/lib/auth/session";
import { CompetitionsList } from "@/components/competitions/CompetitionsList";
import { listCompetitions, listCompetitionEntries } from "@/lib/data/queries";
import { createCompetition } from "@/lib/data/actions";

export default async function CompetitionsPage() {
  const session = await requireSession();

  const competitions = listCompetitions(session.school_id).map((c) => {
    const entries = listCompetitionEntries(c.id);
    return {
      competition: c,
      participants: entries.length,
      joined: entries.some((e) => e.student_id === session.id),
    };
  });

  return (
    <CompetitionsList
      items={competitions}
      canCreate={session.role !== "student"}
      createCompetition={createCompetition}
    />
  );
}
