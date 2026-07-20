"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Check, CornerDownLeft, CornerDownRight, Minus, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

const MAX_INDENT = 3;
const INDENT_PX = 22;

interface Placed {
  id: string;
  indent: number;
}

/**
 * The Parsons player: two lists, and every move available three ways.
 *
 * Two lists rather than one scrambled column because the challenges carry
 * distractors — lines that belong in no correct solution. With a single list a
 * student can only reorder, never *exclude*, and the distractor stops being a
 * decision. The tray is what makes "this line doesn't go anywhere" a move.
 *
 * Drag is implemented on raw HTML5 events, and it is strictly the third input.
 * Buttons come first: school lab mice skip, tablet touch-drag fights the page
 * scroll, and a student on a keyboard has no drag at all. Every arrangement
 * reachable by dragging is reachable by pressing arrows, and the challenge is
 * meant to be about the order of the lines, not the dexterity of the student.
 */
export function ParsonsPlayer({
  lines,
  indented,
  detail,
  locked,
  onChange,
}: {
  /** Already shuffled by the server, deterministically. */
  lines: { id: string; code: string }[];
  indented: boolean;
  detail: Record<string, boolean> | null;
  locked: boolean;
  onChange: (order: Placed[]) => void;
}) {
  const { t } = useI18n();

  const [solution, setSolution] = useState<Placed[]>([]);
  const [tray, setTray] = useState<string[]>(() => lines.map((l) => l.id));
  const [dragId, setDragId] = useState<string | null>(null);

  const codeOf = useMemo(() => new Map(lines.map((l) => [l.id, l.code])), [lines]);

  useEffect(() => onChange(solution), [solution, onChange]);

  /** Moves a line into the answer at `index`, from wherever it currently is. */
  const place = useCallback(
    (id: string, index: number) => {
      if (locked) return;
      setSolution((current) => {
        const existing = current.find((p) => p.id === id);
        const without = current.filter((p) => p.id !== id);
        // Removing an earlier item shifts every later target back by one.
        const from = current.findIndex((p) => p.id === id);
        const target = from > -1 && from < index ? index - 1 : index;
        const clamped = Math.max(0, Math.min(without.length, target));
        const entry: Placed = existing ?? { id, indent: 0 };
        return [...without.slice(0, clamped), entry, ...without.slice(clamped)];
      });
      setTray((current) => current.filter((t2) => t2 !== id));
    },
    [locked],
  );

  const unplace = useCallback(
    (id: string) => {
      if (locked) return;
      setSolution((current) => current.filter((p) => p.id !== id));
      // Back to its original scramble position, so the tray never reshuffles
      // itself under the student's hand.
      setTray((current) =>
        current.includes(id)
          ? current
          : lines.filter((l) => current.includes(l.id) || l.id === id).map((l) => l.id),
      );
    },
    [lines, locked],
  );

  const shift = useCallback(
    (index: number, delta: number) => {
      if (locked) return;
      setSolution((current) => {
        const to = index + delta;
        if (to < 0 || to >= current.length) return current;
        const next = [...current];
        [next[index], next[to]] = [next[to], next[index]];
        return next;
      });
    },
    [locked],
  );

  const indentBy = useCallback(
    (index: number, delta: number) => {
      if (locked) return;
      setSolution((current) =>
        current.map((p, i) =>
          i === index ? { ...p, indent: Math.max(0, Math.min(MAX_INDENT, p.indent + delta)) } : p,
        ),
      );
    },
    [locked],
  );

  const onDropAt = (index: number) => (event: React.DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (dragId) place(dragId, index);
    setDragId(null);
  };

  const allowDrop = (event: React.DragEvent) => event.preventDefault();

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        {/* ── Tray ─────────────────────────────────────────────────────── */}
        <section aria-label={t("chl.parsons.tray")} className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-500">{t("chl.parsons.tray")}</h3>

          <div
            onDragOver={allowDrop}
            onDrop={(event) => {
              event.preventDefault();
              if (dragId) unplace(dragId);
              setDragId(null);
            }}
            className="min-h-[7rem] space-y-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-3"
          >
            {tray.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">{t("chl.parsons.trayEmpty")}</p>
            ) : (
              tray.map((id) => (
                <LineRow
                  key={id}
                  code={codeOf.get(id) ?? ""}
                  indent={0}
                  showIndent={false}
                  draggable={!locked}
                  onDragStart={() => setDragId(id)}
                  // A tray line after grading is only interesting if it was needed:
                  // `detail` names every line the solution wanted.
                  mark={detail ? (detail[id] === false ? "missing" : null) : null}
                  markLabel={detail && detail[id] === false ? t("chl.parsons.missing") : undefined}
                  actions={
                    <IconButton
                      label={t("chl.parsons.add")}
                      disabled={locked}
                      onClick={() => place(id, solution.length)}
                    >
                      <Plus className="h-4 w-4" />
                    </IconButton>
                  }
                />
              ))
            )}
          </div>
        </section>

        {/* ── Answer ───────────────────────────────────────────────────── */}
        <section aria-label={t("chl.parsons.solution")} className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-500">{t("chl.parsons.solution")}</h3>

          <div
            onDragOver={allowDrop}
            onDrop={onDropAt(solution.length)}
            className="min-h-[7rem] space-y-2 rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/30 p-3"
          >
            {solution.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">{t("chl.parsons.solutionEmpty")}</p>
            ) : (
              solution.map((item, index) => {
                const ok = detail ? detail[item.id] === true : null;
                return (
                  <LineRow
                    key={item.id}
                    code={codeOf.get(item.id) ?? ""}
                    indent={item.indent}
                    showIndent={indented}
                    draggable={!locked}
                    onDragStart={() => setDragId(item.id)}
                    onDragOver={allowDrop}
                    onDrop={onDropAt(index)}
                    mark={ok === null ? null : ok ? "right" : "near"}
                    markLabel={
                      ok === null
                        ? undefined
                        : ok
                          ? t("chl.parsons.inPlace")
                          : t("chl.parsons.notInPlace")
                    }
                    actions={
                      <div className="flex items-center gap-0.5">
                        <IconButton
                          label={t("chl.parsons.up")}
                          disabled={locked || index === 0}
                          onClick={() => shift(index, -1)}
                        >
                          <ArrowUp className="h-4 w-4" />
                        </IconButton>
                        <IconButton
                          label={t("chl.parsons.down")}
                          disabled={locked || index === solution.length - 1}
                          onClick={() => shift(index, 1)}
                        >
                          <ArrowDown className="h-4 w-4" />
                        </IconButton>

                        {indented && (
                          <>
                            <IconButton
                              label={t("chl.parsons.outdent")}
                              disabled={locked || item.indent === 0}
                              onClick={() => indentBy(index, -1)}
                            >
                              <CornerDownLeft className="h-4 w-4" />
                            </IconButton>
                            <IconButton
                              label={t("chl.parsons.indent")}
                              disabled={locked || item.indent >= MAX_INDENT}
                              onClick={() => indentBy(index, 1)}
                            >
                              <CornerDownRight className="h-4 w-4" />
                            </IconButton>
                          </>
                        )}

                        <IconButton
                          label={t("chl.parsons.remove")}
                          disabled={locked}
                          onClick={() => unplace(item.id)}
                        >
                          <Minus className="h-4 w-4" />
                        </IconButton>
                      </div>
                    }
                  />
                );
              })
            )}
          </div>
        </section>
      </div>

      <div className="space-y-1 text-xs text-slate-500">
        <p>{t("chl.parsons.help")}</p>
        {indented && <p>{t("chl.parsons.indentHelp")}</p>}
        <p>{t("chl.parsons.warnAll")}</p>
      </div>
    </div>
  );
}

