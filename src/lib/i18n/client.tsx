"use client";

import { createContext, useCallback, useContext, useMemo, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Lang } from "@/types";
import { getDictionary, translate } from "./dictionaries";

interface I18nValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  t: (key: string, vars?: Record<string, string | number>) => string;
  /** Picks the Arabic or English field of a bilingual record. */
  pick: <T>(ar: T, en: T) => T;
  setLang: (lang: Lang) => void;
  switching: boolean;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const router = useRouter();
  const [switching, startTransition] = useTransition();

  const setLang = useCallback(
    (next: Lang) => {
      // A cookie (rather than a route segment) keeps every URL language-agnostic,
      // so a link shared between an Arabic and an English user still works.
      document.cookie = `scl_lang=${next}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
      startTransition(() => router.refresh());
    },
    [router],
  );

  const value = useMemo<I18nValue>(() => {
    const dict = getDictionary(lang);
    return {
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      t: (key, vars) => translate(dict, key, vars),
      pick: (ar, en) => (lang === "ar" ? ar : en),
      setLang,
      switching,
    };
  }, [lang, setLang, switching]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
