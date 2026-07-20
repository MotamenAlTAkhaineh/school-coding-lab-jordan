"use client";

import { useEffect, useMemo, useState } from "react";
import { Lightbulb } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

type Segment = { text: string } | { blank: string };

/** Splits `print({{p}})` into literal code and `{{id}}` holes. */
function parseTemplate(template: string): Segment[] {
  const out: Segment[] = [];
  const pattern = /\{\{([^}]+)\}\}/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(template))) {
    if (match.index > last) out.push({ text: template.slice(last, match.index) });
    out.push({ blank: match[1] });
    last = match.index + match[0].length;
  }
  if (last < template.length) out.push({ text: template.slice(last) });

  return out;
}

/**
 * Fill-in-the-blanks: the holes are inputs sitting inside the code itself.
 *
 * Keeping them inline rather than in a list of questions below is the whole
 * design. The student reads the surrounding code to work out what belongs in
 * the hole, which is the reading-to-writing bridge the challenge is for; a
 * detached answer list turns it back into vocabulary recall.
 *
 * Hints are on demand and per blank. A student stuck on one blank shouldn't
 * have to be told about the others to get unstuck.
 */
export function FillBlanksPlayer({
  template,
  blanks,
  detail,
  locked,
  onChange,
}: {
  template: string;
  blanks: { id: string; hintAr: string; hintEn: string }[];
  detail: Record<string, boolean> | null;
  locked: boolean;
  onChange: (answers: Record<string, string>) => void;
}) {
  const { t, pick } = useI18n();

  const segments = useMemo(() => parseTemplate(template), [template]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [shown, setShown] = useState<string[]>([]);

  useEffect(() => onChange(answers), [answers, onChange]);

  const numberOf = new Map(blanks.map((b, i) => [b.id, i + 1]));

  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-slate-700">{t("chl.fill.pick")}</p>

      <div
        dir="ltr"
        className="overflow-x-auto rounded-xl bg-slate-900 p-4 font-mono text-[13px] leading-8 text-slate-200"
      >
        <pre className="whitespace-pre-wrap">
          {segments.map((segment, i) =>
            "text" in segment ? (
              <span key={i}>{segment.text}</span>
            ) : (
              <BlankInput
                key={i}
                id={segment.blank}
                number={numberOf.get(segment.blank) ?? 0}
                value={answers[segment.blank] ?? ""}
                state={detail ? (detail[segment.blank] ? "right" : "near") : "idle"}
                disabled={locked}
                onInput={(value) => setAnswers((a) => ({ ...a, [segment.blank]: value }))}
              />
            ),
          )}
        </pre>
      </div>

      <div className="space-y-2">
        {blanks.map((blank, i) => {
          const open = shown.includes(blank.id);
          return (
            <div key={blank.id}>
              {open ? (
                <p className="flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  <span>
                    <span className="font-semibold">
                      {t("chl.fill.blank")} {i + 1}:{" "}
                    </span>
                    {pick(blank.hintAr, blank.hintEn)}
                  </span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setShown((s) => [...s, blank.id])}
                  className="chip border border-amber-200 bg-amber-50 text-amber-700 transition hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {t("chl.fill.showHint")} — {t("chl.fill.blank")} {i + 1}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BlankInput({
  id,
  number,
  value,
  state,
  disabled,
  onInput,
}: {
  id: string;
  number: number;
  value: string;
  state: "idle" | "right" | "near";
  disabled: boolean;
  onInput: (value: string) => void;
}) {
  const { t } = useI18n();

  // Grows with what's typed so the code keeps its shape instead of leaving a
  // wide empty gap mid-line.
  const width = `${Math.max(5, value.length + 1)}ch`;

  return (
    <input
      id={`blank-${id}`}
      value={value}
      disabled={disabled}
      dir="ltr"
      spellCheck={false}
      autoComplete="off"
      autoCapitalize="off"
      aria-label={`${t("chl.fill.blank")} ${number}`}
      placeholder="?"
      onChange={(event) => onInput(event.target.value)}
      style={{ width }}
      className={cn(
        "mx-0.5 rounded-md border-b-2 bg-white/10 px-1.5 py-0.5 text-center font-mono text-[13px] text-white",
        "placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-400",
        state === "right"
          ? "border-emerald-400 bg-emerald-400/20"
          : state === "near"
            ? "border-amber-400 bg-amber-400/20"
            : "border-brand-400",
      )}
    />
  );
}
