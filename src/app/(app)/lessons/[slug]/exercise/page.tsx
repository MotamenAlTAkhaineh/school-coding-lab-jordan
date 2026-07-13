import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { ExerciseWorkspace } from "@/components/code/ExerciseWorkspace";
import { findLesson, findStudentClass, findSubmission, listLessons } from "@/lib/data/queries";
import { checkAnswer, requestHint } from "@/lib/data/actions";

export default async function ExercisePage({ params }: { params: Promise<{ slug: string }> }) {
  const session = await requireSession();
  const { slug } = await params;

  const lesson = findLesson(slug);
  if (!lesson?.exercise) notFound();

  const all = listLessons();
  const index = all.findIndex((l) => l.id === lesson.id);

  // Resume from the student's last attempt rather than wiping their work.
  const submission = session.role === "student" ? findSubmission(session.id, lesson.id) : undefined;

  // The AI hint button is off entirely if the teacher disabled it for this class.
  const klass = findStudentClass(session.id);
  const aiHintsEnabled = klass ? klass.ai_hints_enabled : true;

  return (
    <ExerciseWorkspace
      lessonSlug={lesson.slug}
      lessonTitleAr={lesson.title_ar}
      lessonTitleEn={lesson.title_en}
      exercise={lesson.exercise}
      initialCode={submission?.code || lesson.exercise.starter_code}
      aiHintsEnabled={aiHintsEnabled}
      nextSlug={all[index + 1]?.slug ?? null}
      checkAnswer={checkAnswer}
      requestHint={requestHint}
    />
  );
}
