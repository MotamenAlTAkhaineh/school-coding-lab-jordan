"use client";

import { Languages } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";

/** Flips the whole document between Arabic (RTL) and English (LTR). */
export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, t, setLang, switching } = useI18n();

  return (
    <button
      type="button"
      onClick={() => setLang(lang === "ar" ? "en" : "ar")}
      disabled={switching}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-brand-300 hover:text-brand-700 disabled:opacity-60",
        className,
      )}
      aria-label="Switch language"
    >
      <Languages className="h-4 w-4" />
      {t("common.language")}
    </button>
  );
}
