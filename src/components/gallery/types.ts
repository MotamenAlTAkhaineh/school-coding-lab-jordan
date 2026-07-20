import type { ProjectExtras } from "@/lib/data/queries";
import type { ReactionKind } from "@/types";

/**
 * The props shared across the gallery's client components.
 *
 * Everything here is data the *server* page fetched and handed down. No client
 * component in this folder imports from `@/lib/data/queries` at runtime — only
 * its types, which erase at compile time — so authorisation and store access
 * stay on the server where they can be reasoned about.
 */

/** One reaction the UI can offer, mirrored from `REACTIONS` on the server. */
export interface ReactionOption {
  kind: ReactionKind;
  emoji: string;
}

/** Reactions/comments/attribution for every project on the page, by id. */
export type ExtrasMap = Record<string, ProjectExtras>;

/**
 * What a project with no social history looks like. Drafts and freshly
 * published work land here, so the components never branch on `undefined`.
 */
export const EMPTY_EXTRAS: ProjectExtras = {
  reactions: { love: 0, clever: 0, beautiful: 0, funny: 0 },
  myReaction: null,
  comments: [],
  remixedFromTitle: null,
  remixedFromAuthor: null,
};

export function totalReactions(extras: ProjectExtras): number {
  return Object.values(extras.reactions).reduce((sum, n) => sum + n, 0);
}
