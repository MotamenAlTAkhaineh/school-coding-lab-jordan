import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { findLessonByIdAnywhere, findQuiz, quizVisibleTo } from "@/lib/data/queries";
import { submitQuiz } from "@/lib/data/actions";

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireSession();
  const { id } = await params;

  // A quiz carries its own answer key and explanations, and the runner needs
  // them to grade instantly. That makes the access check here load-bearing: a
  // teacher-created class quiz must not be readable by a student in another
  // class — let alone another school — who simply has the id.
  const quiz = findQuiz(id);
  if (!quiz || !quizVisibleTo(quiz, session)) notFound();

  const lesson = quiz.lesson_id ? findLessonByIdAnywhere(quiz.lesson_id, session) : undefined;

  return (
    <QuizRunner
      quiz={quiz}
      lessonSlug={lesson?.slug ?? null}
      lessonIcon={lesson?.icon ?? "📝"}
      submitQuiz={submitQuiz}
    />
  );
}
