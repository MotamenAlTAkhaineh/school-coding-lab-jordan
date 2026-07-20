import { requireSession } from "@/lib/auth/session";
import { LessonsLibrary } from "@/components/lessons/LessonsLibrary";
import {
  isLessonUnlocked,
  listAssignedLessons,
  listLessonsFor,
  listSubmissionsForStudent,
} from "@/lib/data/queries";

export default async function LessonsPage() {
  const session = await requireSession();

  // The seeded curriculum plus anything this school's teachers authored.
  const lessons = listLessonsFor(session);

  // Students see which lessons their class has been assigned, and where they got
  // to. Staff see the whole library with no per-student status.
  const isStudent = session.role === "student";
  const assignedIds = isStudent ? listAssignedLessons(session.id).map((l) => l.id) : [];
  const submissions = isStudent ? listSubmissionsForStudent(session.id) : [];

  const statuses = Object.fromEntries(
    lessons.map((l) => [l.id, submissions.find((s) => s.lesson_id === l.id)?.status ?? "not_started"]),
  ) as Record<string, "passed" | "in_progress" | "not_started">;

  // Pacing is opt-in per class, so for most students this is an empty array and
  // the library behaves exactly as it always did.
  const lockedIds = isStudent
    ? lessons.filter((l) => !isLessonUnlocked(session.id, l.id)).map((l) => l.id)
    : [];

  return (
    <LessonsLibrary
      lessons={lessons}
      statuses={statuses}
      assignedIds={assignedIds}
      showStatus={isStudent}
      lockedIds={lockedIds}
    />
  );
}
