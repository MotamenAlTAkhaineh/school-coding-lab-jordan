"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import type { ExerciseLanguage } from "@/types";

// CodeMirror touches `document` on import, so it can't be server-rendered.
const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-slate-900" />,
});

export function CodeEditor({
  value,
  onChange,
  language,
  readOnly = false,
}: {
  value: string;
  onChange: (value: string) => void;
  language: ExerciseLanguage;
  readOnly?: boolean;
}) {
  const extensions = useMemo(() => {
    switch (language) {
      case "javascript":
        return [javascript()];
      case "python":
        // Python mode also gives us indentation-aware editing, which matters
        // more here than highlighting: indentation *is* the syntax, and it's
        // the single thing beginners get wrong most often.
        return [python()];
      case "css":
        return [css()];
      default:
        // HTML mode also highlights the <style> and <script> blocks inside it,
        // which is what our CSS lessons actually author.
        return [html()];
    }
  }, [language]);

  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      extensions={extensions}
      readOnly={readOnly}
      height="100%"
      theme="dark"
      basicSetup={{
        lineNumbers: true,
        foldGutter: false,
        autocompletion: true,
        highlightActiveLine: true,
        bracketMatching: true,
        closeBrackets: true,
      }}
      className="h-full text-start"
    />
  );
}
