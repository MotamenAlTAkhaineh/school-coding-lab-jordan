import type { Lang } from "@/types";

/**
 * A date a parent would recognise.
 *
 * `ar-JO` rather than plain `ar` on purpose: it yields the Levantine month
 * names a Jordanian reader expects (كانون الثاني، شباط…) instead of the Gulf
 * set. Digits are forced to Latin because that is what Jordanian schools print.
 *
 * Formatting happens on the server so the string is identical before and after
 * hydration, and so a printed certificate never depends on the visitor's own
 * locale settings.
 */
export function formatDate(iso: string, lang: Lang): string {
  const locale = lang === "ar" ? "ar-JO-u-nu-latn" : "en-GB";
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}
