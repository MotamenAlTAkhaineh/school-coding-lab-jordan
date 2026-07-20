"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Clock, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Chip } from "@/components/ui";
import { Confetti } from "@/components/ui/motion";
import { cn } from "@/lib/utils";
import type { ChallengeSubmission } from "@/lib/exercise/challenge";
import type { ChallengeResultView } from "@/lib/data/actions-v04";
import { KIND_STYLES } from "./kinds";
import { ParsonsPlayer } from "./ParsonsPlayer";
import { PredictOutputPlayer } from "./PredictOutputPlayer";
import { BugHuntPlayer } from "./BugHuntPlayer";
import { FillBlanksPlayer } from "./FillBlanksPlayer";
import { ChallengeResultPanel } from "./ChallengeResultPanel";
import type { ChallengeView } from "./types";

/**
 * One shell, four bodies.
 *
 * Everything the four kinds share lives here — the clock, the submit button,
 * the result panel, the retry — so a student who learns one challenge type has
 * already learned the furniture of the other three. The bodies below only ever
 * report "here is my current answer"; they never submit, never grade, and never
 * see the result except as a `detail` map to paint themselves with.
 *
 * The elapsed time is measured here and posted with the attempt. It is honest
 * wall-clock time from mount, not a stopwatch the student can pause, and it is
 * used for reporting rather than scoring — `challengeXp` deliberately has no
 * speed bonus.
 */
