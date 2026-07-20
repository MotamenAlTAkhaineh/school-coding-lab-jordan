"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { PrintButton, PrintFrame } from "./PrintFrame";

export interface CertificateData {
  studentName: string;
  schoolName: string;
  trackNameAr: string;
  trackNameEn: string;
  trackIcon: string;
  scorePercent: number;
  /** Formatted server-side in the reader's language, Arabic month names included. */
  issuedAtLabel: string;
  serial: string;
}

/**
 * A corner flourish, mirrored into all four corners.
 *
 * Positioned with physical left/right rather than logical start/end: the frame
 * is symmetrical, so flipping it with the text direction would only risk
 * getting the mirroring wrong for no visible gain.
 */
function CornerOrnament({ className, flip }: { className: string; flip: string }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden className={className} style={{ transform: flip }} fill="none">
      <path d="M4 76V28C4 14.7 14.7 4 28 4h48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M13 76V32c0-10.5 8.5-19 19-19h44" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      <circle cx="24" cy="24" r="3.5" fill="currentColor" />
      <path d="M30 18c6-6 14-8 22-7M18 30c-6 6-8 14-7 22" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

export function CertificateSheet({ data }: { data: CertificateData }) {
  const { t, pick, dir } = useI18n();
  const Back = dir === "rtl" ? ChevronRight : ChevronLeft;
  const trackName = pick(data.trackNameAr, data.trackNameEn);

  return (
    <div className="space-y-5">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link href="/certificates" className="btn-ghost ps-0">
          <Back className="h-4 w-4" />
          {t("cert.backToList")}
        </Link>
        <PrintButton label={t("cert.print")} />
      </div>

      <PrintFrame orientation="landscape">
        {/*
          A4 landscape is 297×210mm. Locking the aspect ratio rather than the
          millimetres lets the same markup be a readable preview on a phone and
          an exact sheet on paper.
        */}
        <div
          className="print-sheet relative mx-auto aspect-[297/210] w-full max-w-[1100px] overflow-hidden bg-white shadow-lift"
          /* Every size inside the sheet is in cqw, so the whole certificate
             scales as one object from a phone preview to a printed page. */
          style={{ containerType: "inline-size" }}
        >
          {/* Outer rule, inner hairline, and a barely-there wash between them. */}
          <div className="absolute inset-[1.6%] border-[3px] border-brand-700" />
          <div className="absolute inset-[2.9%] border border-amber-500/70" />
          <div className="absolute inset-[2.9%] bg-gradient-to-b from-brand-50/50 via-white to-amber-50/40" />

          <CornerOrnament className="absolute left-[3.4%] top-[4.4%] h-[9%] w-auto text-amber-600/80" flip="none" />
          <CornerOrnament className="absolute right-[3.4%] top-[4.4%] h-[9%] w-auto text-amber-600/80" flip="scaleX(-1)" />
          <CornerOrnament className="absolute bottom-[4.4%] left-[3.4%] h-[9%] w-auto text-amber-600/80" flip="scaleY(-1)" />
          <CornerOrnament className="absolute bottom-[4.4%] right-[3.4%] h-[9%] w-auto text-amber-600/80" flip="scale(-1)" />

          <div className="relative flex h-full flex-col items-center justify-between px-[9%] py-[6.5%] text-center">
            <header className="space-y-1">
              <p className="text-[1.6cqw] font-semibold uppercase tracking-[0.35em] text-amber-700">
                {t("cert.doc.sub")}
              </p>
              <p className="text-[2.1cqw] font-bold text-slate-800">{data.schoolName}</p>
            </header>

            <div className="flex flex-col items-center gap-[1.2%]">
              <h1 className="text-[4.4cqw] font-extrabold leading-tight text-brand-700">
                {t("cert.doc.heading")}
              </h1>
              {/* A short rule under the title does more for "official" than any
                  amount of extra ornament. */}
              <span className="mt-1 block h-[3px] w-[16cqw] rounded-full bg-gradient-to-r from-transparent via-amber-500 to-transparent" />

              <p className="mt-[2%] text-[1.9cqw] text-slate-600">
                {t("cert.doc.awarded")}
              </p>

              {/* First name only: the platform never stores a surname, and a
                  certificate that reads "الطالب أحمد" is exactly right anyway. */}
              <p className="text-[5cqw] font-extrabold leading-[1.25] text-slate-900">{data.studentName}</p>

              <p className="text-[1.9cqw] text-slate-600">{t("cert.doc.completed")}</p>

              <p className="text-[3cqw] font-bold text-slate-800">
                <span className="me-2">{data.trackIcon}</span>
                {trackName}
              </p>

              <p className="mt-[1%] inline-flex items-center rounded-full bg-emerald-50 px-[2.2cqw] py-[0.6cqw] text-[1.7cqw] font-semibold text-emerald-700">
                {t("cert.doc.score", { score: data.scorePercent })}
              </p>
            </div>

            <footer className="w-full">
              <div className="flex items-end justify-between gap-[6%]">
                <div className="w-[26%] text-center">
                  <span className="block border-t border-slate-400 pt-[0.6cqw] text-[1.4cqw] text-slate-600">
                    {t("cert.doc.signTeacher")}
                  </span>
                </div>

                <p className="pb-[0.4cqw] text-[1.5cqw] text-slate-600">
                  {t("cert.doc.issuedOn", { date: data.issuedAtLabel })}
                </p>

                <div className="w-[26%] text-center">
                  <span className="block border-t border-slate-400 pt-[0.6cqw] text-[1.4cqw] text-slate-600">
                    {t("cert.doc.signSchool")}
                  </span>
                </div>
              </div>

              <p className="mt-[1.6%] text-[1.1cqw] text-slate-400">
                {t("cert.doc.footer")} · {t("cert.doc.serial")}:{" "}
                {/* The serial is a code, not prose — it stays LTR in an RTL page. */}
                <span dir="ltr" className="font-mono tracking-wider">{data.serial}</span>
              </p>
            </footer>
          </div>
        </div>
      </PrintFrame>

      <p className="no-print mx-auto max-w-[1100px] rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
        {t("cert.printHint")}
      </p>
    </div>
  );
}
