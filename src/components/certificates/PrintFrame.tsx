"use client";

import { Printer } from "lucide-react";

/**
 * Wraps a page region that is meant to survive Ctrl+P alone.
 *
 * The app shell (sidebar, header, chat widget) is rendered by a layout this
 * component knows nothing about, so hiding it by selector would break the first
 * time someone renames a class. Instead we hide *everything* with
 * `visibility: hidden` and switch visibility back on for this subtree only —
 * which works regardless of what the shell is made of, and, unlike
 * `display: none`, doesn't reflow the printed content out from under us.
 *
 * `margin: 0` on @page is what removes the browser's URL/date headers in
 * Chrome; there is no standards-track way to force it, so the print dialog's
 * "Headers and footers" checkbox remains the user's escape hatch.
 */
export function PrintFrame({
  orientation,
  children,
}: {
  orientation: "landscape" | "portrait";
  children: React.ReactNode;
}) {
  const css = `
    @media print {
      @page { size: A4 ${orientation}; margin: ${orientation === "landscape" ? "0" : "12mm"}; }

      html, body {
        background: #fff !important;
        /* Without this the ornate borders and tinted panels print as blank paper. */
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      body * { visibility: hidden !important; }
      #print-root, #print-root * { visibility: visible !important; }

      #print-root {
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        margin: 0;
        padding: 0;
      }

      .no-print { display: none !important; }

      /* A certificate broken across two sheets is worthless. */
      .print-sheet { break-inside: avoid; box-shadow: none !important; }
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div id="print-root">{children}</div>
    </>
  );
}

/** The one control that must never appear on the paper it triggers. */
export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" className="btn-primary no-print" onClick={() => window.print()}>
      <Printer className="h-4 w-4" />
      {label}
    </button>
  );
}
