import { requireSession } from "@/lib/auth/session";
import { getT } from "@/lib/i18n/server";
import { TRACKS, listCertificates, trackProgress } from "@/lib/data/queries";
import { issueCertificate } from "@/lib/data/actions-v03";
import { CertificatesView, type TrackCard } from "@/components/certificates/CertificatesView";
import { formatDate } from "@/components/certificates/format";

export default async function CertificatesPage() {
  const session = await requireSession();
  const { lang } = await getT();

  // Staff land here too — they see their own (empty) tracks rather than a 403,
  // which is the same choice requireRole makes everywhere else in the app.
  const issued = listCertificates(session.id);

  const tracks: TrackCard[] = TRACKS.map((track) => {
    const progress = trackProgress(session.id, track.code);
    const certificate = issued.find((c) => c.track === track.code);

    return {
      code: track.code,
      nameAr: track.name_ar,
      nameEn: track.name_en,
      icon: track.icon,
      done: progress.done,
      total: progress.total,
      earned: progress.earned,
      certificateId: certificate?.id ?? null,
      issuedAtLabel: certificate ? formatDate(certificate.issued_at, lang) : null,
    };
  });

  return <CertificatesView tracks={tracks} issueAction={issueCertificate} />;
}
