import { notFound, redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { getT } from "@/lib/i18n/server";
import {
  findProfile,
  findStudentClass,
  getLessonById,
  getSchool,
  listFeedbackForStudent,
  listProjectsByStudent,
  listStudentBadges,
  listSubmissionsForStudent,
} from "@/lib/data/queries";
import { studentProgress } from "@/lib/data/analytics";
import { getBadge } from "@/lib/seed/badges";
import { ParentDigest, type DigestLesson } from "@/components/certificates/ParentDigest";
import { formatDate } from "@/components/certificates/format";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export default async function ParentDigestPage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const session = await requireSession();
  const { lang } = await getT();
  const { studentId } = await params;

  // Staff of the same school, or the student looking at their own summary. A
  // parent has no account yet, so there is deliberately no third door in.
  if (session.role === "student" && session.id !== studentId) {
    redirect("/student");
  }

  const student = findProfile(studentId);
  if (!student || student.school_id !== session.school_id || student.role !== "student") notFound();

  const progress = studentProgress(studentId);
  if (!progress) notFound();

  const since = Date.now() - WEEK_MS;
  const lessonsThisWeek: DigestLesson[] = listSubmissionsForStudent(studentId)
    .filter((s) => s.status === "passed" && new Date(s.updated_at).getTime() >= since)
    .sort((a, b) => a.updated_at.localeCompare(b.updated_at))
    .map((s) => getLessonById(s.lesson_id))
    .filter((lesson): lesson is NonNullable<typeof lesson> => Boolean(lesson))
    .map((lesson) => ({
      id: lesson.id,
      icon: lesson.icon,
      titleAr: lesson.title_ar,
      titleEn: lesson.title_en,
      // The lesson description is already written for a reader who has never
      // programmed, so the parent digest reuses it instead of inventing a
      // second, drifting set of explanations.
      summaryAr: lesson.description_ar,
      summaryEn: lesson.description_en,
    }));

  const badges = listStudentBadges(studentId)
    .map((code) => getBadge(code))
    .filter((badge): badge is NonNullable<typeof badge> => Boolean(badge))
    .map((badge) => ({
      code: badge.code,
      icon: badge.icon,
      nameAr: badge.name_ar,
      nameEn: badge.name_en,
      descAr: badge.description_ar,
      descEn: badge.description_en,
    }));

  return (
    <ParentDigest
      data={{
        firstName: student.first_name,
        avatar: student.avatar_emoji,
        className: findStudentClass(studentId)?.name ?? null,
        schoolName: lang === "ar" ? getSchool().name_ar : getSchool().name_en,
        gradeLevel: student.grade_level,
        percent: progress.percent,
        points: progress.points,
        streakDays: student.streak_days,
        quizAverage: progress.avgQuizPercent,
        lessonsThisWeek,
        badges,
        projects: listProjectsByStudent(studentId)
          .filter((p) => p.published)
          .slice(0, 4)
          .map((p) => ({ id: p.id, title: p.title, description: p.description })),
        // Four is what fits on one sheet under everything else; a parent who
        // needs the full history should be talking to the teacher, not reading.
        feedback: listFeedbackForStudent(studentId)
          .slice(0, 4)
          .map((f) => ({
            id: f.id,
            teacherName: f.teacherName,
            body: f.body,
            lessonTitleAr: f.lessonTitleAr,
            lessonTitleEn: f.lessonTitleEn,
            dateLabel: formatDate(f.created_at, lang),
          })),
      }}
    />
  );
}