/**
 * One line, in either list. The code sits in its own `dir="ltr"` box while the
 * controls stay in the page's direction — mirroring the code would change what
 * it means.
 */
function LineRow({
  code,
  indent,
  showIndent,
  actions,
  draggable,
  onDragStart,
  onDragOver,
  onDrop,
  mark,
  markLabel,
}: {
  code: string;
  indent: number;
  showIndent: boolean;
  actions: React.ReactNode;
  draggable: boolean;
  onDragStart?: () => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent) => void;
  mark: "right" | "near" | "missing" | null;
  markLabel?: string;
}) {
  const tone =
    mark === "right"
      ? "border-emerald-300 bg-emerald-50"
      : mark === "near"
        ? "border-amber-300 bg-amber-50"
        : mark === "missing"
          ? "border-amber-200 bg-amber-50/50"
          : "border-slate-200 bg-white";

  return (
    <div
      draggable={draggable}
      onDragStart={(event) => {
        // Firefox refuses to start a drag without payload on the transfer.
        event.dataTransfer.setData("text/plain", code);
        event.dataTransfer.effectAllowed = "move";
        onDragStart?.();
      }}
      onDragOver={onDragOver}
      onDrop={onDrop}
      className={cn(
        "flex items-center gap-2 rounded-xl border p-2 shadow-sm transition",
        tone,
        draggable && "cursor-grab active:cursor-grabbing",
      )}
    >
      <div dir="ltr" className="min-w-0 flex-1 overflow-x-auto">
        <div className="flex items-center">
          {/* One dashed rule per indent level — the depth has to be *visible*,
              not just stored, because in Python the depth is the answer. */}
          {showIndent &&
            Array.from({ length: indent }, (_, i) => (
              <span
                key={i}
                aria-hidden
                className="h-5 shrink-0 border-l border-dashed border-slate-300"
                style={{ width: INDENT_PX }}
              />
            ))}
          <code className="whitespace-pre font-mono text-[13px] leading-6 text-slate-800">{code}</code>
        </div>
      </div>

      {markLabel && (
        <span
          className={cn(
            "shrink-0 text-[11px] font-medium",
            mark === "right" ? "text-emerald-700" : "text-amber-700",
          )}
        >
          {mark === "right" ? <Check className="h-4 w-4" aria-label={markLabel} /> : markLabel}
        </span>
      )}

      <div className="shrink-0">{actions}</div>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-30"
    >
      {children}
    </button>
  );
}
