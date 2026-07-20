"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, GitBranch } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

/**
 * "جرّب وطوّره" — copies a classmate's project into your own playground.
 *
 * Framed as a compliment rather than as copying, because that is what it is:
 * reading somebody else's code and extending it is how people actually learn to
 * program, and a gallery that treats it as theft teaches students to build
 * alone. The system credits the original author (`remixed_from`), so nobody has
 * to police it socially.
 */
export function RemixButton({
  projectId,
  remixProject,
  variant = "primary",
  className,
}: {
  projectId: string;
  remixProject: (projectId: string) => Promise<{ ok: boolean; snippetId?: string }>;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const { t } = useI18n();
  const [state, setState] = useState<"idle" | "working" | "done">("idle");

  const remix = async () => {
    setState("working");
    try {
      const result = await remixProject(projectId);
      setState(result.ok ? "done" : "idle");
    } catch {
      setState("idle");
    }
  };

  // Once the copy exists, the button becomes the way to go and use it — a
  // success toast the student has to dismiss would just be in the way.
  if (state === "done") {
    return (
      <div className={cn("flex flex-wrap items-center gap-2", className)}>
        <span className="chip bg-emerald-50 text-emerald-700">{t("gallery.remix.done")}</span>
        <Link href="/playground" className="btn-primary">
          <ArrowLeft className="h-4 w-4 flip-x" />
          {t("gallery.remix.goto")}
        </Link>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void remix()}
      disabled={state === "working"}
      title={t("gallery.remix.note")}
      className={cn(variant === "primary" ? "btn-primary" : "btn-secondary", className)}
    >
      <GitBranch className="h-4 w-4" />
      {state === "working" ? t("gallery.remix.working") : t("gallery.remix.action")}
    </button>
  );
}
