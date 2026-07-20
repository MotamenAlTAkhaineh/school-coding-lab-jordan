import { getStore, nextId } from "./store";
import type { AiFeature } from "@/types";

/**
 * Writes the audit row for one AI interaction.
 *
 * This lives in its own module for a reason worth stating: it is imported by
 * every server action that touches a model, and it is the mechanism behind the
 * one promise we make to every school — that a teacher can see exactly what
 * their students asked the AI and exactly what it answered. Keeping it in a
 * plain module (rather than inside a "use server" file, which may only export
 * async functions) means any new AI feature can reach it without ceremony, so
 * there is no path of least resistance that skips the log.
 */
export function logAi(args: {
  schoolId: string;
  userId: string;
  classId: string | null;
  feature: AiFeature;
  prompt: string;
  response: string;
}): void {
  getStore().aiLogs.push({
    id: nextId("ai"),
    school_id: args.schoolId,
    user_id: args.userId,
    class_id: args.classId,
    feature: args.feature,
    prompt: args.prompt,
    response: args.response,
    created_at: new Date().toISOString(),
  });
}
