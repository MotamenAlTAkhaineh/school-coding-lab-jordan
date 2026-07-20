"use client";

import { useEffect, useState } from "react";
import { FileUp, Info, Loader2, Paperclip, ShieldCheck, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { CodeBlock } from "@/components/copilot/shared";

/*
 * The parts all three generators share: one brief (title, topic, grade, file),
 * one pending state, one verification receipt, one rendering of a question.
 *
 * The three server actions deliberately read the *same* FormData fields, so the
 * brief is modelled once here and each panel only adds its own destination —
 * a class, or a number of days.
 */

/**
 * Mirrors `SUPPORTED_UPLOAD_TYPES` in lib/ai/claude.ts, duplicated rather than
 * imported: that module pulls in the Anthropic SDK, which has no business in a
 * client bundle just so a dropzone can validate a MIME type.
 */
const ACCEPTED_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "text/plain",
  "text/markdown",
];

/** The `accept` attribute, extensions included — some phones report an empty
 *  MIME type for a camera photo and only the extension identifies it. */
const ACCEPT_ATTR = `${ACCEPTED_TYPES.join(",")},.md,.txt`;

/** 8 MB, the same ceiling the server enforces. Checked here too so a teacher on
 *  a school connection is told in a moment rather than after a 40-second wait
 *  that ends in a generic failure. */
const MAX_BYTES = 8 * 1024 * 1024;

export const GRADES = [5, 6, 7, 8, 9, 10];

export interface BriefState {
  title: string;
  topic: string;
  grade: number;
  file: File | null;
}

/** Clamped to 5–10: a teacher's class may sit outside the range the studio's
 *  grade profiles cover, and a select with no matching option silently reports
 *  a grade nobody chose. */
export function emptyBrief(grade: number): BriefState {
  return { title: "", topic: "", grade: Math.max(5, Math.min(10, Math.round(grade))), file: null };
}

/** At least one of topic/file — the actions return null without either, and a
 *  null after 40 seconds is a much worse way to learn that. */
export function briefReady(brief: BriefState): boolean {
  return Boolean(brief.topic.trim() || brief.file);
}

/** The exact field names every studio action reads. */
export function briefFormData(brief: BriefState): FormData {
  const form = new FormData();
  form.set("title", brief.title.trim());
  form.set("topic", brief.topic.trim());
  form.set("grade_level", String(brief.grade));
  if (brief.file) form.set("file", brief.file);
  return form;
}

function acceptable(file: File): "ok" | "type" | "size" {
  const name = file.name.toLowerCase();
  const byExtension = name.endsWith(".md") || name.endsWith(".txt");
  if (!ACCEPTED_TYPES.includes(file.type) && !byExtension) return "type";
  if (file.size > MAX_BYTES) return "size";
  return "ok";
}

