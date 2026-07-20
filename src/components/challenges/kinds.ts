import { Bug, Eye, ListOrdered, PencilRuler, type LucideIcon } from "lucide-react";
import type { ChallengeKind } from "@/types";

/**
 * One icon and one colour per challenge kind, defined once.
 *
 * The arcade is a wall of cards and the four types must be tellable apart at a
 * glance, from across a lab, before any Arabic is read. Bug hunt gets amber
 * rather than the obvious red: red on a card a student hasn't even opened yet
 * reads as "you failed this", which is the one thing the arcade must never say.
 */
export interface KindStyle {
  icon: LucideIcon;
  /** Chip tone from the shared UI palette. */
  tone: "violet" | "brand" | "amber" | "emerald";
  /** Icon tile: background + foreground. */
  tile: string;
  /** Left/start accent stripe on the card. */
  accent: string;
}

export const KIND_STYLES: Record<ChallengeKind, KindStyle> = {
  parsons: {
    icon: ListOrdered,
    tone: "violet",
    tile: "bg-violet-50 text-violet-600",
    accent: "bg-violet-400",
  },
  predict_output: {
    icon: Eye,
    tone: "brand",
    tile: "bg-brand-50 text-brand-600",
    accent: "bg-brand-400",
  },
  bug_hunt: {
    icon: Bug,
    tone: "amber",
    tile: "bg-amber-50 text-amber-600",
    accent: "bg-amber-400",
  },
  fill_blanks: {
    icon: PencilRuler,
    tone: "emerald",
    tile: "bg-emerald-50 text-emerald-600",
    accent: "bg-emerald-400",
  },
};

/** Filter chip order — the arcade lists types in the order a student meets them. */
export const KIND_ORDER: ChallengeKind[] = ["parsons", "predict_output", "bug_hunt", "fill_blanks"];
