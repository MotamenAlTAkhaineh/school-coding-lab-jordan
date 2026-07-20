"use client";

import { cn } from "@/lib/utils";
import type { SkillCode, SkillMastery } from "@/types";

/*
 * Primitives shared by the student map and the class map.
 *
 * The one idea both screens are built around: `unproven` is a state, not a low
 * score. It never renders as a bar, never renders as a number, and never sits
 * in the same list as measured skills — because the moment "no evidence" looks
 * like "0%", the map is lying to a child about something nobody taught them.
 */

/** A skill row with its display metadata folded in, ready for the client. */
export interface SkillRow extends SkillMastery {
  name_ar: string;
  name_en: string;
  icon: string;
}

export type Band = "strong" | "solid" | "practice";

/**
 * Three bands, no fourth. There is deliberately no "failing" band: the lowest
 * one names an action ("needs practice") rather than a deficiency, and it is
 * the band that carries the link to /challenges.
 */
export function bandOf(mastery: number): Band {
  if (mastery >= 80) return "strong";
  if (mastery >= 60) return "solid";
  return "practice";
}

const BAND_STYLE: Record<Band, { bar: string; chip: string }> = {
  strong: { bar: "bg-emerald-500", chip: "bg-emerald-50 text-emerald-700" },
  solid: { bar: "bg-brand-500", chip: "bg-brand-50 text-brand-700" },
  // Amber, never rose. Rose reads as an error; needing practice is not an error.
  practice: { bar: "bg-amber-500", chip: "bg-amber-50 text-amber-700" },
};

/**
 * A mastery bar. Colour is never the only carrier of meaning — the band label
 * and the percentage are always rendered as text beside it, so the bar works
 * for a colour-blind student and for a screen reader alike.
 */
export function MasteryBar({
  mastery,
  label,
  className,
}: {
  mastery: number;
  label: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(mastery)));
  const style = BAND_STYLE[bandOf(clamped)];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={`${label} — ${clamped}%`}
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none",
            style.bar,
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
      <span className="w-10 shrink-0 text-end text-sm font-bold tabular-nums text-slate-700">{clamped}%</span>
    </div>
  );
}

/** The band name as a chip. Pairs with the bar so colour is never load-bearing. */
export function BandChip({ mastery, label }: { mastery: number; label: string }) {
  return <span className={cn("chip", BAND_STYLE[bandOf(mastery)].chip)}>{label}</span>;
}

/**
 * The unproven bar slot: a dashed, empty, neutral track. Visually it reads as
 * "nothing here yet" rather than "you are at the bottom" — which is exactly the
 * distinction the whole screen exists to make.
 */
export function UnprovenTrack({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-2.5 flex-1 rounded-full border border-dashed border-slate-300 bg-slate-50" aria-hidden />
      <span className="shrink-0 text-xs font-medium text-slate-500">{label}</span>
    </div>
  );
}

type T = (key: string, vars?: Record<string, string | number>) => string;

/**
 * Arabic pluralises four ways past the singular, so counts go through the
 * dictionary rather than being glued together as `${n} ${word}` — which is
 * correct in English and wrong in Arabic for every n except a lucky few.
 */
export function pluralKey(prefix: string, count: number): string {
  if (count === 1) return `${prefix}.one`;
  if (count === 2) return `${prefix}.two`;
  if (count >= 3 && count <= 10) return `${prefix}.few`;
  return `${prefix}.many`;
}

export function evidenceLabel(t: T, count: number): string {
  return t(pluralKey("sk.evidence", count), { count });
}

export function studentsLabel(t: T, count: number): string {
  return t(pluralKey("sk.class.students", count), { count });
}

/** Splits a map into measured and unmeasured, keeping the two groups apart. */
export function partition<R extends SkillMastery>(rows: R[]): { measured: R[]; unproven: R[] } {
  return {
    measured: rows.filter((r) => !r.unproven),
    unproven: rows.filter((r) => r.unproven),
  };
}

export type { SkillCode };
