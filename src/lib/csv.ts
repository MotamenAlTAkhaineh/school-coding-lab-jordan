/**
 * Client-side CSV download. Browser-only — call it from event handlers.
 *
 * The BOM prefix matters: without it, Excel on Windows misreads the Arabic
 * column headers as mojibake, and Excel is exactly where a principal will open
 * this file.
 */
export function downloadCsv(filename: string, rows: (string | number)[][]): void {
  const escape = (cell: string | number) => {
    const text = String(cell);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };

  const csv = "﻿" + rows.map((row) => row.map(escape).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}
