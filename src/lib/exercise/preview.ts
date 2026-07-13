import type { ExerciseLanguage } from "@/types";

/**
 * Builds the document we hand to the preview <iframe srcdoc>.
 *
 * Safety model for the MVP:
 *  - The iframe is sandboxed with `allow-scripts` ONLY. Crucially we do NOT add
 *    `allow-same-origin`, so the frame gets an opaque origin: student code can't
 *    touch our cookies, our localStorage, or the parent DOM. It can only draw
 *    inside its own box.
 *  - Nothing is ever executed on the server.
 *  - We wrap the student's JS in a loop guard, because the very first thing a
 *    class of twelve-year-olds does with `while` is hang the tab.
 */

const LOOP_GUARD = `
// Stop an accidental infinite loop from freezing the student's browser.
(function () {
  var start = Date.now();
  var origError = window.onerror;
  window.__scl_tick = function () {
    if (Date.now() - start > 2000) {
      throw new Error("__SCL_TIMEOUT__");
    }
  };
})();
`;

/**
 * Injects a tick call into the body of every loop. Crude but effective: a
 * runaway `while (true)` throws after two seconds instead of locking the tab.
 */
function guardLoops(js: string): string {
  return js.replace(/\b(for|while)\s*\(([^)]*)\)\s*\{/g, "$1 ($2) { window.__scl_tick();");
}

const CONSOLE_BRIDGE = `
// Mirror console output into the visible panel, and post it to the parent so the
// student sees their console.log output next to their code.
(function () {
  var out = document.getElementById("__scl_console");
  function render(args, kind) {
    var line = document.createElement("div");
    line.className = "scl-line scl-" + kind;
    line.textContent = args
      .map(function (a) {
        try {
          return typeof a === "object" ? JSON.stringify(a) : String(a);
        } catch (e) {
          return String(a);
        }
      })
      .join(" ");
    if (out) out.appendChild(line);
  }

  var nativeLog = console.log.bind(console);
  console.log = function () {
    var args = Array.prototype.slice.call(arguments);
    render(args, "log");
    nativeLog.apply(null, args);
  };

  window.onerror = function (message) {
    var text = String(message).indexOf("__SCL_TIMEOUT__") !== -1
      ? "توقّف التنفيذ: يبدو أن لديك حلقة لا تنتهي! تأكد من أن العدّاد يتقدّم (مثل i++)."
      : "خطأ: " + message;
    render([text], "error");
    return true;
  };
})();
`;

const CONSOLE_STYLES = `
  * { box-sizing: border-box; }
  body {
    font-family: "Cairo", "Segoe UI", system-ui, sans-serif;
    margin: 0;
    padding: 16px;
    color: #1e293b;
    background: #ffffff;
  }
  #__scl_console:not(:empty) {
    margin-top: 12px;
    padding: 12px;
    border-radius: 10px;
    background: #0f172a;
    color: #e2e8f0;
    font-family: "Fira Code", ui-monospace, monospace;
    font-size: 13px;
    line-height: 1.7;
    direction: ltr;
    text-align: left;
    white-space: pre-wrap;
    word-break: break-word;
  }
  .scl-error { color: #fca5a5; direction: rtl; text-align: right; }
`;

export function buildPreviewDocument(code: string, language: ExerciseLanguage): string {
  // HTML exercises may carry their own <style>/<script>; JS exercises are just a
  // script body. CSS-only exercises are authored as HTML with a <style> block,
  // so they take the same path.
  const isJs = language === "javascript";

  const body = isJs ? "" : code;
  // A literal `</script>` inside student JS would close our wrapper tag early.
  const script = isJs ? `${LOOP_GUARD}\n${guardLoops(code)}`.replace(/<\/script/gi, "<\\/script") : "";

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <style>${CONSOLE_STYLES}</style>
</head>
<body>
${body}
<div id="__scl_console"></div>
<script>${CONSOLE_BRIDGE}</script>
${script ? `<script>\ntry {\n${script}\n} catch (e) { window.onerror(e && e.message ? e.message : String(e)); }\n</script>` : ""}
</body>
</html>`;
}

/** The sandbox attribute we use everywhere student code runs. No same-origin. */
export const PREVIEW_SANDBOX = "allow-scripts";
