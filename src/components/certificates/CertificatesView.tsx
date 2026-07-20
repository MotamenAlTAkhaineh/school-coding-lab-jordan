"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Award, ChevronLeft, ChevronRight, GraduationCap } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip, PageHeader, ProgressBar } from "@/components/ui";
import { Confetti } from "@/components/ui/motion";
import type { TrackCode } from "@/types";

export interface TrackCard {
  code: TrackCode;
  nameAr: string;
  nameEn: string;
  icon: string;
  done: number;
  total: number;
  earned: boolean;
  certificateId: string | null;
  /** Pre-formatted on the server so the date reads the same before and after hydration. */
  issuedAtLabel: string | null;
}

export function CertificatesView({
  tracks,
  issueAction,
}: {
  tracks: TrackCard[];
  issueAction: (track: TrackCode) => Promise<{ ok: boolean; id?: string }>;
}) {
  const { t, pick, dir } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [issuing, setIssuing] = useState<TrackCode | null>(null);
  const [failed, setFailed] = useState<TrackCode | null>(null);
  const [celebrating, setCelebrating] = useState(false);

  const Arrow = dir === "rtl" ? ChevronLeft : ChevronRight;

  function issue(track: TrackCode) {
    setIssuing(track);
    setFailed(null);
    startTransition(async () => {
      const result = await issueAction(track);
      if (!result.ok || !result.id) {
        setIssuing(null);
        setFailed(track);
        return;
      }
      // The burst plays here rather than on the certificate page, so a student
      // who reopens the certificate later isn't confettied every time.
      setCelebrating(true);
      router.push(`/certificates/${result.id}`);
    });
  }

  return (
    <div className="space-y-6">
      {celebrating && <Confetti />}

      <PageHeader title={t("cert.title")} subtitle={t("cert.subtitle")} />

      <div className="stagger grid gap-4 sm:grid-cols-2">
        {tracks.map((track) => {
          const remaining = Math.max(0, track.total - track.done);
          const percent = track.total ? (track.done / track.total) * 100 : 0;

          // Arabic counts one, two, and many differently — a single
          // "{count} تمارين" string would be wrong two thirds of the time.
          const nextStep =
            remaining === 0
              ? t("cert.ready")
              : track.done === 0
                ? t("cert.notStarted")
                : remaining === 1
                  ? t("cert.remainingOne")
                  : remaining === 2
                    ? t("cert.remainingTwo")
                    : t("cert.remainingMany", { count: remaining });

          return (
            <Card key={track.code} hover className="flex flex-col">
              <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-2xl">
                  {track.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-slate-900">{pick(track.nameAr, track.nameEn)}</h3>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {t("cert.progressLabel", { done: track.done, total: track.total })}
                  </p>
                </div>
                {track.certificateId && (
                  <Chip tone="emerald">
                    <Award className="h-3.5 w-3.5" />
                    {track.issuedAtLabel}
                  </Chip>
                )}
              </div>

              <ProgressBar percent={percent} className="mt-4" showLabel />

              <div className="mt-4 flex flex-1 flex-col justify-end gap-3">
                <p className="text-sm text-slate-600">{nextStep}</p>

                {failed === track.code && (
                  <p className="text-sm text-rose-600">{t("cert.issueFailed")}</p>
                )}

                {track.certificateId ? (
                  <Link href={`/certificates/${track.certificateId}`} className="btn-secondary self-start">
                    <GraduationCap className="h-4 w-4" />
                    {t("cert.view")}
                  </Link>
                ) : track.earned ? (
                  <button
                    className="btn-primary self-start"
                    disabled={pending}
                    onClick={() => issue(track.code)}
                  >
                    <Award className="h-4 w-4" />
                    {issuing === track.code ? t("cert.issuing") : t("cert.issue")}
                  </button>
                ) : (
                  <Link href="/lessons" className="btn-ghost self-start ps-0">
                    {t("cert.goToLessons")}
                    <Arrow className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
