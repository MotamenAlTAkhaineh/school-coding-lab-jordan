"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { markNotificationsRead } from "@/lib/data/actions-v03";
import { cn, formatDate } from "@/lib/utils";
import type { Notification } from "@/types";

const KIND_ICON: Record<Notification["kind"], string> = {
  badge: "🏅",
  quiz_due: "📝",
  announcement: "📣",
  feedback: "✍️",
  certificate: "🎓",
  project_like: "❤️",
  lesson_unlocked: "🔓",
};

export function NotificationBell({ items, unread }: { items: Notification[]; unread: number }) {
  const { t, lang, pick } = useI18n();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  /**
   * Which rows to draw as unread, frozen at the moment the panel opened.
   *
   * Opening the panel marks everything read on the server, and the resulting
   * refresh would otherwise wipe the highlighting out from under the student
   * while they are still reading it — so the "new" markers survive this one
   * viewing and are gone on the next.
   */
  const [highlighted, setHighlighted] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  function toggle() {
    if (open) {
      setOpen(false);
      return;
    }
    setHighlighted(items.filter((n) => !n.read).map((n) => n.id));
    setOpen(true);
    void markNotificationsRead();
  }

  return (
    <div className="relative" ref={wrapper}>
      <button
        type="button"
        onClick={toggle}
        aria-label={unread > 0 ? t("notif.unread", { count: unread }) : t("notif.open")}
        aria-expanded={open}
        className="btn-ghost relative"
      >
        <Bell className="h-5 w-5" />
        {unread > 0 && (
          // `end-*`/`-top` keeps the badge on the outer corner of the bell in
          // both writing directions.
          <span className="absolute -top-0.5 end-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute end-0 top-full z-40 mt-2 w-[min(20rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lift">
          <div className="border-b border-slate-100 px-4 py-3">
            <p className="text-sm font-semibold text-slate-900">{t("notif.title")}</p>
          </div>

          {items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-400">{t("notif.empty")}</p>
          ) : (
            <ul className="max-h-[22rem] overflow-y-auto">
              {items.map((n) => {
                const isNew = highlighted.includes(n.id);
                const row = (
                  <div
                    className={cn(
                      "flex items-start gap-3 px-4 py-3 text-start transition",
                      isNew ? "bg-brand-50/60 hover:bg-brand-50" : "hover:bg-slate-50",
                    )}
                  >
                    <span className="mt-0.5 text-lg leading-none">{KIND_ICON[n.kind]}</span>
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <span className="truncate">{pick(n.title_ar, n.title_en)}</span>
                        {isNew && (
                          <span className="shrink-0 rounded-full bg-brand-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                            {t("notif.new")}
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                        {pick(n.body_ar, n.body_en)}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-400">{formatDate(n.created_at, lang)}</p>
                    </div>
                  </div>
                );

                return (
                  <li key={n.id} className="border-b border-slate-50 last:border-b-0">
                    {n.href ? (
                      <Link href={n.href} onClick={() => setOpen(false)} className="block">
                        {row}
                      </Link>
                    ) : (
                      row
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
