"use client";

import { useState } from "react";
import { BookOpen, FileQuestion, Trophy } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { PageHeader, PlaceholderNote } from "@/components/ui";
import type { ClassOption } from "@/components/copilot/shared";
import { LessonPanel } from "./LessonPanel";
import { QuizPanel } from "./QuizPanel";
import { CompetitionPanel } from "./CompetitionPanel";
import type { CompetitionDraftView, LessonDraftView, QuizDraftView } from "@/lib/data/actions-v05";
import type { Lang } from "@/types";

type Tool = "lesson" | "quiz" | "competition";

const TOOLS: { id: Tool; icon: React.ReactNode }[] = [
  { id: "lesson", icon: <BookOpen className="h-[18px] w-[18px]" /> },
  { id: "quiz", icon: <FileQuestion className="h-[18px] w-[18px]" /> },
  { id: "competition", icon: <Trophy className="h-[18px] w-[18px]" /> },
];

/**
 * The same rail as the copilot, deliberately: the studio is its sibling, and a
 * teacher who has learned one navigation should not have to learn a second.
 *
 * Panels unmount on switch. That is what we want here — a generated draft is
 * tied to the brief that produced it, and a lesson draft sitting behind a tab
 * while the teacher publishes a quiz is a confusion worth paying a regeneration
 * to avoid.
 */
export function StudioWorkspace({
  classes,
  defaultGrade,
  generateLessonDraft,
  publishLessonDraft,
  discardLessonDraft,
  generateQuizForClass,
  generateCompetitionForSchool,
}: {
  classes: ClassOption[];
  defaultGrade: number;
  generateLessonDraft: (formData: FormData, lang: Lang) => Promise<LessonDraftView | null>;
  publishLessonDraft: (classId: string) => Promise<{ ok: boolean; slug?: string }>;
  discardLessonDraft: () => Promise<void>;
  generateQuizForClass: (formData: FormData, classId: string, lang: Lang) => Promise<QuizDraftView | null>;
  generateCompetitionForSchool: (
    formData: FormData,
    days: number,
    lang: Lang,
  ) => Promise<CompetitionDraftView | null>;
}) {
  const { t } = useI18n();
  const [tool, setTool] = useState<Tool>("lesson");

  return (
    <div>
      <PageHeader title={t("st.page.title")} subtitle={t("st.page.subtitle")} />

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
                <span className={`mt-0.5 shrink-0 ${active ? "text-violet-600" : "text-slate-400"}`}>
                  {item.icon}
                </span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-sm font-semibold lg:whitespace-normal">
                    {t(`st.tab.${item.id}`)}
                  </span>
                  <span className="mt-0.5 hidden text-xs text-slate-500 lg:block">{t(`st.tab.${item.id}.hint`)}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="min-w-0">
          {/* Only the quiz strictly needs a class — a lesson can go school-wide
              and a competition always does. Say it where it bites. */}
          {!classes.length && tool === "quiz" && <PlaceholderNote>{t("st.page.noClasses")}</PlaceholderNote>}

          {tool === "lesson" && (
            <LessonPanel
              classes={classes}
              defaultGrade={defaultGrade}
              generate={generateLessonDraft}
              publish={publishLessonDraft}
              discard={discardLessonDraft}
            />
          )}

          {tool === "quiz" && (
            <QuizPanel classes={classes} defaultGrade={defaultGrade} generate={generateQuizForClass} />
          )}

          {tool === "competition" && (
            <CompetitionPanel defaultGrade={defaultGrade} generate={generateCompetitionForSchool} />
          )}
        </div>
      </div>
    </div>
  );
}