/** Sizes stay LTR and in Latin digits: "1.4 MB" reversed is unreadable. */
function formatSize(bytes: number): string {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Renders the one **bold** span our upload copy uses — the phone-photo line is
 *  the sentence that has to survive skim-reading. */
function Emphasised({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-slate-700">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function FileField({
  file,
  onChange,
  inputId,
}: {
  file: File | null;
  onChange: (file: File | null) => void;
  inputId: string;
}) {
  const { t } = useI18n();
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<"type" | "size" | null>(null);

  function accept(candidate: File | null | undefined) {
    if (!candidate) return;
    const verdict = acceptable(candidate);
    if (verdict !== "ok") {
      setError(verdict);
      onChange(null);
      return;
    }
    setError(null);
    onChange(candidate);
  }

  return (
    <div>
      <label className="label" htmlFor={inputId}>
        {t("st.up.label")}
      </label>
      <p className="mb-2 text-xs leading-relaxed text-slate-500">
        <Emphasised text={t("st.up.help")} />
      </p>

      {file ? (
        <div className="flex items-center gap-3 rounded-xl border border-brand-200 bg-brand-50/60 p-3">
          <Paperclip className="h-4 w-4 shrink-0 text-brand-600" />
          <span className="min-w-0 flex-1">
            <span dir="auto" className="block truncate text-sm font-medium text-slate-800">
              {file.name}
            </span>
            <span dir="ltr" className="block text-xs text-slate-500">
              {formatSize(file.size)}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              setError(null);
              onChange(null);
            }}
            aria-label={t("st.up.remove")}
            title={t("st.up.remove")}
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white hover:text-rose-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            accept(e.dataTransfer.files?.[0]);
          }}
          className={`flex flex-col items-center gap-2 rounded-xl border-2 border-dashed p-5 text-center transition ${
            dragging ? "border-brand-400 bg-brand-50" : "border-slate-200 bg-slate-50/60"
          }`}
        >
          <FileUp className={`h-6 w-6 ${dragging ? "text-brand-600" : "text-slate-400"}`} />
          <p className="text-sm text-slate-600">{dragging ? t("st.up.dropping") : t("st.up.drop")}</p>
          <p className="text-xs text-slate-400">{t("st.up.or")}</p>
          <label htmlFor={inputId} className="btn-secondary cursor-pointer text-sm">
            {t("st.up.browse")}
          </label>
          <input
            id={inputId}
            type="file"
            accept={ACCEPT_ATTR}
            className="sr-only"
            onChange={(e) => accept(e.target.files?.[0])}
          />
        </div>
      )}

      <p className="mt-2 text-xs text-slate-400">{t("st.up.types")}</p>

      {error && (
        <p className="mt-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs leading-relaxed text-rose-700">
          {t(error === "type" ? "st.up.badType" : "st.up.tooBig")}
        </p>
      )}
    </div>
  );
}

/**
 * Title + topic + grade + file: the whole brief, identical across the three
 * generators because the actions read identical fields.
 */
export function BriefFields({
  idPrefix,
  brief,
  onChange,
  showTitle = true,
}: {
  idPrefix: string;
  brief: BriefState;
  onChange: (next: BriefState) => void;
  showTitle?: boolean;
}) {
  const { t } = useI18n();

  return (
    <div className="space-y-4">
      {showTitle && (
        <div>
          <label className="label" htmlFor={`${idPrefix}_title`}>
            {t("st.brief.title")}
          </label>
          <input
            id={`${idPrefix}_title`}
            value={brief.title}
            onChange={(e) => onChange({ ...brief, title: e.target.value })}
            maxLength={120}
            placeholder={t("st.brief.titlePlaceholder")}
            className="field"
          />
          <p className="mt-1 text-xs text-slate-400">{t("st.brief.titleNote")}</p>
        </div>
      )}

      <div>
        <label className="label" htmlFor={`${idPrefix}_topic`}>
          {t("st.brief.topic")}
        </label>
        <textarea
          id={`${idPrefix}_topic`}
          value={brief.topic}
          onChange={(e) => onChange({ ...brief, topic: e.target.value })}
          rows={3}
          maxLength={800}
          placeholder={t("st.brief.topicPlaceholder")}
          className="field resize-y"
        />
        <p className="mt-1 text-xs text-slate-400">{t("st.brief.topicOptional")}</p>
      </div>

      <FileField
        inputId={`${idPrefix}_file`}
        file={brief.file}
        onChange={(file) => onChange({ ...brief, file })}
      />

      <div>
        <label className="label" htmlFor={`${idPrefix}_grade`}>
          {t("st.brief.grade")}
        </label>
        <div className="flex flex-wrap items-start gap-3">
          <div className="w-28">
            {/* A grade is a number: LTR even on an RTL page. */}
            <select
              id={`${idPrefix}_grade`}
              dir="ltr"
              value={brief.grade}
              onChange={(e) => onChange({ ...brief, grade: Number(e.target.value) })}
              className="field text-left"
            >
              {GRADES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          {/* Showing what the grade actually changes, because it changes a lot:
              the same topic at grade 5 and grade 10 produces two different
              lessons, and a teacher should be able to see that before they
              wonder why. */}
          <p className="min-w-[200px] flex-1 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
            {t(`st.grade.${brief.grade}`)}
          </p>
        </div>
        <p className="mt-2 text-xs text-slate-400">{t("st.brief.gradeWhy")}</p>
      </div>
    </div>
  );
}

/**
 * The pending state, with a running second count.
 *
 * These calls take 20–60 seconds — long enough that a static spinner reads as a
 * hung page. A number that keeps moving is the cheapest possible proof that
 * something is still happening.
 */
export function StudioPending({ show }: { show: boolean }) {
  const { t } = useI18n();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!show) {
      setSeconds(0);
      return;
    }
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [show]);

  if (!show) return null;

  return (
    <div className="rounded-xl border border-violet-100 bg-violet-50/60 p-4">
      <p className="flex items-center gap-2 text-sm font-medium text-violet-800">
        <Loader2 className="h-4 w-4 animate-spin" />
        {t("st.c.pending")}
      </p>
      <p dir="ltr" className="mt-1 text-start text-xs text-violet-600">
        {t("st.c.elapsed", { seconds })}
      </p>
      {seconds >= 25 && <p className="mt-1 text-xs text-violet-600">{t("st.c.stillWorking")}</p>}
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-violet-100">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-violet-400" />
      </div>
    </div>
  );
}

