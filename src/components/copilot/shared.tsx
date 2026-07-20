"use client";

import { useState } from "react";
import { AlertCircle, Check, Copy, Loader2 } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";

/*
 * Pieces every copilot panel repeats: the pending state, the failure message,
 * and the plain-text output block.
 *
 * They live here rather than in components/ui because they encode one decision
 * that is specific to the AI surface — a null return from an action is a normal
 * outcome, not an exception. Every generator in this workspace can come back
 * empty (no API key, or output that failed validation), so the failure state is
 * a first-class part of each panel rather than an afterthought.
 */

/** Options the panels select over. Flattened on the server so the client never
 *  receives a store row (and therefore never a surname or an email). */
export interface ClassOption {
  id: string;
  name: string;
  gradeLevel: number;
}

export interface StudentOption {
  id: string;
  classId: string;
  name: string;
}

export interface LessonOption {
  id: string;
  position: number;
  titleAr: string;
  titleEn: string;
}

/** The AI calls take seconds, not milliseconds — say so, or it reads as broken. */
export function PendingNote({ show }: { show: boolean }) {
  const { t } = useI18n();
  if (!show) return null;

  return (
    <p className="flex items-center gap-2 text-sm text-violet-700">
      <Loader2 className="h-4 w-4 animate-spin" />
      {t("cp.c.patience")}
    </p>
  );
}

/**
 * The one failure message in the workspace. It names the missing environment
 * variable because the person most likely to hit this in a pilot is the teacher
 * sitting next to whoever can set it.
 */
export function AiFailure({ show }: { show: boolean }) {
  const { t } = useI18n();
  if (!show) return null;

  return (
    <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
      <div className="text-sm">
        <p className="font-semibold text-amber-900">{t("cp.c.failedTitle")}</p>
        <p className="mt-1 leading-relaxed text-amber-800">{t("cp.c.failedBody")}</p>
      </div>
    </div>
  );
}

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button onClick={copy} className={`btn-secondary text-sm ${className ?? ""}`}>
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? t("cp.c.copied") : t("cp.c.copy")}
    </button>
  );
}

/** Model prose. `dir="auto"` because the model answers in the language it was
 *  asked in, and line breaks are the only structure it has. */
export function AiText({ text }: { text: string }) {
  return (
    <div
      dir="auto"
      className="whitespace-pre-wrap rounded-xl border border-violet-100 bg-violet-50/50 p-4 text-sm leading-relaxed text-slate-700"
    >
      {text}
    </div>
  );
}

/** Code always renders LTR, whatever the interface language is doing. */
export function CodeBlock({ code }: { code: string }) {
  return (
    <pre
      dir="ltr"
      className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-4 text-left font-mono text-[13px] leading-relaxed text-slate-100"
    >
      <code>{code}</code>
    </pre>
  );
}

export function ClassSelect({
  id,
  classes,
  value,
  onChange,
}: {
  id: string;
  classes: ClassOption[];
  value: string;
  onChange: (id: string) => void;
}) {
  const { t } = useI18n();

  return (
    <div className="min-w-[200px] flex-1">
      <label className="label" htmlFor={id}>
        {t("cp.c.class")}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field" disabled={!classes.length}>
        {classes.length ? (
          classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))
        ) : (
          <option value="">{t("cp.c.noClasses")}</option>
        )}
      </select>
    </div>
  );
}

export function StudentSelect({
  id,
  students,
  value,
  onChange,
}: {
  id: string;
  students: StudentOption[];
  value: string;
  onChange: (id: string) => void;
}) {
  const { t } = useI18n();

  return (
    <div className="min-w-[200px] flex-1">
      <label className="label" htmlFor={id}>
        {t("cp.c.student")}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field"
        disabled={!students.length}
      >
        {students.length ? (
          students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))
        ) : (
          <option value="">{t("cp.c.noStudents")}</option>
        )}
      </select>
    </div>
  );
}