export function ChallengePlayer({
  challenge,
  next,
  submitChallenge,
}: {
  challenge: ChallengeView;
  next: { id: string; titleAr: string; titleEn: string } | null;
  submitChallenge: (
    challengeId: string,
    submission: ChallengeSubmission,
    seconds: number,
    lang: "ar" | "en",
  ) => Promise<ChallengeResultView | null>;
}) {
  const { t, pick, lang } = useI18n();
  const style = KIND_STYLES[challenge.kind];
  const KindIcon = style.icon;

  /** Bumped on retry to remount the body, which is how its state resets. */
  const [attempt, setAttempt] = useState(0);
  const [submission, setSubmission] = useState<ChallengeSubmission | null>(null);
  const [result, setResult] = useState<ChallengeResultView | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(challenge.timeLimitSeconds);

  const startedAt = useRef(Date.now());

  /**
   * The current answer, mirrored into a ref.
   *
   * `submit` must not change identity every time the student moves a line: the
   * countdown effect depends on it, and rebuilding the callback would restart
   * the one-second timeout on every keystroke — a student typing steadily into
   * a fill-blanks challenge would freeze their own clock.
   */
  const submissionRef = useRef<ChallengeSubmission | null>(null);
  submissionRef.current = submission;

  const submit = useCallback(
    async (auto: boolean) => {
      if (submitting || result) return;

      const submission = submissionRef.current;

      // A timed-out attempt is still an attempt. Submitting the empty answer
      // rather than discarding it keeps the record honest and lets the result
      // screen frame the clock as "try again", not as a failure.
      const payload = submission ?? emptySubmission(challenge.kind);
      if (!submission && !auto) {
        setError(t("chl.needAnswer"));
        return;
      }

      const seconds = Math.max(0, Math.round((Date.now() - startedAt.current) / 1000));
      setElapsed(seconds);
      setSubmitting(true);
      setError(null);

      try {
        // Pass the reader's language: the explanation is authored in both, and an
        // English-UI student was getting the Arabic one.
        const view = await submitChallenge(challenge.id, payload, seconds, lang);
        if (view) setResult(view);
        else setError(t("chl.error"));
      } catch {
        setError(t("chl.error"));
      } finally {
        setSubmitting(false);
      }
    },
    [challenge.id, challenge.kind, lang, result, submitChallenge, submitting, t],
  );

  // The countdown. It stops the moment a result exists so a slow network can't
  // fire a second, "timed out" submission on top of the student's own.
  useEffect(() => {
    if (timeLeft === null || result || submitting) return;

    if (timeLeft <= 0) {
      setTimedOut(true);
      void submit(true);
      return;
    }

    const id = setTimeout(() => setTimeLeft((v) => (v === null ? null : v - 1)), 1000);
    return () => clearTimeout(id);
  }, [result, submit, submitting, timeLeft]);

  // Lab keyboards beat lab mice. Enter checks the answer, unless the student is
  // on a button — there the browser's own click is the right behaviour.
  useEffect(() => {
    if (result) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || event.shiftKey) return;
      if ((event.target as HTMLElement | null)?.tagName === "BUTTON") return;
      event.preventDefault();
      void submit(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [result, submit]);

  function retry() {
    setAttempt((a) => a + 1);
    setSubmission(null);
    setResult(null);
    setError(null);
    setTimedOut(false);
    setElapsed(0);
    setTimeLeft(challenge.timeLimitSeconds);
    startedAt.current = Date.now();
  }

  const detail = result?.detail ?? null;
  const locked = result !== null || submitting;

  // Each body owns its answer shape; the shell only learns "answered or not".
  const onParsons = useCallback(
    (order: { id: string; indent: number }[]) =>
      setSubmission(order.length > 0 ? { kind: "parsons", order } : null),
    [],
  );
  const onPredict = useCallback(
    (choice: number | null) => setSubmission(choice === null ? null : { kind: "predict_output", choice }),
    [],
  );
  const onBug = useCallback(
    (line: number | null) => setSubmission(line === null ? null : { kind: "bug_hunt", line }),
    [],
  );
  const onFill = useCallback((answers: Record<string, string>) => {
    const filled = Object.values(answers).some((v) => v.trim().length > 0);
    setSubmission(filled ? { kind: "fill_blanks", answers } : null);
  }, []);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {result?.correct && <Confetti />}

      <Link
        href="/challenges"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-brand-600"
      >
        <ArrowLeft className="h-4 w-4 flip-x" />
        {t("chl.back")}
      </Link>

      <header className="card">
        <div className="flex items-start gap-3">
          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", style.tile)}>
            <KindIcon className="h-5 w-5" />
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <Chip tone={style.tone}>{t(`chl.kind.${challenge.kind}`)}</Chip>
              <Chip tone="amber">
                <Zap className="h-3 w-3" />
                <span dir="ltr">{challenge.xp}</span> {t("chl.xp.unit")}
              </Chip>
              <span className="text-xs text-slate-400">
                {t("chl.lesson")} {pick(challenge.lessonTitleAr, challenge.lessonTitleEn)}
              </span>
            </div>

            <h1 className="mt-2 text-xl font-bold text-slate-900">
              {pick(challenge.titleAr, challenge.titleEn)}
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {pick(challenge.promptAr, challenge.promptEn)}
            </p>
          </div>
        </div>

        {timeLeft !== null && !result && <Countdown left={timeLeft} total={challenge.timeLimitSeconds!} />}
      </header>

      {result && (
        <ChallengeResultPanel
          result={result}
          kind={challenge.kind}
          seconds={elapsed}
          timedOut={timedOut}
          next={next}
          onRetry={retry}
        />
      )}

      {/* The attempt itself, marked up in place once a result exists. */}
      <div className="card" key={attempt}>
        {challenge.payload.kind === "parsons" && (
          <ParsonsPlayer
            lines={challenge.payload.lines}
            indented={challenge.payload.indented}
            detail={detail}
            locked={locked}
            onChange={onParsons}
          />
        )}

        {challenge.payload.kind === "predict_output" && (
          <PredictOutputPlayer
            code={challenge.payload.code}
            options={challenge.payload.options}
            detail={detail}
            locked={locked}
            onChange={onPredict}
          />
        )}

        {challenge.payload.kind === "bug_hunt" && (
          <BugHuntPlayer
            lines={challenge.payload.lines}
            detail={detail}
            locked={locked}
            onChange={onBug}
          />
        )}

        {challenge.payload.kind === "fill_blanks" && (
          <FillBlanksPlayer
            template={challenge.payload.template}
            blanks={challenge.payload.blanks}
            detail={detail}
            locked={locked}
            onChange={onFill}
          />
        )}
      </div>

      {!result && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={cn("text-sm font-medium text-amber-700", !error && "invisible")} role="status">
            {error ?? "—"}
          </p>

          <button
            type="button"
            onClick={() => void submit(false)}
            disabled={submitting}
            className="btn-primary"
          >
            <Check className="h-4 w-4" />
            {submitting ? t("chl.checking") : t("chl.submit")}
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * A countdown that reads as pacing, not panic.
 *
 * It empties in the brand colour and only warms to amber in the last quarter —
 * never red, never flashing, never larger than the code it sits above. The
 * limit exists to train the quick scan a debugger needs; a student who freezes
 * watching a red bar is being taught the opposite.
 */
function Countdown({ left, total }: { left: number; total: number }) {
  const { t } = useI18n();
  const percent = Math.max(0, Math.min(100, (left / Math.max(1, total)) * 100));
  const minutes = Math.floor(left / 60);
  const seconds = String(left % 60).padStart(2, "0");

  return (
    <div className="mt-4 flex items-center gap-3">
      <Clock className={cn("h-4 w-4 shrink-0", percent <= 25 ? "text-amber-500" : "text-slate-400")} />
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-1000 ease-linear motion-reduce:transition-none",
            percent <= 25 ? "bg-amber-400" : "bg-brand-400",
          )}
          style={{ width: `${percent}%` }}
        />
      </div>
      <span className="shrink-0 text-xs font-semibold tabular-nums text-slate-500" dir="ltr">
        {minutes}:{seconds}
      </span>
      <span className="sr-only">{t("chl.timeLeft")}</span>
    </div>
  );
}

/** What a timed-out attempt posts when the student never chose anything. */
function emptySubmission(kind: ChallengeView["kind"]): ChallengeSubmission {
  switch (kind) {
    case "parsons":
      return { kind: "parsons", order: [] };
    case "predict_output":
      return { kind: "predict_output", choice: -1 };
    case "bug_hunt":
      return { kind: "bug_hunt", line: 0 };
    case "fill_blanks":
      return { kind: "fill_blanks", answers: {} };
  }
}
