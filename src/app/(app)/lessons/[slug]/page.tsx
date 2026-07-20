import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { LessonDetail } from "@/components/lessons/LessonDetail";
import {
  findLessonAnywhere,
  findSubmission,
  isLessonUnlocked,
  listLessonsFor,
} from "@/lib/data/queries";
import { requestCodeExplanation } from "@/lib/data/actions";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const session = await requireSession();
  const { slug } = await params;

  const lesson = findLessonAnywhere(slug, session);
  if (!lesson) notFound();

  // The library greys locked lessons out, but the lock has to hold here too —
  // otherwise pacing is a UI suggestion a student defeats by typing a URL.
  if (session.role === "student" && !isLessonUnlocked(session.id, lesson.id)) notFound();

  const all = listLessonsFor(session);
  const index = all.findIndex((l) => l.id === lesson.id);
  const next = all[index + 1] ?? null;

  const submission = session.role === "student" ? findSubmission(session.id, lesson.id) : undefined;

  return (
    <LessonDetail
      lesson={lesson}
      status={submission?.status ?? "not_started"}
      nextSlug={next?.slug ?? null}
      nextTitleAr={next?.title_ar ?? null}
      nextTitleEn={next?.title_en ?? null}
      explainCode={requestCodeExplanation}
    />
  );
}