/** A short line of guidance that is not an error — used for the "nothing is
 *  published yet" and "this publishes immediately" warnings. */
export function Notice({ tone, children }: { tone: "info" | "warn"; children: React.ReactNode }) {
  const tones =
    tone === "warn"
      ? "border-amber-200 bg-amber-50 text-amber-900"
      : "border-brand-200 bg-brand-50/60 text-brand-900";

  return (
    <p className={`flex gap-2 rounded-xl border p-3 text-xs leading-relaxed ${tones}`}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 opacity-70" />
      <span>{children}</span>
    </p>
  );
}

/**
 * The verification receipt, shared by the lesson and competition panels.
 *
 * It renders even when nothing was rejected, because the message a teacher
 * needs is "we checked", not "there were no problems".
 */
export function VerificationPanel({ rejected }: { rejected: string[] }) {
  const { t } = useI18n();

  if (!rejected.length) {
    return (
      <div className="rounded-xl bg-emerald-50 p-3">
        <p className="flex items-start gap-2 text-xs font-medium leading-relaxed text-emerald-800">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
          {t("st.v.none")}
        </p>
        <p className="mt-1.5 ps-6 text-xs leading-relaxed text-emerald-700/80">{t("st.v.why")}</p>
      </div>
    );
  }

  return (
    <section className="rounded-xl bg-slate-50 p-4">
      <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <ShieldCheck className="h-4 w-4 text-slate-500" />
        {t("st.v.rejected", { count: rejected.length })}
      </h4>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{t("st.v.why")}</p>
      <ul className="mt-3 space-y-1.5">
        {rejected.map((reason, i) => (
          <li key={i} dir="auto" className="border-s-2 border-slate-300 ps-3 text-xs text-slate-600">
            {reason}
          </li>
        ))}
      </ul>
    </section>
  );
}

export interface StudioQuestion {
  promptAr: string;
  optionsAr: string[];
  correctIndex: number;
  explanationAr: string;
}

/** Questions rendered to be *checked*: the right answer is marked, and the
 *  explanation is shown, because an unreviewed generated quiz is a liability. */
export function QuestionList({ questions }: { questions: StudioQuestion[] }) {
  const { t } = useI18n();

  return (
    <ol className="space-y-3">
      {questions.map((question, i) => (
        <li key={i} className="rounded-xl border border-slate-200 p-4">
          <p dir="auto" className="text-sm font-medium text-slate-800">
            <span className="me-1.5 text-slate-400">{i + 1}.</span>
            {question.promptAr}
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {question.optionsAr.map((option, j) => {
              const correct = j === question.correctIndex;
              return (
                <li
                  key={j}
                  dir="auto"
                  className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm ${
                    correct ? "bg-emerald-50 font-medium text-emerald-800" : "bg-slate-50 text-slate-600"
                  }`}
                >
                  <span>{option}</span>
                  {correct && (
                    <span className="chip bg-emerald-100 text-[11px] text-emerald-700">{t("st.ls.correct")}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <p dir="auto" className="mt-2 text-xs leading-relaxed text-slate-500">
            <span className="font-semibold">{t("st.ls.explanation")}</span> {question.explanationAr}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** Re-exported so the panels import their code block from one place. */
export { CodeBlock };
