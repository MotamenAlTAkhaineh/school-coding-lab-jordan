"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Lock, LockOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Lesson } from "@/types";

export function LessonGatingPanel({
  classId,
  enabled,
  lessons,
  unlockedLessonIds,
  toggleGating,
  setUnlocked,
}: {
  classId: string;
  enabled: boolean;
  lessons: Lesson[];
  unlockedLessonIds: string[];
  toggleGating: (classId: string, enabled: boolean) => Promise<void>;
  setUnlocked: (classId: string, lessonId: string, unlocked: boolean) => Promise<void>;
}) {
  const { t, pick } = useI18n();
  const router = useRouter();
  const [on, setOn] = useState(enabled);
  const [open, setOpen] = useState<string[]>(unlockedLessonIds);
  const [pending, startTransition] = useTransition();

  function flipGating() {
    const next = !on;
    setOn(next);
    startTransition(async () => {
      await toggleGating(classId, next);
      router.refresh();
    });
  }

  function flipLesson(lessonId: string) {
    const next = !open.includes(lessonId);
    setOpen((prev) => (next ? [...prev, lessonId] : prev.filter((id) => id !== lessonId)));
    startTransition(async () => {
      await setUnlocked(classId, lessonId, next);
      router.refresh();
    });
  }

  return (
    <Card>
      <CardHeader
        title={t("tt.gate.title")}
        subtitle={t("tt.gate.subtitle")}
        icon={<Lock className="h-[18px] w-[18px]" />}
        action={
          on ? <Chip tone="brand">{t("tt.gate.count", { open: open.length, total: lessons.length })}</Chip> : undefined
        }
      />

      <div className="space-y-4">
        <button
          onClick={flipGating}
          disabled={pending}
          className={cn(
            "btn w-full justify-between border sm:w-auto sm:justify-start sm:gap-3",
            on
              ? "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
              : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100",
          )}
        >
          <span className="flex items-center gap-2">
            {on ? <Lock className="h-4 w-4" /> : <LockOpen className="h-4 w-4" />}
            {t("tt.gate.switch")}
          </span>
          <span className="font-bold">{on ? t("tt.gate.on") : t("tt.gate.off")}</span>
        </button>

        {/* The off state is the one a teacher has to understand *before*
            touching the switch, so it gets a sentence rather than a silence. */}
        <p
          className={cn(
            "rounded-xl px-3 py-2 text-xs leading-relaxed",
            on ? "bg-amber-50 text-amber-800" : "bg-slate-50 text-slate-500",
          )}
        >
          {on ? t("tt.gate.onExplain") : t("tt.gate.offExplain")}
        </p>

        {on && (
          <ul className="space-y-2">
            {lessons.map((l) => {
              const unlocked = open.includes(l.id);
              return (
                <li
                  key={l.id}
                  className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-slate-800">
                      {l.position}. {pick(l.title_ar, l.title_en)}
                    </span>
                  </span>

                  <Chip tone={unlocked ? "emerald" : "slate"}>
                    {unlocked ? t("tt.gate.unlocked") : t("tt.gate.locked")}
                  </Chip>

                  <button
                    onClick={() => flipLesson(l.id)}
                    disabled={pending}
                    className={cn("btn border text-xs", unlocked
                      ? "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100")}
                  >
                    {unlocked ? <Lock className="h-3.5 w-3.5" /> : <LockOpen className="h-3.5 w-3.5" />}
                    {unlocked ? t("tt.gate.lockAction") : t("tt.gate.unlockAction")}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Card>
  );
}
