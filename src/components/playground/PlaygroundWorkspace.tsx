"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { FilePlus2, Play, RotateCcw, Save, Share2, Sparkles, Stethoscope, Trash2, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { CodeEditor } from "@/components/code/CodeEditor";
import { Preview } from "@/components/code/Preview";
import { PublishDialog } from "./PublishDialog";
import { PLAYGROUND_LANGUAGES, STARTERS } from "./starters";
import { cn } from "@/lib/utils";
import type { ExerciseLanguage, Lang, Snippet } from "@/types";

interface Props {
  snippets: Snippet[];
  saveSnippet: (
    snippetId: string | null,
    title: string,
    language: ExerciseLanguage,
    code: string,
  ) => Promise<{ id: string }>;
  deleteSnippet: (snippetId: string) => Promise<void>;
  publishProject: (formData: FormData) => Promise<{ ok: boolean; id?: string }>;
  requestErrorDiagnosis: (
    code: string,
    language: ExerciseLanguage,
    lang: Lang,
  ) => Promise<{ text: string; disabled: boolean }>;
}

type Diagnosis = { text: string; disabled: boolean };

/**
 * The free playground: the exercise workspace with the exercise taken out.
 *
 * Same editor, same sandboxed preview, same Run button — deliberately, so a
 * student who has done one lesson already knows how to use this screen. What's
 * removed is every judgement: no checklist, no pass/fail, no points.
 */
