import Anthropic from "@anthropic-ai/sdk";

/**
 * The single place the app talks to a real model.
 *
 * Design rules that the rest of the AI layer depends on:
 *
 *  1. **It never throws and never returns an error to a child.** Every failure
 *     path — no key, quota, timeout, network, refusal — returns `null`, and the
 *     caller falls back to the authored rule-based answer. A thirteen-year-old
 *     in a computer lab in Irbid must never see a stack trace because a card
 *     expired in an Anthropic dashboard.
 *  2. **The guarantees live above this file, not inside the model.** The
 *     off-topic blocklist, the per-class kill switch, and the ai_logs write all
 *     run in the server action regardless of which engine answered. Swapping
 *     engines cannot weaken a promise we made to a school.
 *  3. **Every call is bounded.** A hard token ceiling and a wall-clock timeout,
 *     because an unbounded agentic loop has no place between a student pressing
 *     a button and a hint appearing.
 */

/** Opus 4.8 — the strongest model available; pedagogy is worth the tokens. */
const MODEL = "claude-opus-4-8";

/** Nothing the platform generates for a student should ever run long. */
const TIMEOUT_MS = 25_000;

let cached: Anthropic | null = null;

export function isClaudeConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

function client(): Anthropic | null {
  if (!isClaudeConfigured()) return null;
  if (!cached) {
    cached = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
      maxRetries: 1,
      timeout: TIMEOUT_MS,
    });
  }
  return cached;
}

export interface ClaudeTurn {
  role: "user" | "assistant";
  content: string;
}

/**
 * Source material a teacher uploaded — a worksheet, a photographed textbook
 * page, a chapter of the ministry curriculum.
 *
 * PDFs and images go to the model natively rather than through a text
 * extractor, which matters here more than it sounds: a scanned Arabic PDF
 * defeats most extraction libraries, and the single most likely upload from a
 * Jordanian classroom is a *photograph of a page taken on a phone*. Native
 * document and vision handling is the difference between "works with the files
 * teachers actually have" and "works with files we wish they had".
 */
export interface ClaudeAttachment {
  kind: "pdf" | "image" | "text";
  /** Base64 for pdf/image; the raw text for `text`. */
  data: string;
  mediaType?: string;
  filename?: string;
}

/** What the model accepts, so the UI can refuse the rest up front. */
export const SUPPORTED_UPLOAD_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "text/plain",
  "text/markdown",
] as const;

export interface ClaudeRequest {
  system: string;
  messages: ClaudeTurn[];
  /**
   * Attached to the FIRST user turn, ahead of its text. Document-before-prompt
   * is the ordering Anthropic recommends and it measurably improves grounding:
   * the model reads the source, then the instruction about it.
   */
  attachments?: ClaudeAttachment[];
  maxTokens?: number;
  /**
   * How hard to think. `low` for the short, formulaic calls (a one-line hint);
   * `medium` for anything a teacher will read and act on.
   */
  effort?: "low" | "medium" | "high";
}

/**
 * Builds the message array, folding any attachments into the first user turn.
 *
 * Plain-text uploads are inlined as text rather than sent as documents: it's
 * cheaper, and a `.txt` has no layout for the document pipeline to preserve.
 */
function buildMessages(req: ClaudeRequest): Anthropic.MessageParam[] {
  const attachments = req.attachments ?? [];

  return req.messages.map((message, index) => {
    if (index !== 0 || message.role !== "user" || attachments.length === 0) {
      return { role: message.role, content: message.content };
    }

    const blocks: Anthropic.ContentBlockParam[] = [];

    for (const file of attachments) {
      if (file.kind === "pdf") {
        blocks.push({
          type: "document",
          source: { type: "base64", media_type: "application/pdf", data: file.data },
        });
      } else if (file.kind === "image") {
        blocks.push({
          type: "image",
          source: {
            type: "base64",
            media_type: (file.mediaType ?? "image/png") as "image/png" | "image/jpeg" | "image/webp" | "image/gif",
            data: file.data,
          },
        });
      } else {
        blocks.push({
          type: "text",
          text: `--- ${file.filename ?? "المصدر"} ---\n${file.data}`,
        });
      }
    }

    blocks.push({ type: "text", text: message.content });
    return { role: "user", content: blocks };
  });
}

/**
 * Returns the model's text, or `null` if anything at all went wrong. Callers
 * treat `null` as "use the authored fallback" — they never surface an error.
 */
export async function callClaude(req: ClaudeRequest): Promise<string | null> {
  const anthropic = client();
  if (!anthropic) return null;

  try {
    const response = await anthropic.messages.create({
      model: MODEL,
      max_tokens: req.maxTokens ?? 1200,
      thinking: { type: "adaptive" },
      output_config: { effort: req.effort ?? "medium" },
      system: [
        {
          type: "text",
          text: req.system,
          // The system prompt is the stable prefix and is reused across every
          // student in a class period — cache it rather than re-billing it.
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: buildMessages(req),
    });

    // A safety refusal is a valid outcome, not an exception. Fall back to the
    // authored answer rather than showing a child a refusal notice.
    if (response.stop_reason === "refusal") return null;

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    return text || null;
  } catch (error) {
    // Logged for the operator, invisible to the user.
    console.warn("[ai] Claude call failed, falling back to rule-based:", error);
    return null;
  }
}
