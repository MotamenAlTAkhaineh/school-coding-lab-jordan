import { cookies } from "next/headers";
import type { Lang } from "@/types";
import { getDictionary, translate, type Dict } from "./dictionaries";

export const LANG_COOKIE = "scl_lang";
export const DEFAULT_LANG: Lang = "ar";

/** Reads the language cookie. Arabic-first: anything unrecognised falls back to `ar`. */
export async function getLang(): Promise<Lang> {
  const store = await cookies();
  const value = store.get(LANG_COOKIE)?.value;
  return value === "en" ? "en" : DEFAULT_LANG;
}

export function dirFor(lang: Lang): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}

/** Server-component translator. */
export async function getT(): Promise<{
  lang: Lang;
  dict: Dict;
  t: (key: string, vars?: Record<string, string | number>) => string;
}> {
  const lang = await getLang();
  const dict = getDictionary(lang);
  return { lang, dict, t: (key, vars) => translate(dict, key, vars) };
}