export function PlaygroundWorkspace({
  snippets,
  saveSnippet,
  deleteSnippet,
  publishProject,
  requestErrorDiagnosis,
}: Props) {
  const { t, lang } = useI18n();
  const router = useRouter();

  const [language, setLanguage] = useState<ExerciseLanguage>("html");

  /**
   * One draft per language rather than one shared buffer. Switching to Python to
   * see what it looks like and losing the HTML page you spent the period on is
   * the kind of small betrayal that stops a student from exploring again.
   */
  const [drafts, setDrafts] = useState<Record<ExerciseLanguage, string>>(STARTERS);
  const code = drafts[language];

  const [snippetId, setSnippetId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const [runKey, setRunKey] = useState(0);
  const [diagnosing, setDiagnosing] = useState(false);
  const [diagnosis, setDiagnosis] = useState<Diagnosis | null>(null);
  const [publishing, setPublishing] = useState(false);

  function edit(next: string) {
    setDrafts((current) => ({ ...current, [language]: next }));
    setDirty(true);
    setJustSaved(false);
  }

  function run() {
    setRunKey((k) => k + 1);
  }

  function switchLanguage(next: ExerciseLanguage) {
    if (next === language) return;

    setLanguage(next);

    // Detach from the open snippet. Each language has its own draft buffer, so
    // after switching, the editor is showing *different code* — and `save()`
    // writes whatever `snippetId` points at. Without this, loading an HTML
    // snippet, clicking Python to peek, then pressing Save overwrites the HTML
    // snippet with the Python starter. Losing a student's work to a curious
    // click is the one thing a playground must never do.
    setSnippetId(null);
    setTitle("");
    setDirty(false);
    setJustSaved(false);

    // The preview belongs to the code that produced it; keeping a stale HTML
    // render on screen under a Python heading would just be confusing.
    setRunKey(0);
    setDiagnosis(null);
  }

  function newFile() {
    setDrafts((current) => ({ ...current, [language]: STARTERS[language] }));
    setSnippetId(null);
    setTitle("");
    setDirty(false);
    setJustSaved(false);
    setRunKey(0);
    setDiagnosis(null);
  }

  function resetToStarter() {
    if (dirty && !window.confirm(t("playground.resetConfirm"))) return;
    setDrafts((current) => ({ ...current, [language]: STARTERS[language] }));
    setRunKey(0);
  }

  function load(snippet: Snippet) {
    setDrafts((current) => ({ ...current, [snippet.language]: snippet.code }));
    setLanguage(snippet.language);
    setSnippetId(snippet.id);
    setTitle(snippet.title);
    setDirty(false);
    setJustSaved(false);
    setRunKey(0);
    setDiagnosis(null);
  }

  // Saving is a button and never a timer: an autosaved playground quietly fills
  // a student's sidebar with thirty half-thoughts they never meant to keep.
  async function save() {
    setSaving(true);
    try {
      const result = await saveSnippet(snippetId, title, language, code);
      setSnippetId(result.id);
      setDirty(false);
      setJustSaved(true);
    } catch {
      // Leave the draft dirty and the button live. The student's code is still
      // in the editor, and a failed save that silently reports success is worse
      // than one they can simply press again.
    } finally {
      setSaving(false);
    }
    router.refresh();
  }

  async function remove(snippet: Snippet) {
    if (!window.confirm(t("playground.deleteConfirm", { title: snippet.title }))) return;
    await deleteSnippet(snippet.id);
    if (snippet.id === snippetId) {
      setSnippetId(null);
      setTitle("");
    }
    router.refresh();
  }

  async function askDoctor() {
    if (!code.trim()) {
      setDiagnosis({ text: t("playground.doctorEmpty"), disabled: true });
      return;
    }

    setDiagnosing(true);
    const result = await requestErrorDiagnosis(code, language, lang);
    setDiagnosis(result);
    setDiagnosing(false);
  }

  return (
    <div className="-mx-4 -my-6 flex h-[calc(100vh-61px)] flex-col lg:-mx-8 lg:-my-8">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-white px-4 py-2.5">
        <div>
          <h1 className="text-sm font-bold text-slate-900">{t("playground.title")}</h1>
          <p className="hidden text-xs text-slate-500 sm:block">{t("playground.subtitle")}</p>
        </div>

        <div className="ms-auto flex flex-wrap items-center gap-2">
          <button onClick={resetToStarter} className="btn-ghost p-2" title={t("playground.reset")}>
            <RotateCcw className="h-4 w-4" />
          </button>

          <button onClick={askDoctor} disabled={diagnosing} className="btn-ai" title={t("playground.doctor")}>
            <Stethoscope className="h-4 w-4" />
            <span className="hidden sm:inline">
              {diagnosing ? t("playground.doctorWorking") : t("playground.doctor")}
            </span>
          </button>

          <button onClick={() => setPublishing(true)} className="btn-secondary">
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">{t("playground.publish")}</span>
          </button>

          <button onClick={run} className="btn-primary">
            <Play className="h-4 w-4" />
            {t("playground.run")}
          </button>
        </div>
      </div>

      {/* Language switcher */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {t("playground.language")}
        </span>

        {PLAYGROUND_LANGUAGES.map((option) => (
          <button
            key={option}
            onClick={() => switchLanguage(option)}
            className={cn(
              "rounded-lg px-3 py-1 text-sm font-semibold transition",
              option === language
                ? "bg-brand-600 text-white shadow-lift"
                : "bg-white text-slate-600 hover:text-brand-700",
            )}
          >
            {t(`playground.lang.${option}`)}
          </button>
        ))}

        {/* Said out loud rather than hidden behind a spinner: a lab with no wifi
            deserves an honest sentence, not three minutes of hope. */}
        {language === "python" && (
          <p className="w-full text-xs leading-relaxed text-amber-700 lg:w-auto lg:flex-1 lg:text-end">
            ⚠️ {t("playground.pythonNote")}
          </p>
        )}
      </div>

      {/* Three panes, matching the exercise screen. */}
      <div className="grid min-h-0 flex-1 grid-rows-[auto_1fr_1fr] lg:grid-cols-[minmax(240px,1fr)_1.3fr_1fr] lg:grid-rows-1">
        {/* Saved snippets */}
        <aside className="flex min-h-0 flex-col border-e border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-4">
            <label className="label" htmlFor="pg-title">
              {t("playground.titleLabel")}
            </label>
            <input
              id="pg-title"
              className="field"
              value={title}
              maxLength={80}
              placeholder={t("playground.titlePlaceholder")}
              onChange={(e) => {
                setTitle(e.target.value);
                setJustSaved(false);
              }}
            />

            <div className="mt-3 flex items-center gap-2">
              <button onClick={save} disabled={saving} className="btn-primary flex-1">
                <Save className="h-4 w-4" />
                {saving ? t("playground.saving") : justSaved ? t("playground.saved") : t("playground.save")}
              </button>

              <button onClick={newFile} className="btn-secondary p-2.5" title={t("playground.new")}>
                <FilePlus2 className="h-4 w-4" />
              </button>
            </div>

            {dirty && <p className="mt-2 text-xs text-amber-600">{t("playground.unsaved")}</p>}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <h2 className="text-xs font-bold uppercase tracking-wide text-slate-400">
              {t("playground.mySnippets")}
            </h2>

            {snippets.length === 0 ? (
              <p className="mt-3 text-sm text-slate-400">{t("playground.empty")}</p>
            ) : (
              <ul className="mt-3 space-y-1.5">
                {snippets.map((snippet) => (
                  <li key={snippet.id} className="flex items-center gap-1">
                    <button
                      onClick={() => load(snippet)}
                      className={cn(
                        "min-w-0 flex-1 rounded-xl px-3 py-2 text-start text-sm transition",
                        snippet.id === snippetId
                          ? "bg-brand-50 font-semibold text-brand-700"
                          : "text-slate-600 hover:bg-slate-50",
                      )}
                    >
                      <span className="block truncate">{snippet.title}</span>
                      <span className="text-[11px] uppercase text-slate-400">{snippet.language}</span>
                    </button>

                    <button
                      onClick={() => remove(snippet)}
                      className="btn-ghost p-1.5 text-slate-400 hover:text-rose-600"
                      title={t("playground.delete")}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-6 rounded-xl bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-500">
              {t("playground.freeNote")}
            </p>
          </div>
        </aside>

        {/* Editor. Code is LTR whatever the interface language is. */}
        <section className="flex min-h-0 flex-col border-e border-slate-200 bg-slate-900" dir="ltr">
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
            <span className="text-xs font-medium text-slate-400">{t("playground.editor")}</span>
            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-400">
              {language}
            </span>
          </div>

          <div className="min-h-0 flex-1">
            <CodeEditor value={code} onChange={edit} language={language} />
          </div>
        </section>

        {/* Preview */}
        <section className="flex min-h-0 flex-col bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2">
            <span className="text-xs font-medium text-slate-400">{t("playground.preview")}</span>
          </div>

          <div className="min-h-0 flex-1 overflow-hidden" dir="ltr">
            <Preview code={code} language={language} runKey={runKey} />
          </div>

          {diagnosis ? (
            <DoctorPanel diagnosis={diagnosis} onDismiss={() => setDiagnosis(null)} />
          ) : (
            <p className="border-t border-slate-100 px-4 py-2 text-xs text-slate-400">
              {t("playground.doctorIntro")}
            </p>
          )}
        </section>
      </div>

      {publishing && (
        <PublishDialog
          code={code}
          language={language}
          snippetId={snippetId}
          suggestedTitle={title}
          publishProject={publishProject}
          onClose={() => setPublishing(false)}
        />
      )}
    </div>
  );
}

/**
 * A teacher who switched AI off meant off. That state is a plain, calm sentence
 * — not a red error — because nothing has gone wrong and the student did
 * nothing incorrect by asking.
 */
function DoctorPanel({ diagnosis, onDismiss }: { diagnosis: Diagnosis; onDismiss: () => void }) {
  const { t } = useI18n();

  return (
    <div
      className={cn(
        "max-h-56 overflow-y-auto border-t-2 p-4",
        diagnosis.disabled ? "border-slate-300 bg-slate-50" : "border-violet-400 bg-violet-50",
      )}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "flex items-center gap-1.5 text-xs font-bold",
              diagnosis.disabled ? "text-slate-500" : "text-violet-700",
            )}
          >
            {diagnosis.disabled ? (
              <Sparkles className="h-3.5 w-3.5" />
            ) : (
              <Stethoscope className="h-3.5 w-3.5" />
            )}
            {diagnosis.disabled ? t("playground.doctorPaused") : t("playground.doctorTitle")}
          </p>

          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-700">
            {diagnosis.text}
          </p>

          {!diagnosis.disabled && (
            <p className="mt-2 text-[11px] text-violet-500">{t("playground.doctorLogged")}</p>
          )}
        </div>

        <button onClick={onDismiss} className="btn-ghost p-1.5" aria-label={t("common.close")}>
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
