import { notFound } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { getT } from "@/lib/i18n/server";
import { TRACKS, findCertificate, findProfile } from "@/lib/data/queries";
import { CertificateSheet } from "@/components/certificates/CertificateSheet";
import { formatDate } from "@/components/certificates/format";

export default async function CertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireSession();
  const { lang } = await getT();
  const { id } = await params;

  const certificate = findCertificate(id);
  if (!certificate) notFound();

  // A certificate is the student's own record; staff may open it to reprint one
  // for a parent, but only inside their own school.
  const owner = findProfile(certificate.student_id);
  const sameSchool = owner?.school_id === session.school_id;
  const allowed =
    certificate.student_id === session.id || (sameSchool && session.role !== "student");
  if (!allowed) notFound();

  const track = TRACKS.find((t) => t.code === certificate.track);

  return (
    <CertificateSheet
      data={{
        // Read from the certificate row, not the profile: these fields were
        // frozen at issue time precisely so a reprint matches the original.
        studentName: certificate.student_name,
        schoolName: certificate.school_name,
        trackNameAr: track?.name_ar ?? "",
        trackNameEn: track?.name_en ?? "",
        trackIcon: track?.icon ?? "🎓",
        scorePercent: certificate.score_percent,
        issuedAtLabel: formatDate(certificate.issued_at, lang),
        serial: certificate.serial,
      }}
    />
  );
}
