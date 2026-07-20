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
 *
 * The condition pattern allows one level of nested parentheses, because the
 * loops students actually write include calls — `while (queue.pop())`,
 * `for (let i = 0; i < arr.length(); i++)`. A flat `[^)]*` stops at the first
 * inner `)` and silently leaves exactly those loops unguarded, which is the
 * worst case: the guard looks present and isn't.
 */
function guardLoops(js: string): string {
  return js.replace(
    /\b(for|while)\s*\(((?:[^()]|\([^()]*\))*)\)\s*\{/g,
    "$1 ($2) { window.__scl_tick();",
  );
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

/**
 * Python runs through Pyodide — CPython compiled to WebAssembly — loaded from a
 * CDN *inside the same sandboxed iframe*. The security model is unchanged and
 * this is the point: the frame still has no `allow-same-origin`, so the Python
 * interpreter and everything a student runs in it live at an opaque origin with
 * no reach into our cookies, storage, or DOM. Still nothing executes on a
 * server.
 *
 * The costs, stated honestly because a school will hit both:
 *  - The runtime is a ~10 MB download on first run. It's cached afterwards, but
 *    the first Python lesson of the term will be slow on a school connection.
 *  - It needs internet. Unlike the HTML/CSS/JS lessons, the Python track is not
 *    usable offline, so the message below says so in plain Arabic rather than
 *    failing silently.
 *
 * `input()` is stubbed to return "" rather than blocking: a `while` loop around
 * a blocking prompt in a lab of twelve-year-olds is a room full of frozen tabs.
 */
const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";

function buildPythonDocument(code: string): string {
  // The student's source is embedded as a JSON string literal, so quotes,
  // backslashes and newlines in their code can't break out of the wrapper.
  //
  // JSON.stringify does NOT escape `/`, so a literal `</script>` inside a
  // Python string would still close our wrapper tag and inject markup into the
  // frame — the same hazard the JS path guards against below. The frame is
  // sandboxed with an opaque origin, so the blast radius is the student's own
  // preview, but the two paths should not disagree about a rule this simple.
  const source = JSON.stringify(code).replace(/<\/script/gi, "<\\/script");

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8" />
  <style>${CONSOLE_STYLES}
    #__scl_status { color: #64748b; font-size: 13px; padding: 4px 0; }
  </style>
</head>
<body>
<div id="__scl_status">جارٍ تحضير بايثون… (قد يستغرق بضع ثوانٍ في أول مرة)</div>
<div id="__scl_console"></div>
<script>
(function () {
  var out = document.getElementById("__scl_console");
  var status = document.getElementById("__scl_status");

  function write(text, kind) {
    var line = document.createElement("div");
    line.className = "scl-line scl-" + kind;
    line.textContent = text;
    out.appendChild(line);
  }

  function fail(message) {
    status.style.display = "none";
    write(message, "error");
  }

  var script = document.createElement("script");
  script.src = ${JSON.stringify(PYODIDE_CDN)};
  script.onerror = function () {
    fail("تعذّر تحميل بايثون. تأكد من اتصال الإنترنت — دروس بايثون تحتاج اتصالاً في أول تشغيل.");
  };
  script.onload = function () {
    loadPyodide({ stdout: function (t) { write(t, "log"); }, stderr: function (t) { write(t, "error"); } })
      .then(function (pyodide) {
        status.style.display = "none";
        // input() would block the single browser thread forever. Return an
        // empty string and say so, rather than hanging the student's tab.
        pyodide.runPython(
          "import builtins, sys, time\\n" +
          "def _scl_input(prompt=''):\\n" +
          "    if prompt: print(prompt)\\n" +
          "    print('(input() لا يعمل هنا — جرّب أن تسند القيمة مباشرة إلى متغيّر)')\\n" +
          "    return ''\\n" +
          "builtins.input = _scl_input\\n" +
          // The Python equivalent of the JS loop guard. An endless while on the
          // frame's only thread freezes the tab for good, and the first thing a
          // class of twelve-year-olds does with a loop is forget to advance it.
          // A trace hook fires per line, so a runaway loop raises after five
          // seconds and the student gets a sentence instead of a dead laptop.
          // (Pyodide's interrupt buffer would be cheaper but needs
          // SharedArrayBuffer, i.e. COOP/COEP headers we don't set.)
          "_scl_deadline = time.time() + 5\\n" +
          "def _scl_trace(frame, event, arg):\\n" +
          "    if time.time() > _scl_deadline:\\n" +
          "        raise TimeoutError('__SCL_TIMEOUT__')\\n" +
          "    return _scl_trace\\n" +
          "sys.settrace(_scl_trace)\\n"
        );
        try {
          pyodide.runPython(${source});
        } catch (e) {
          var message = String(e && e.message ? e.message : e).trim();

          if (message.indexOf("__SCL_TIMEOUT__") !== -1) {
            write("توقّف التنفيذ: يبدو أن لديك حلقة لا تنتهي! تأكد من أن العدّاد يتقدّم في كل دورة.", "error");
          } else {
            // Python tracebacks are long and end with the useful line; a
            // beginner needs that last line, not the interpreter's call stack.
            var lines = message.split("\\n").filter(function (l) { return l.trim(); });
            write("خطأ: " + (lines[lines.length - 1] || message), "error");
          }
        } finally {
          // Leaving the trace hook installed would tax every later run in this
          // frame, and the guard has already done its job for this one.
          try { pyodide.runPython("import sys\\nsys.settrace(None)\\n"); } catch (ignored) {}
        }
      })
      .catch(function () {
        fail("تعذّر تشغيل بايثون في المتصفح. حدّث الصفحة وحاول مرة أخرى.");
      });
  };
  document.body.appendChild(script);
})();
</script>
</body>
</html>`;
}

export function buildPreviewDocument(code: string, language: ExerciseLanguage): string {
  if (language === "python") return buildPythonDocument(code);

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
