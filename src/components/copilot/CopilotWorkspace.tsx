"use client";

import { useState } from "react";
import { BarChart3, Mail, Stethoscope, Swords, Wand2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { PageHeader, PlaceholderNote } from "@/components/ui";
import { ExercisePanel } from "./ExercisePanel";
import { ChallengePanel } from "./ChallengePanel";
import { InsightsPanel } from "./InsightsPanel";
import { DiagnosisPanel } from "./DiagnosisPanel";
import { ParentMessagePanel } from "./ParentMessagePanel";
import type { ClassOption, LessonOption, StudentOption } from "./shared";
import type { GeneratedExerciseView } from "@/lib/data/actions-v04";
import type { ChallengeKind, Lang } from "@/types";

type Tool = "exercise" | "challenge" | "insights" | "diagnosis" | "parent";

const TOOLS: { id: Tool; icon: React.ReactNode }[] = [
  { id: "exercise", icon: <Wand2 className="h-[18px] w-[18px]" /> },
  { id: "challenge", icon: <Swords className="h-[18px] w-[18px]" /> },
  { id: "insights", icon: <BarChart3 className="h-[18px] w-[18px]" /> },
  { id: "diagnosis", icon: <Stethoscope className="h-[18px] w-[18px]" /> },
  { id: "parent", icon: <Mail className="h-[18px] w-[18px]" /> },
];

/**
 * A persistent rail rather than tabs: five tools, each one click away, and the
 * rail keeps naming the other four so a teacher who came for one thing learns
 * the workspace has the rest. Panel state is kept per-panel and unmounts on
 * switch — a stale draft reappearing next to a different class would be worse
 * than regenerating it.
 */
export function CopilotWorkspace({
  classes,
  students,
  lessons,
  defaultGrade,
  generateExerciseDraft,
  generateChallengeForClass,
  requestClassInsights,
  requestStudentDiagnosis,
  requestParentMessage,
}: {
  classes: ClassOption[];
  students: StudentOption[];
  lessons: LessonOption[];
  defaultGrade: number;
  generateExerciseDraft: (brief: string, gradeLevel: number, lang: Lang) => Promise<GeneratedExerciseView | null>;
  generateChallengeForClass: (
    lessonId: string,
    kind: ChallengeKind,
    classId: string,
    lang: Lang,
  ) => Promise<{ ok: boolean; title?: string }>;
  requestClassInsights: (classId: string, lang: Lang) => Promise<string | null>;
  requestStudentDiagnosis: (studentId: string, lang: Lang) => Promise<string | null>;
  requestParentMessage: (studentId: string, lang: Lang) => Promise<string | null>;
}) {
  const { t } = useI18n();
  const [tool, setTool] = useState<Tool>("exercise");

  return (
    <div>
      <PageHeader title={t("cp.page.title")} subtitle={t("cp.page.subtitle")} />

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <nav className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {TOOLS.map((item) => {
            const active = item.id === tool;
            return (
              <button
                key={item.id}
                onClick={() => setTool(item.id)}
                aria-current={active ? "page" : undefined}
                className={`flex shrink-0 items-start gap-3 rounded-xl border p-3 text-start transition lg:shrink ${
                  active
                    ? "border-violet-200 bg-violet-50 text-violet-800"
                    : "border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-700"
                }`}
              >
                <span className={`mt-0.5 shrink-0 ${active ? "text-violet-600" : "text-slate-400"}`}>{item.icon}</span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-sm font-semibold lg:whitespace-normal">
                    {t(`cp.tab.${item.id}`)}
                  </span>
                  <span className="mt-0.5 hidden text-xs text-slate-500 lg:block">{t(`cp.tab.${item.id}.hint`)}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="min-w-0">
          {/* Four of the five tools need a class to point at. Say it once, here,
              instead of leaving four empty dropdowns to explain themselves. */}
          {!classes.length && tool !== "exercise" && (
            <PlaceholderNote>{t("cp.page.noClasses")}</PlaceholderNote>
          )}

          {tool === "exercise" && <ExercisePanel defaultGrade={defaultGrade} generate={generateExerciseDraft} />}

          {tool === "challenge" && (
            <ChallengePanel classes={classes} lessons={lessons} generate={generateChallengeForClass} />
          )}

          {tool === "insights" && <InsightsPanel classes={classes} request={requestClassInsights} />}

          {tool === "diagnosis" && (
            <DiagnosisPanel classes={classes} students={students} request={requestStudentDiagnosis} />
          )}

          {tool === "parent" && (
            <ParentMessagePanel classes={classes} students={students} request={requestParentMessage} />
          )}
        </div>
      </div>
    </div>
  );
}
