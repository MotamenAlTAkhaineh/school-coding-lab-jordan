import type { ExerciseLanguage } from "@/types";

/**
 * Starter code for each language in the free playground.
 *
 * These are not empty files on purpose. An empty editor is a blank page, and a
 * blank page is where curiosity goes to die at eleven years old — every starter
 * below already runs, already does something visibly fun, and invites one small
 * edit (a name, a number, a colour) as the first thing the student changes.
 *
 * They are authored the same way the lesson exercises are: HTML and CSS as
 * document fragments, because `buildPreviewDocument` supplies the surrounding
 * <html>/<body> itself.
 */
export const STARTERS: Record<ExerciseLanguage, string> = {
  html: `<h1>أهلاً بك في مختبرك الحر! 👋</h1>

<p>هذه صفحتك أنت. غيّر أي كلمة واضغط «شغّل الكود».</p>

<ul>
  <li>بدّل النص بين الوسوم</li>
  <li>أضف صورة أو رابطاً</li>
  <li>جرّب وسماً جديداً لم تستخدمه من قبل</li>
</ul>

<button onclick="alert('يعمل! 🎉')">اضغطني</button>
`,

  css: `<style>
  body {
    background: #0f172a;
    color: #f8fafc;
    font-family: system-ui, sans-serif;
    text-align: center;
  }

  .box {
    display: inline-block;
    width: 110px;
    height: 110px;
    margin: 10px;
    border-radius: 24px;
    transition: transform 0.3s;
  }

  /* مرّر الفأرة فوق أي مربّع */
  .box:hover {
    transform: scale(1.15) rotate(8deg);
  }

  .one { background: #3b66f6; }
  .two { background: #f59e0b; }
  .three { background: linear-gradient(135deg, #ec4899, #8b5cf6); }
</style>

<h2>غيّر الألوان كما تحب</h2>

<div class="box one"></div>
<div class="box two"></div>
<div class="box three"></div>
`,

  javascript: `// اكتب هنا، وستظهر النتيجة في الصندوق الأسود بالأسفل.

console.log("لنعدّ معاً:");

for (let i = 1; i <= 5; i++) {
  console.log(i + " × 3 = " + i * 3);
}

const friends = ["سارة", "عمر", "ليان"];

for (const name of friends) {
  console.log("أهلاً يا " + name + " 👋");
}
`,

  python: `# جدول الضرب — غيّر الرقم وشغّل الكود

number = 7

print("جدول ضرب الرقم", number)

for i in range(1, 11):
    print(i, "x", number, "=", i * number)

print("جرّب رقماً آخر!")
`,
};

export const PLAYGROUND_LANGUAGES: ExerciseLanguage[] = ["html", "css", "javascript", "python"];
