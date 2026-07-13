import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { LessonDetail } from "@/components/lessons/LessonDetail";
import { findLesson, findSubmission, listLessons } from "@/lib/data/queries";
import { requestCodeExplanation } from "@/lib/data/actions";

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const session = await requireSession();
  const { slug } = await params;

  const lesson = findLesson(slug);
  if (!lesson) notFound();

  const all = listLessons();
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
