import { requireSession } from "@/lib/auth/session";
import { LessonsLibrary } from "@/components/lessons/LessonsLibrary";
import { listAssignedLessons, listLessons, listSubmissionsForStudent } from "@/lib/data/queries";

export default async function LessonsPage() {
  const session = await requireSession();

  const lessons = listLessons();

  // Students see which lessons their class has been assigned, and where they got
  // to. Staff see the whole library with no per-student status.
  const isStudent = session.role === "student";
  const assignedIds = isStudent ? listAssignedLessons(session.id).map((l) => l.id) : [];
  const submissions = isStudent ? listSubmissionsForStudent(session.id) : [];

  const statuses = Object.fromEntries(
    lessons.map((l) => [l.id, submissions.find((s) => s.lesson_id === l.id)?.status ?? "not_started"]),
  ) as Record<string, "passed" | "in_progress" | "not_started">;

  return (
    <LessonsLibrary
      lessons={lessons}
      statuses={statuses}
      assignedIds={assignedIds}
      showStatus={isStudent}
    />
  );
}
