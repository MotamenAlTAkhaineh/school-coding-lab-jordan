import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { findQuiz, getLessonById } from "@/lib/data/queries";
import { submitQuiz } from "@/lib/data/actions";

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  await requireSession();
  const { id } = await params;

  const quiz = findQuiz(id);
  if (!quiz) notFound();

  const lesson = quiz.lesson_id ? getLessonById(quiz.lesson_id) : undefined;

  return (
    <QuizRunner
      quiz={quiz}
      lessonSlug={lesson?.slug ?? null}
      lessonIcon={lesson?.icon ?? "📝"}
      submitQuiz={submitQuiz}
    />
  );
}
