import type { Metadata } from "next";
import { I18nProvider } from "@/lib/i18n/client";
import { dirFor, getLang } from "@/lib/i18n/server";
import "./globals.css";

export const metadata: Metadata = {
  title: "مختبر البرمجة المدرسي | School Coding Lab Jordan",
  description:
    "منصة تعليم البرمجة والذكاء الاصطناعي للمدارس الخاصة في الأردن — دروس، تمارين تفاعلية، اختبارات، مسابقات، وتقارير للإدارة.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // The language cookie is read on the server, so the very first paint is
  // already in the right language and direction — no flash of the wrong layout.
  const lang = await getLang();

  return (
    <html lang={lang} dir={dirFor(lang)}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <I18nProvider lang={lang}>{children}</I18nProvider>
      </body>
    </html>
  );
}
