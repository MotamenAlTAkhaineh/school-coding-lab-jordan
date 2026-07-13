"use client";

import { useI18n } from "@/lib/i18n/client";
import { PREVIEW_SANDBOX, buildPreviewDocument } from "@/lib/exercise/preview";
import type { ExerciseLanguage } from "@/types";

/**
 * Live preview of the student's code.
 *
 * `srcDoc` is only refreshed when the student presses "Run" (the parent bumps
 * `runKey`), not on every keystroke — a half-typed tag rendering itself is
 * distracting, and pressing Run is the moment a beginner learns that code has to
 * be *executed*.
 */
export function Preview({
  code,
  language,
  runKey,
}: {
  code: string;
  language: ExerciseLanguage;
  runKey: number;
}) {
  const { t } = useI18n();

  if (runKey === 0) {
    return (
      <div className="flex h-full items-center justify-center bg-white p-6 text-center">
        <p className="text-sm text-slate-400">{t("ex.runFirst")}</p>
      </div>
    );
  }

  return (
    <iframe
      // Remounting on each run gives us a clean document with no leftover state.
      key={runKey}
      title="preview"
      sandbox={PREVIEW_SANDBOX}
      srcDoc={buildPreviewDocument(code, language)}
      className="h-full w-full border-0 bg-white"
    />
  );
}
