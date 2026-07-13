import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a date for display without pulling in a date library. */
export function formatDate(iso: string | null, lang: "ar" | "en"): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString(lang === "ar" ? "ar-JO" : "en-GB", {
    day: "numeric",
    month: "short",
  });
}

/** "3 days", "5 hours", "12 minutes" — for competition countdowns. */
export function timeUntil(iso: string, lang: "ar" | "en"): string {
  const ms = new Date(iso).getTime() - Date.now();
  if (ms <= 0) return lang === "ar" ? "انتهت" : "ended";

  const hours = Math.floor(ms / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);

  if (days >= 1) return lang === "ar" ? `${days} يوم` : `${days} day${days > 1 ? "s" : ""}`;
  if (hours >= 1) return lang === "ar" ? `${hours} ساعة` : `${hours} hour${hours > 1 ? "s" : ""}`;

  const minutes = Math.max(1, Math.floor(ms / (1000 * 60)));
  return lang === "ar" ? `${minutes} دقيقة` : `${minutes} min`;
}

/** Colour ramp shared by every progress bar in the product. */
export function progressColor(percent: number): string {
  if (percent >= 75) return "bg-emerald-500";
  if (percent >= 50) return "bg-brand-500";
  if (percent >= 25) return "bg-amber-500";
  return "bg-rose-400";
}
