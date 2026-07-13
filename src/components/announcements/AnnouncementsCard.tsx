"use client";

import { Megaphone } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, EmptyState } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import type { AnnouncementRow } from "@/lib/data/queries";

/** Read-only announcements list, shared by the student and teacher dashboards. */
export function AnnouncementsCard({
  items,
  action,
}: {
  items: AnnouncementRow[];
  action?: React.ReactNode;
}) {
  const { t, lang } = useI18n();

  return (
    <Card>
      <CardHeader title={t("ann.title")} icon={<Megaphone className="h-[18px] w-[18px]" />} action={action} />

      {items.length === 0 ? (
        <EmptyState icon="📣" message={t("ann.empty")} />
      ) : (
        <div className="space-y-3">
          {items.map((a) => (
            <div key={a.id} className="rounded-xl border border-slate-100 p-3.5 transition hover:border-brand-200">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-slate-800">{a.title}</p>
                {a.class_id === null && <Chip tone="brand">{t("ann.school")}</Chip>}
              </div>
              {a.body && <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{a.body}</p>}
              <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-400">
                <span>{a.authorAvatar}</span>
                {a.authorName} · {formatDate(a.created_at, lang)}
              </p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
