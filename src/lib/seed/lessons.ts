import type { Lesson, Quiz } from "@/types";
// Explicit .ts extension: scripts/generate-seed.mjs loads this module through
// Node's ESM loader, which (unlike the bundler) will not guess it.
import { PYTHON_LESSONS, PYTHON_QUIZZES } from "./lessons-python.ts";

/**
 * The ten seeded lessons. Content is authored Arabic-first; the English side is
 * a faithful translation, not a placeholder, because bilingual schools switch
 * between the two mid-lesson.
 *
 * Every lesson ships with content steps, a worked example, an auto-checked
 * exercise, and a quiz — that is the unit a teacher assigns for one period.
 */
const CORE_LESSONS: Lesson[] = [
  // ── 1 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-1",
    slug: "computational-thinking",
    title_ar: "مقدمة في التفكير البرمجي",
    title_en: "Introduction to Computational Thinking",
    description_ar: "كيف يفكّر المبرمج؟ نتعلّم تفكيك المشكلة إلى خطوات صغيرة واضحة قبل أن نكتب أي كود.",
    description_en: "How does a programmer think? Break a problem into small, clear steps before writing any code.",
    difficulty: "beginner",
    grade_level: 5,
    estimated_minutes: 35,
    position: 1,
    icon: "🧠",
    quiz_id: "qz-1",
    steps: [
      {
        id: "st-1-1",
        lesson_id: "lsn-1",
        position: 1,
        type: "content",
        title_ar: "ما هو التفكير البرمجي؟",
        title_en: "What is computational thinking?",
        body_ar:
          "التفكير البرمجي ليس كتابة أكواد. إنه طريقة في التفكير تستخدمها كل يوم دون أن تنتبه.\n\nعندما تحضّر حقيبتك المدرسية، أنت تتبع خطوات مرتّبة: تفتح الحقيبة، تراجع جدول الحصص، تضع الكتب المطلوبة، تغلق الحقيبة. هذا بالضبط ما نفعله في البرمجة.\n\nالحاسوب سريع جداً، لكنه لا يفهم إلا الخطوات الواضحة. لن يفهم «رتّب غرفتك»، لكنه سيفهم «ضع كل كتاب على الرف».",
        body_en:
          "Computational thinking is not writing code. It's a way of thinking you already use every day without noticing.\n\nWhen you pack your school bag you follow ordered steps: open the bag, check the timetable, put in the books you need, close the bag. That is exactly what we do in programming.\n\nA computer is very fast, but it only understands clear steps. It will never understand \"tidy your room\" — but it will understand \"put each book on the shelf\".",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-1-2",
        lesson_id: "lsn-1",
        position: 2,
        type: "content",
        title_ar: "المهارات الأربع",
        title_en: "The four skills",
        body_ar:
          "1. التفكيك: قسّم المشكلة الكبيرة إلى مشاكل صغيرة. «اصنع كعكة» تصبح: أحضر المكوّنات، اخلطها، اخبزها.\n\n2. البحث عن الأنماط: لاحظ ما يتكرر. كل الكعك يحتاج طحيناً وسكراً وحرارة.\n\n3. التجريد: تجاهل التفاصيل غير المهمة. لون الصحن لا يؤثر على طعم الكعكة.\n\n4. الخوارزمية: اكتب الخطوات بالترتيب الصحيح، خطوة خطوة.",
        body_en:
          "1. Decomposition: split a big problem into small ones. \"Bake a cake\" becomes: gather ingredients, mix them, bake them.\n\n2. Pattern recognition: notice what repeats. Every cake needs flour, sugar, and heat.\n\n3. Abstraction: ignore the details that don't matter. The colour of the plate doesn't change the taste.\n\n4. Algorithm: write the steps in the right order, one at a time.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-1-3",
        lesson_id: "lsn-1",
        position: 3,
        type: "example",
        title_ar: "مثال: خطوات تحضير كوب شاي",
        title_en: "Example: steps to make a cup of tea",
        body_ar:
          "لاحظ كيف نكتب الخطوات في قائمة مرتّبة. في HTML نستخدم الوسم <ol> للقوائم المرتّبة، وكل خطوة داخل وسم <li>.",
        body_en:
          "Notice how we write the steps as an ordered list. In HTML we use the <ol> tag for ordered lists, and each step goes inside an <li> tag.",
        example_code: `<h1>كيف أحضّر كوب شاي</h1>
<ol>
  <li>اغلِ الماء</li>
  <li>ضع كيس الشاي في الكوب</li>
  <li>اسكب الماء الساخن</li>
  <li>انتظر دقيقتين</li>
</ol>`,
        example_language: "html",
      },
    ],
    exercise: {
      id: "ex-1",
      lesson_id: "lsn-1",
      language: "html",
      title_ar: "اكتب خوارزمية يومك الصباحي",
      title_en: "Write the algorithm for your morning",
      instructions_ar:
        "اكتب صفحة تشرح خطوات استعدادك للمدرسة صباحاً.\n\nالمطلوب:\n1. عنوان رئيسي باستخدام الوسم <h1>.\n2. قائمة مرتّبة باستخدام الوسم <ol>.\n3. أربع خطوات على الأقل، كل خطوة داخل وسم <li>.\n\nتذكّر: الخطوات يجب أن تكون واضحة ومرتّبة — الحاسوب لا يخمّن!",
      instructions_en:
        "Write a page that explains how you get ready for school in the morning.\n\nRequirements:\n1. A main heading using the <h1> tag.\n2. An ordered list using the <ol> tag.\n3. At least four steps, each inside an <li> tag.\n\nRemember: the steps must be clear and in order — a computer never guesses!",
      starter_code: `<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
`,
      checks: [
        {
          id: "c-1-1",
          kind: "regex",
          // `[^\s.<]` rather than `\S`: the starter template contains <h1>...</h1>,
          // and a student who changed nothing should not be credited with a heading.
          pattern: "<h1>\\s*[^\\s.<][\\s\\S]*?</h1>",
          label_ar: "يوجد عنوان <h1> غير فارغ",
          label_en: "A non-empty <h1> heading",
          hint_ar: "انتبه للوسم المطلوب: ضع عنوان صفحتك بين <h1> و </h1>.",
          hint_en: "Check the required tag: put your page title between <h1> and </h1>.",
        },
        {
          id: "c-1-2",
          kind: "contains",
          pattern: "<ol",
          label_ar: "يوجد قائمة مرتّبة <ol>",
          label_en: "An ordered list <ol>",
          hint_ar: "القائمة المرتّبة تبدأ بالوسم <ol> وتنتهي بـ </ol>.",
          hint_en: "An ordered list opens with <ol> and closes with </ol>.",
        },
        {
          id: "c-1-3",
          kind: "regex",
          pattern: "(<li>\\s*[^\\s.<][\\s\\S]*?</li>[\\s\\S]*?){4,}",
          label_ar: "أربع خطوات <li> على الأقل",
          label_en: "At least four <li> steps",
          hint_ar: "عدّ خطواتك: تحتاج أربع خطوات على الأقل، كل واحدة داخل <li> ... </li>.",
          hint_en: "Count your steps: you need at least four, each inside <li> ... </li>.",
        },
      ],
      hints_ar: [
        "ابدأ بالعنوان. ما اسم خوارزميتك؟ مثلاً: «كيف أستعد للمدرسة».",
        "بعد العنوان، افتح الوسم <ol> واتركه فارغاً مؤقتاً. سنملؤه بالخطوات.",
        "كل خطوة تكتب هكذا: <li>أستيقظ من النوم</li>. كرّر ذلك أربع مرات بخطوات مختلفة.",
      ],
      hints_en: [
        "Start with the heading. What is your algorithm called? For example: \"How I get ready for school\".",
        "After the heading, open an <ol> tag and leave it empty for now. We'll fill it with steps.",
        "Each step looks like this: <li>I wake up</li>. Repeat it four times with different steps.",
      ],
      points: 20,
    },
  },

  // ── 2 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-2",
    slug: "what-is-an-algorithm",
    title_ar: "ما هي الخوارزمية؟",
    title_en: "What is an Algorithm?",
    description_ar: "الخوارزمية وصفة دقيقة يتبعها الحاسوب. نتعلّم كتابتها بالترتيب الصحيح ونكتشف أثر تغيير الترتيب.",
    description_en: "An algorithm is a precise recipe the computer follows. Learn to order the steps — and see what breaks when you don't.",
    difficulty: "beginner",
    grade_level: 5,
    estimated_minutes: 35,
    position: 2,
    icon: "📋",
    quiz_id: "qz-2",
    steps: [
      {
        id: "st-2-1",
        lesson_id: "lsn-2",
        position: 1,
        type: "content",
        title_ar: "تعريف بسيط",
        title_en: "A simple definition",
        body_ar:
          "الخوارزمية: مجموعة خطوات محدّدة، مرتّبة، ومنتهية، تحلّ مشكلة معيّنة.\n\nثلاث كلمات مهمة:\n\n• محدّدة: كل خطوة واضحة، لا تحتمل تفسيرين.\n• مرتّبة: الترتيب يهم. لا يمكنك أن تلبس حذاءك قبل جوربك.\n• منتهية: تصل إلى نهاية، ولا تدور إلى الأبد.\n\nكلمة «خوارزمية» مشتقة من اسم العالم المسلم محمد بن موسى الخوارزمي، الذي عاش في القرن التاسع الميلادي.",
        body_en:
          "An algorithm is a set of steps that are precise, ordered, and finite, and that solve a specific problem.\n\nThree important words:\n\n• Precise: every step is unambiguous.\n• Ordered: order matters. You can't put your shoes on before your socks.\n• Finite: it reaches an end — it doesn't run forever.\n\nThe word \"algorithm\" comes from the name of the Muslim scholar Muhammad ibn Musa al-Khwarizmi, who lived in the 9th century.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-2-2",
        lesson_id: "lsn-2",
        position: 2,
        type: "content",
        title_ar: "الترتيب يغيّر كل شيء",
        title_en: "Order changes everything",
        body_ar:
          "جرّب أن تقرأ هاتين الخوارزميتين:\n\nالأولى: 1) افتح الباب 2) ادخل الغرفة.\nالثانية: 1) ادخل الغرفة 2) افتح الباب.\n\nنفس الخطوتين، لكن الثانية مستحيلة! الحاسوب سينفّذ ما تكتبه بالضبط، حتى لو كان بلا معنى. لذلك المبرمج الجيد يراجع الترتيب قبل التشغيل.",
        body_en:
          "Read these two algorithms:\n\nFirst: 1) Open the door 2) Walk into the room.\nSecond: 1) Walk into the room 2) Open the door.\n\nSame two steps, but the second one is impossible! A computer executes exactly what you write, even when it makes no sense. That's why a good programmer checks the order before running anything.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-2-3",
        lesson_id: "lsn-2",
        position: 3,
        type: "example",
        title_ar: "مثال: خوارزمية البحث عن أكبر رقم",
        title_en: "Example: an algorithm to find the largest number",
        body_ar:
          "هذه خوارزمية مكتوبة بالكلمات (نسميها «شبه كود»). لاحظ كيف أن كل سطر خطوة واحدة واضحة.",
        body_en:
          "This algorithm is written in words (we call it \"pseudocode\"). Notice that every line is one clear step.",
        example_code: `الخطوة 1: ضع الرقم الأول في صندوق اسمه "الأكبر"
الخطوة 2: انظر إلى الرقم التالي
الخطوة 3: إذا كان أكبر من "الأكبر"، ضعه في الصندوق
الخطوة 4: كرّر الخطوتين 2 و 3 حتى تنتهي الأرقام
الخطوة 5: الرقم في الصندوق هو الأكبر`,
        example_language: "html",
      },
    ],
    exercise: {
      id: "ex-2",
      lesson_id: "lsn-2",
      language: "html",
      title_ar: "خوارزمية عبور الشارع",
      title_en: "The crossing-the-street algorithm",
      instructions_ar:
        "اكتب صفحة فيها خوارزمية عبور الشارع بأمان.\n\nالمطلوب:\n1. عنوان <h1> يحمل اسم الخوارزمية.\n2. فقرة <p> تشرح الهدف من الخوارزمية.\n3. قائمة مرتّبة <ol> فيها خمس خطوات <li> على الأقل.\n\nانتبه للترتيب — خطوة «انظر يميناً ويساراً» يجب أن تأتي قبل «اعبر»!",
      instructions_en:
        "Write a page containing an algorithm for crossing the street safely.\n\nRequirements:\n1. An <h1> heading naming the algorithm.\n2. A <p> paragraph explaining its purpose.\n3. An ordered list <ol> with at least five <li> steps.\n\nMind the order — \"look both ways\" must come before \"cross\"!",
      starter_code: `<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
`,
      checks: [
        {
          id: "c-2-1",
          kind: "regex",
          // `[^\s.<]` rather than `\S`: the starter template contains <h1>...</h1>,
          // and a student who changed nothing should not be credited with a heading.
          pattern: "<h1>\\s*[^\\s.<][\\s\\S]*?</h1>",
          label_ar: "عنوان <h1> غير فارغ",
          label_en: "A non-empty <h1>",
          hint_ar: "انتبه للوسم المطلوب: العنوان بين <h1> و </h1>.",
          hint_en: "Check the required tag: the title goes between <h1> and </h1>.",
        },
        {
          id: "c-2-2",
          kind: "regex",
          pattern: "<p>\\s*[^\\s.<][\\s\\S]*?</p>",
          label_ar: "فقرة <p> غير فارغة",
          label_en: "A non-empty <p>",
          hint_ar: "أضف فقرة تشرح هدف الخوارزمية بين <p> و </p>.",
          hint_en: "Add a paragraph explaining the goal between <p> and </p>.",
        },
        {
          id: "c-2-3",
          kind: "regex",
          pattern: "(<li>\\s*[^\\s.<][\\s\\S]*?</li>[\\s\\S]*?){5,}",
          label_ar: "خمس خطوات <li> على الأقل",
          label_en: "At least five <li> steps",
          hint_ar: "تحتاج خمس خطوات. عدّ وسوم <li> في كودك.",
          hint_en: "You need five steps. Count the <li> tags in your code.",
        },
      ],
      hints_ar: [
        "فكّر أولاً بالخطوات على ورقة، ثم اكتبها. ما أول شيء تفعله قبل أن تعبر؟",
        "الفقرة <p> تجيب عن سؤال: لماذا نحتاج هذه الخوارزمية؟ مثلاً: «لنعبر الشارع بأمان».",
        "خطوات مقترحة: قف على الرصيف، انظر يساراً، انظر يميناً، تأكد أن الطريق خالٍ، اعبر بهدوء.",
      ],
      hints_en: [
        "Think through the steps on paper first, then write them. What's the very first thing you do?",
        "The <p> answers: why do we need this algorithm? For example: \"To cross the street safely\".",
        "Suggested steps: stand on the pavement, look left, look right, check the road is clear, walk across calmly.",
      ],
      points: 20,
    },
  },

  // ── 3 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-3",
    slug: "html-first-page",
    title_ar: "HTML: بناء أول صفحة",
    title_en: "HTML: Build Your First Page",
    description_ar: "HTML هو هيكل الصفحة. نتعلّم الوسوم الأساسية ونبني أول صفحة ويب حقيقية.",
    description_en: "HTML is the skeleton of a page. Learn the core tags and build your first real web page.",
    difficulty: "beginner",
    grade_level: 6,
    estimated_minutes: 45,
    position: 3,
    icon: "🏗️",
    quiz_id: "qz-3",
    steps: [
      {
        id: "st-3-1",
        lesson_id: "lsn-3",
        position: 1,
        type: "content",
        title_ar: "ما هو HTML؟",
        title_en: "What is HTML?",
        body_ar:
          "HTML اختصار لـ HyperText Markup Language، أي «لغة ترميز النص التشعّبي».\n\nتخيّل أنك تبني بيتاً: HTML هو الجدران والأبواب والنوافذ — الهيكل. لاحقاً سنستخدم CSS للدهان والتنسيق، و JavaScript للكهرباء والحركة.\n\nHTML ليست لغة برمجة، بل لغة وصف. نحن نصف للمتصفح: «هذا عنوان»، «هذه فقرة»، «هذه صورة».",
        body_en:
          "HTML stands for HyperText Markup Language.\n\nImagine building a house: HTML is the walls, doors, and windows — the structure. Later we'll use CSS for the paint and styling, and JavaScript for the electricity and movement.\n\nHTML isn't a programming language, it's a description language. We tell the browser: \"this is a heading\", \"this is a paragraph\", \"this is an image\".",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-3-2",
        lesson_id: "lsn-3",
        position: 2,
        type: "content",
        title_ar: "الوسوم (Tags)",
        title_en: "Tags",
        body_ar:
          "الوسم يُكتب بين قوسين < و >، وغالباً يأتي على شكل زوج: وسم فتح ووسم إغلاق.\n\n<h1>مرحباً</h1>\n\nهنا <h1> وسم الفتح، و </h1> وسم الإغلاق (لاحظ الشرطة المائلة /). ما بينهما هو المحتوى.\n\nأهم الوسوم:\n\n• <h1> إلى <h6>: عناوين، من الأكبر إلى الأصغر.\n• <p>: فقرة نصية.\n• <ul> و <ol>: قوائم غير مرتّبة ومرتّبة.\n• <li>: عنصر داخل قائمة.\n• <img>: صورة (لا يحتاج وسم إغلاق).\n• <a>: رابط.",
        body_en:
          "A tag is written between < and >, and usually comes as a pair: an opening tag and a closing tag.\n\n<h1>Hello</h1>\n\nHere <h1> is the opening tag and </h1> is the closing tag (note the slash /). What sits between them is the content.\n\nThe most important tags:\n\n• <h1> to <h6>: headings, largest to smallest.\n• <p>: a paragraph of text.\n• <ul> and <ol>: unordered and ordered lists.\n• <li>: an item inside a list.\n• <img>: an image (no closing tag needed).\n• <a>: a link.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-3-3",
        lesson_id: "lsn-3",
        position: 3,
        type: "example",
        title_ar: "مثال: صفحة تعريف بسيطة",
        title_en: "Example: a simple profile page",
        body_ar: "هذه صفحة كاملة. جرّب أن تقرأها سطراً سطراً وتتخيّل شكلها قبل أن ترى النتيجة.",
        body_en: "This is a complete page. Read it line by line and picture the result before you see it.",
        example_code: `<h1>صفحتي الأولى</h1>
<p>مرحباً! اسمي سارة، وأنا في الصف السادس.</p>

<h2>هواياتي</h2>
<ul>
  <li>القراءة</li>
  <li>كرة السلة</li>
  <li>البرمجة</li>
</ul>

<a href="https://www.jo">موقعي المفضل</a>`,
        example_language: "html",
      },
    ],
    exercise: {
      id: "ex-3",
      lesson_id: "lsn-3",
      language: "html",
      title_ar: "ابنِ صفحة التعريف الخاصة بك",
      title_en: "Build your own profile page",
      instructions_ar:
        "ابنِ صفحة تعرّف بنفسك — استخدم اسمك الأول فقط، لا تكتب أي معلومات شخصية أخرى.\n\nالمطلوب:\n1. عنوان رئيسي <h1>.\n2. فقرة <p> تعرّف بك.\n3. عنوان فرعي <h2> لهواياتك.\n4. قائمة غير مرتّبة <ul> فيها ثلاثة عناصر <li> على الأقل.\n\nاضغط «شغّل الكود» لترى صفحتك، ثم «تحقق من الحل».",
      instructions_en:
        "Build a page that introduces you — use your first name only, and no other personal details.\n\nRequirements:\n1. A main heading <h1>.\n2. A <p> paragraph introducing you.\n3. An <h2> subheading for your hobbies.\n4. An unordered list <ul> with at least three <li> items.\n\nHit \"Run code\" to see your page, then \"Check answer\".",
      starter_code: `<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
`,
      checks: [
        {
          id: "c-3-1",
          kind: "regex",
          // `[^\s.<]` rather than `\S`: the starter template contains <h1>...</h1>,
          // and a student who changed nothing should not be credited with a heading.
          pattern: "<h1>\\s*[^\\s.<][\\s\\S]*?</h1>",
          label_ar: "عنوان رئيسي <h1>",
          label_en: "A main heading <h1>",
          hint_ar: "انتبه للوسم المطلوب: <h1> ... </h1>.",
          hint_en: "Check the required tag: <h1> ... </h1>.",
        },
        {
          id: "c-3-2",
          kind: "regex",
          pattern: "<p>\\s*[^\\s.<][\\s\\S]*?</p>",
          label_ar: "فقرة <p> غير فارغة",
          label_en: "A non-empty <p>",
          hint_ar: "الفقرة تُكتب بين <p> و </p>، ويجب أن تحتوي نصاً.",
          hint_en: "A paragraph goes between <p> and </p>, and must contain text.",
        },
        {
          id: "c-3-3",
          kind: "regex",
          pattern: "<h2>\\s*[^\\s.<][\\s\\S]*?</h2>",
          label_ar: "عنوان فرعي <h2>",
          label_en: "A subheading <h2>",
          hint_ar: "العنوان الفرعي هو <h2> وليس <h1>. لاحظ الرقم.",
          hint_en: "The subheading is <h2>, not <h1>. Watch the number.",
        },
        {
          id: "c-3-4",
          kind: "contains",
          pattern: "<ul",
          label_ar: "قائمة غير مرتّبة <ul>",
          label_en: "An unordered list <ul>",
          hint_ar: "القائمة غير المرتّبة تبدأ بـ <ul> (وليس <ol>).",
          hint_en: "An unordered list starts with <ul> (not <ol>).",
        },
        {
          id: "c-3-5",
          kind: "regex",
          pattern: "(<li>\\s*[^\\s.<][\\s\\S]*?</li>[\\s\\S]*?){3,}",
          label_ar: "ثلاثة عناصر <li> على الأقل",
          label_en: "At least three <li> items",
          hint_ar: "تحتاج ثلاث هوايات على الأقل، كل واحدة داخل <li>.",
          hint_en: "You need at least three hobbies, each inside an <li>.",
        },
      ],
      hints_ar: [
        "ابدأ بالعنوان: <h1>اسمي ...</h1>. استخدم اسمك الأول فقط.",
        "بعد الفقرة، أضف <h2>هواياتي</h2>، ثم افتح <ul> تحته مباشرة.",
        "كل هواية تُكتب هكذا: <li>القراءة</li>. لا تنسَ إغلاق القائمة بـ </ul>.",
      ],
      hints_en: [
        "Start with the heading: <h1>My name is ...</h1>. First name only.",
        "After the paragraph, add <h2>My hobbies</h2>, then open a <ul> right underneath it.",
        "Each hobby looks like: <li>Reading</li>. Don't forget to close the list with </ul>.",
      ],
      points: 30,
    },
  },

  // ── 4 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-4",
    slug: "css-styling",
    title_ar: "CSS: تنسيق الصفحة",
    title_en: "CSS: Styling the Page",
    description_ar: "الألوان والخطوط والمسافات. نحوّل صفحة عادية إلى صفحة جميلة باستخدام CSS.",
    description_en: "Colours, fonts, and spacing. Turn a plain page into a beautiful one with CSS.",
    difficulty: "beginner",
    grade_level: 6,
    estimated_minutes: 45,
    position: 4,
    icon: "🎨",
    quiz_id: "qz-4",
    steps: [
      {
        id: "st-4-1",
        lesson_id: "lsn-4",
        position: 1,
        type: "content",
        title_ar: "ما هو CSS؟",
        title_en: "What is CSS?",
        body_ar:
          "CSS اختصار لـ Cascading Style Sheets، أي «صفحات الأنماط المتتالية».\n\nإذا كان HTML هو هيكل البيت، فـ CSS هو الدهان والأثاث والإضاءة. نفس الهيكل يمكن أن يبدو بألف شكل مختلف.\n\nنكتب CSS داخل وسم <style> في صفحة HTML.",
        body_en:
          "CSS stands for Cascading Style Sheets.\n\nIf HTML is the structure of the house, CSS is the paint, the furniture, and the lighting. The same structure can look a thousand different ways.\n\nWe write CSS inside a <style> tag in the HTML page.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-4-2",
        lesson_id: "lsn-4",
        position: 2,
        type: "content",
        title_ar: "القاعدة (Rule)",
        title_en: "The rule",
        body_ar:
          "كل قاعدة CSS لها جزآن: المُحدِّد (أي عنصر نريد تنسيقه) والخصائص (كيف ننسّقه).\n\nh1 {\n  color: blue;\n}\n\nهنا h1 هو المُحدِّد، و color هي الخاصية، و blue هي القيمة. لا تنسَ الفاصلة المنقوطة ; بعد كل خاصية!\n\nأشهر الخصائص:\n\n• color: لون النص.\n• background-color: لون الخلفية.\n• font-size: حجم الخط.\n• text-align: محاذاة النص (center, right, left).\n• padding: مسافة داخلية.\n• margin: مسافة خارجية.",
        body_en:
          "Every CSS rule has two parts: the selector (which element we're styling) and the declarations (how we style it).\n\nh1 {\n  color: blue;\n}\n\nHere h1 is the selector, color is the property, and blue is the value. Don't forget the semicolon ; after each declaration!\n\nThe most common properties:\n\n• color: text colour.\n• background-color: background colour.\n• font-size: text size.\n• text-align: alignment (center, right, left).\n• padding: space inside.\n• margin: space outside.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-4-3",
        lesson_id: "lsn-4",
        position: 3,
        type: "example",
        title_ar: "مثال: بطاقة ملوّنة",
        title_en: "Example: a coloured card",
        body_ar: "لاحظ وسم <style> في الأعلى، وكيف تؤثر كل قاعدة على العنصر المقابل لها.",
        body_en: "Notice the <style> tag at the top, and how each rule affects its matching element.",
        example_code: `<style>
  body {
    font-family: sans-serif;
    background-color: #eef4ff;
    padding: 20px;
  }
  h1 {
    color: #2546eb;
    text-align: center;
  }
  p {
    color: #475569;
    font-size: 18px;
  }
</style>

<h1>مرحباً بالألوان!</h1>
<p>هذه الفقرة منسّقة باستخدام CSS.</p>`,
        example_language: "html",
      },
    ],
    exercise: {
      id: "ex-4",
      lesson_id: "lsn-4",
      language: "html",
      title_ar: "نسّق صفحتك",
      title_en: "Style your page",
      instructions_ar:
        "أضف تنسيقاً للصفحة الجاهزة أمامك.\n\nالمطلوب:\n1. وسم <style> في أعلى الصفحة.\n2. خاصية color لتلوين النص.\n3. خاصية background-color للخلفية.\n4. خاصية text-align لمحاذاة العنوان.\n\nجرّب ألواناً مختلفة وشاهد النتيجة مباشرة في المعاينة!",
      instructions_en:
        "Add styling to the page in front of you.\n\nRequirements:\n1. A <style> tag at the top of the page.\n2. A color property to colour the text.\n3. A background-color property for the background.\n4. A text-align property to align the heading.\n\nTry different colours and watch the preview update live!",
      starter_code: `<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
`,
      checks: [
        {
          id: "c-4-1",
          kind: "contains",
          pattern: "<style",
          label_ar: "يوجد وسم <style>",
          label_en: "A <style> tag is present",
          hint_ar: "التنسيق يُكتب داخل وسم <style> ... </style>.",
          hint_en: "Styling goes inside a <style> ... </style> tag.",
        },
        {
          id: "c-4-2",
          kind: "regex",
          pattern: "color\\s*:\\s*\\S+",
          label_ar: "خاصية color",
          label_en: "A color property",
          hint_ar: "استخدم color لتلوين النص، مثل: color: blue;",
          hint_en: "Use color to set the text colour, e.g. color: blue;",
        },
        {
          id: "c-4-3",
          kind: "regex",
          pattern: "background(-color)?\\s*:\\s*\\S+",
          label_ar: "خاصية background-color",
          label_en: "A background-color property",
          hint_ar: "لون الخلفية يُكتب هكذا: background-color: #eef4ff;",
          hint_en: "Set the background like this: background-color: #eef4ff;",
        },
        {
          id: "c-4-4",
          kind: "regex",
          pattern: "text-align\\s*:\\s*\\S+",
          label_ar: "خاصية text-align",
          label_en: "A text-align property",
          hint_ar: "لمحاذاة العنوان في الوسط: text-align: center;",
          hint_en: "To centre the heading: text-align: center;",
        },
      ],
      hints_ar: [
        "ابدأ بتحديد العنصر الذي تريد تنسيقه. لتنسيق العنوان اكتب: h1 { }",
        "داخل الأقواس المعقوفة ضع الخصائص. مثال: h1 { color: #2546eb; text-align: center; }",
        "لتلوين خلفية الصفحة كلها، نسّق العنصر body: body { background-color: #eef4ff; }",
      ],
      hints_en: [
        "Start by choosing the element to style. For the heading, write: h1 { }",
        "Put the properties inside the braces. Example: h1 { color: #2546eb; text-align: center; }",
        "To colour the whole page background, style the body: body { background-color: #eef4ff; }",
      ],
      points: 30,
    },
  },

  // ── 5 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-5",
    slug: "js-variables",
    title_ar: "JavaScript: المتغيرات",
    title_en: "JavaScript: Variables",
    description_ar: "المتغيّر صندوق نحفظ فيه معلومة. أول خطوة نحو البرمجة الحقيقية.",
    description_en: "A variable is a box that stores information. Your first step into real programming.",
    difficulty: "beginner",
    grade_level: 7,
    estimated_minutes: 45,
    position: 5,
    icon: "📦",
    quiz_id: "qz-5",
    steps: [
      {
        id: "st-5-1",
        lesson_id: "lsn-5",
        position: 1,
        type: "content",
        title_ar: "ما هو المتغيّر؟",
        title_en: "What is a variable?",
        body_ar:
          "المتغيّر صندوق له اسم، نضع فيه قيمة، ونستطيع أن نستخدمها لاحقاً أو نغيّرها.\n\nlet age = 12;\n\nهنا:\n• let: كلمة تخبر JavaScript أننا ننشئ متغيّراً جديداً.\n• age: اسم الصندوق. اختر اسماً يصف محتواه.\n• 12: القيمة داخل الصندوق.\n• ; : تنهي الجملة.\n\nنستخدم const بدل let عندما تكون القيمة ثابتة لن تتغيّر أبداً.",
        body_en:
          "A variable is a named box. We put a value in it, then use it later or change it.\n\nlet age = 12;\n\nHere:\n• let: tells JavaScript we're creating a new variable.\n• age: the name of the box. Pick a name that describes what's inside.\n• 12: the value in the box.\n• ; : ends the statement.\n\nUse const instead of let when the value will never change.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-5-2",
        lesson_id: "lsn-5",
        position: 2,
        type: "content",
        title_ar: "أنواع القيم",
        title_en: "Types of values",
        body_ar:
          "• الرقم (Number): let score = 95;\n• النص (String): let name = \"ليان\"; — لاحظ علامتي التنصيص.\n• المنطقي (Boolean): let isReady = true; — إما true أو false فقط.\n\nلطباعة قيمة على الشاشة نستخدم console.log:\n\nconsole.log(name);\n\nستظهر النتيجة في «الطرفية» أسفل المعاينة.",
        body_en:
          "• Number: let score = 95;\n• String: let name = \"Layan\"; — note the quotation marks.\n• Boolean: let isReady = true; — either true or false, nothing else.\n\nTo print a value we use console.log:\n\nconsole.log(name);\n\nThe result appears in the console below the preview.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-5-3",
        lesson_id: "lsn-5",
        position: 3,
        type: "example",
        title_ar: "مثال: بطاقة طالب",
        title_en: "Example: a student card",
        body_ar: "لاحظ كيف نجمع النصوص مع المتغيّرات باستخدام علامة +.",
        body_en: "Notice how we join text and variables together using the + sign.",
        example_code: `let name = "ليان";
let grade = 7;
let points = 120;

console.log("الاسم: " + name);
console.log("الصف: " + grade);
console.log("النقاط: " + points);

// نستطيع تغيير قيمة المتغيّر
points = points + 10;
console.log("النقاط بعد الإضافة: " + points);`,
        example_language: "javascript",
      },
    ],
    exercise: {
      id: "ex-5",
      lesson_id: "lsn-5",
      language: "javascript",
      title_ar: "بطاقتك الشخصية بالمتغيّرات",
      title_en: "Your profile card with variables",
      instructions_ar:
        "أنشئ ثلاثة متغيّرات واطبعها.\n\nالمطلوب:\n1. متغيّر باسم name فيه اسمك الأول (نص بين علامتي تنصيص).\n2. متغيّر باسم grade فيه صفّك (رقم).\n3. متغيّر باسم points فيه عدد نقاطك (رقم).\n4. استخدم console.log ثلاث مرات على الأقل لطباعتها.\n\nستظهر النتيجة في «الطرفية» على اليمين.",
      instructions_en:
        "Create three variables and print them.\n\nRequirements:\n1. A variable called name holding your first name (a string in quotes).\n2. A variable called grade holding your grade (a number).\n3. A variable called points holding your points (a number).\n4. Use console.log at least three times to print them.\n\nThe output appears in the console on the right.",
      starter_code: `// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
`,
      checks: [
        {
          id: "c-5-1",
          kind: "regex",
          pattern: "(let|const|var)\\s+name\\s*=\\s*[\"'][^\"']+[\"']",
          label_ar: "متغيّر name فيه نص غير فارغ",
          label_en: "A name variable holding a non-empty string",
          hint_ar: "النص يجب أن يكون بين علامتي تنصيص: let name = \"ليان\";",
          hint_en: "A string must sit inside quotes: let name = \"Layan\";",
        },
        {
          id: "c-5-2",
          kind: "regex",
          pattern: "(let|const|var)\\s+grade\\s*=\\s*\\d+",
          label_ar: "متغيّر grade فيه رقم",
          label_en: "A grade variable holding a number",
          hint_ar: "الرقم يُكتب بلا علامات تنصيص: let grade = 7;",
          hint_en: "A number needs no quotes: let grade = 7;",
        },
        {
          id: "c-5-3",
          kind: "regex",
          pattern: "(let|const|var)\\s+points\\s*=\\s*\\d+",
          label_ar: "متغيّر points فيه رقم",
          label_en: "A points variable holding a number",
          hint_ar: "أنشئ متغيّراً ثالثاً: let points = 100;",
          hint_en: "Create a third variable: let points = 100;",
        },
        {
          id: "c-5-4",
          kind: "regex",
          pattern: "(console\\.log[\\s\\S]*?){3,}",
          label_ar: "ثلاث طباعات console.log على الأقل",
          label_en: "At least three console.log calls",
          hint_ar: "اطبع كل متغيّر على سطر: console.log(name);",
          hint_en: "Print each variable on its own line: console.log(name);",
        },
      ],
      hints_ar: [
        "المتغيّر النصي يحتاج علامتي تنصيص، والرقمي لا يحتاجها. هذا أكثر خطأ شائع!",
        "لطباعة جملة كاملة اجمع النص مع المتغيّر: console.log(\"الاسم: \" + name);",
        "تأكد أن أسماء المتغيّرات مكتوبة بالضبط: name و grade و points — الأحرف الكبيرة والصغيرة تفرق.",
      ],
      hints_en: [
        "A string variable needs quotes; a number doesn't. This is the most common mistake!",
        "To print a full sentence, join text and variable: console.log(\"Name: \" + name);",
        "Make sure the names are spelled exactly: name, grade, points — case matters.",
      ],
      points: 30,
    },
  },

  // ── 6 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-6",
    slug: "js-conditions",
    title_ar: "JavaScript: الشروط",
    title_en: "JavaScript: Conditions",
    description_ar: "كيف يتخذ البرنامج قراراً؟ نتعلّم if و else ونجعل الكود يفكّر.",
    description_en: "How does a program make a decision? Learn if and else, and make your code think.",
    difficulty: "beginner",
    grade_level: 7,
    estimated_minutes: 50,
    position: 6,
    icon: "🔀",
    quiz_id: "qz-6",
    steps: [
      {
        id: "st-6-1",
        lesson_id: "lsn-6",
        position: 1,
        type: "content",
        title_ar: "القرار في الحياة والبرمجة",
        title_en: "Decisions in life and in code",
        body_ar:
          "كل يوم تتخذ قرارات شرطية: «إذا كان الجو ماطراً، آخذ المظلة. وإلا، لا آخذها.»\n\nفي JavaScript نكتبها هكذا:\n\nif (isRaining) {\n  console.log(\"خذ المظلة\");\n} else {\n  console.log(\"لا حاجة للمظلة\");\n}\n\nالشرط داخل الأقواس ( ) يجب أن ينتج true أو false.",
        body_en:
          "You make conditional decisions every day: \"If it's raining, take an umbrella. Otherwise, don't.\"\n\nIn JavaScript we write it like this:\n\nif (isRaining) {\n  console.log(\"Take an umbrella\");\n} else {\n  console.log(\"No umbrella needed\");\n}\n\nThe condition inside the parentheses ( ) must evaluate to true or false.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-6-2",
        lesson_id: "lsn-6",
        position: 2,
        type: "content",
        title_ar: "عوامل المقارنة",
        title_en: "Comparison operators",
        body_ar:
          "• >  أكبر من\n• <  أصغر من\n• >= أكبر من أو يساوي\n• <= أصغر من أو يساوي\n• === يساوي تماماً\n• !== لا يساوي\n\nتحذير مهم: علامة = واحدة تعني «ضع القيمة»، أما === فتعني «قارن». هذا خطأ شائع جداً عند المبتدئين!\n\nإذا كان لديك أكثر من حالتين، استخدم else if:\n\nif (score >= 90) { ... }\nelse if (score >= 75) { ... }\nelse { ... }",
        body_en:
          "• >  greater than\n• <  less than\n• >= greater than or equal\n• <= less than or equal\n• === exactly equal\n• !== not equal\n\nImportant warning: a single = means \"assign this value\", while === means \"compare\". This trips up beginners constantly!\n\nWhen you have more than two cases, use else if:\n\nif (score >= 90) { ... }\nelse if (score >= 75) { ... }\nelse { ... }",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-6-3",
        lesson_id: "lsn-6",
        position: 3,
        type: "example",
        title_ar: "مثال: تقدير الطالب",
        title_en: "Example: a student's grade band",
        body_ar: "لاحظ أن JavaScript يفحص الشروط بالترتيب، ويتوقف عند أول شرط صحيح.",
        body_en: "Notice that JavaScript checks the conditions in order and stops at the first true one.",
        example_code: `let score = 82;

if (score >= 90) {
  console.log("ممتاز");
} else if (score >= 80) {
  console.log("جيد جداً");
} else if (score >= 65) {
  console.log("جيد");
} else {
  console.log("تحتاج مراجعة");
}`,
        example_language: "javascript",
      },
    ],
    exercise: {
      id: "ex-6",
      lesson_id: "lsn-6",
      language: "javascript",
      title_ar: "برنامج التقديرات",
      title_en: "The grade-band program",
      instructions_ar:
        "اكتب برنامجاً يحدّد تقدير الطالب حسب علامته.\n\nالمطلوب:\n1. متغيّر باسم score فيه علامة (رقم).\n2. جملة if للتحقق من الشرط.\n3. جملة else if لحالة إضافية.\n4. جملة else للحالة الأخيرة.\n5. استخدم console.log لطباعة التقدير.\n\nغيّر قيمة score وشغّل الكود عدة مرات لتختبر كل الحالات.",
      instructions_en:
        "Write a program that decides a student's grade band from their score.\n\nRequirements:\n1. A variable called score holding a number.\n2. An if statement to test a condition.\n3. An else if for an extra case.\n4. An else for the final case.\n5. Use console.log to print the band.\n\nChange score and run it a few times to test every branch.",
      starter_code: `let score = 82;

// اكتب الشروط هنا
if (  ) {

}
`,
      checks: [
        {
          id: "c-6-1",
          kind: "regex",
          pattern: "(let|const|var)\\s+score\\s*=\\s*\\d+",
          label_ar: "متغيّر score فيه رقم",
          label_en: "A score variable holding a number",
          hint_ar: "ابدأ بتخزين العلامة: let score = 82;",
          hint_en: "Start by storing the score: let score = 82;",
        },
        {
          id: "c-6-2",
          kind: "regex",
          pattern: "if\\s*\\([^)]*[<>=][^)]*\\)",
          label_ar: "جملة if فيها مقارنة",
          label_en: "An if statement with a comparison",
          hint_ar: "الشرط يحتاج مقارنة، مثل: if (score >= 90)",
          hint_en: "The condition needs a comparison, e.g. if (score >= 90)",
        },
        {
          id: "c-6-3",
          kind: "regex",
          pattern: "else\\s+if\\s*\\(",
          label_ar: "جملة else if",
          label_en: "An else if statement",
          hint_ar: "أضف حالة وسطى: else if (score >= 80) { ... }",
          hint_en: "Add a middle case: else if (score >= 80) { ... }",
        },
        {
          id: "c-6-4",
          kind: "regex",
          pattern: "else\\s*\\{",
          label_ar: "جملة else",
          label_en: "An else statement",
          hint_ar: "else هي الحالة الأخيرة، ولا تأخذ شرطاً: else { ... }",
          hint_en: "else is the final case and takes no condition: else { ... }",
        },
        {
          id: "c-6-5",
          kind: "contains",
          pattern: "console.log",
          label_ar: "طباعة النتيجة",
          label_en: "Prints the result",
          hint_ar: "اطبع التقدير داخل كل حالة: console.log(\"ممتاز\");",
          hint_en: "Print the band inside each branch: console.log(\"Excellent\");",
        },
      ],
      hints_ar: [
        "رتّب شروطك من الأكبر إلى الأصغر. لو بدأت بـ score >= 60 فستنطبق على الجميع تقريباً!",
        "الشكل الكامل: if (شرط) { ... } else if (شرط آخر) { ... } else { ... }",
        "تذكّر: === للمقارنة، و = للإسناد فقط. ومع الأرقام غالباً نستخدم >= و <=.",
      ],
      hints_en: [
        "Order your conditions from highest to lowest. If you start with score >= 60, almost everything matches it!",
        "The full shape: if (cond) { ... } else if (other cond) { ... } else { ... }",
        "Remember: === compares, = only assigns. With numbers you'll mostly use >= and <=.",
      ],
      points: 35,
    },
  },

  // ── 7 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-7",
    slug: "js-loops",
    title_ar: "JavaScript: الحلقات",
    title_en: "JavaScript: Loops",
    description_ar: "لا تكرّر نفسك! الحلقة تنفّذ نفس الخطوات عدة مرات دون أن تكتبها مرتين.",
    description_en: "Don't repeat yourself! A loop runs the same steps many times without writing them twice.",
    difficulty: "intermediate",
    grade_level: 8,
    estimated_minutes: 50,
    position: 7,
    icon: "🔁",
    quiz_id: "qz-7",
    steps: [
      {
        id: "st-7-1",
        lesson_id: "lsn-7",
        position: 1,
        type: "content",
        title_ar: "لماذا نحتاج الحلقات؟",
        title_en: "Why do we need loops?",
        body_ar:
          "تخيّل أنك تريد طباعة الأرقام من 1 إلى 100. هل ستكتب console.log مئة مرة؟\n\nالحلقة تحلّ هذا: نكتب الخطوة مرة واحدة، ونخبر الحاسوب كم مرة يكرّرها.\n\nهذا هو مبدأ DRY: Don't Repeat Yourself — لا تكرّر نفسك.",
        body_en:
          "Imagine printing the numbers 1 to 100. Would you write console.log a hundred times?\n\nA loop solves this: write the step once, and tell the computer how many times to repeat it.\n\nThis is the DRY principle: Don't Repeat Yourself.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-7-2",
        lesson_id: "lsn-7",
        position: 2,
        type: "content",
        title_ar: "حلقة for",
        title_en: "The for loop",
        body_ar:
          "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}\n\nداخل الأقواس ثلاثة أجزاء تفصلها فاصلة منقوطة:\n\n1. let i = 1 — من أين نبدأ (العدّاد).\n2. i <= 5 — متى نتوقف (الشرط). ما دام صحيحاً، الحلقة تستمر.\n3. i++ — كيف نتقدّم. i++ تعني «زد i بمقدار واحد».\n\nحذار من الحلقة اللانهائية: لو نسيت i++ فلن تتوقف الحلقة أبداً!",
        body_en:
          "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}\n\nThe parentheses hold three parts separated by semicolons:\n\n1. let i = 1 — where we start (the counter).\n2. i <= 5 — when we stop (the condition). While it's true, the loop keeps going.\n3. i++ — how we move forward. i++ means \"increase i by one\".\n\nBeware the infinite loop: forget the i++ and the loop never stops!",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-7-3",
        lesson_id: "lsn-7",
        position: 3,
        type: "example",
        title_ar: "مثال: جدول الضرب",
        title_en: "Example: a times table",
        body_ar: "حلقة واحدة تطبع جدول ضرب كامل. تخيّل كم سطراً كنت ستكتب بدونها.",
        body_en: "One loop prints an entire times table. Imagine how many lines you'd write without it.",
        example_code: `let number = 7;

for (let i = 1; i <= 10; i++) {
  let result = number * i;
  console.log(number + " × " + i + " = " + result);
}`,
        example_language: "javascript",
      },
    ],
    exercise: {
      id: "ex-7",
      lesson_id: "lsn-7",
      language: "javascript",
      title_ar: "اطبع جدول الضرب",
      title_en: "Print a times table",
      instructions_ar:
        "اكتب برنامجاً يطبع جدول ضرب رقم من اختيارك، من 1 إلى 10.\n\nالمطلوب:\n1. متغيّر باسم number فيه الرقم.\n2. حلقة for.\n3. عدّاد يزيد باستخدام ++ أو += .\n4. طباعة النتيجة داخل الحلقة باستخدام console.log.\n\nالنتيجة يجب أن تكون عشرة أسطر في الطرفية.",
      instructions_en:
        "Write a program that prints the times table for a number of your choice, from 1 to 10.\n\nRequirements:\n1. A variable called number holding the number.\n2. A for loop.\n3. A counter that increments with ++ or +=.\n4. Print the result inside the loop using console.log.\n\nYou should end up with ten lines in the console.",
      starter_code: `let number = 7;

// اكتب حلقتك هنا
for (  ) {

}
`,
      checks: [
        {
          id: "c-7-1",
          kind: "regex",
          pattern: "(let|const|var)\\s+number\\s*=\\s*\\d+",
          label_ar: "متغيّر number فيه رقم",
          label_en: "A number variable holding a number",
          hint_ar: "اختر أي رقم: let number = 7;",
          hint_en: "Pick any number: let number = 7;",
        },
        {
          id: "c-7-2",
          kind: "regex",
          pattern: "for\\s*\\([^)]*;[^)]*;[^)]*\\)",
          label_ar: "حلقة for كاملة الأجزاء الثلاثة",
          label_en: "A for loop with all three parts",
          hint_ar: "الحلقة تحتاج ثلاثة أجزاء: for (let i = 1; i <= 10; i++)",
          hint_en: "The loop needs three parts: for (let i = 1; i <= 10; i++)",
        },
        {
          id: "c-7-3",
          kind: "regex",
          pattern: "(\\+\\+|\\+=)",
          label_ar: "عدّاد يتقدّم (++ أو +=)",
          label_en: "A counter that advances (++ or +=)",
          hint_ar: "بدون i++ ستدور الحلقة إلى الأبد. لا تنسَها!",
          hint_en: "Without i++ the loop runs forever. Don't forget it!",
        },
        {
          id: "c-7-4",
          kind: "contains",
          pattern: "console.log",
          label_ar: "طباعة داخل الحلقة",
          label_en: "Prints inside the loop",
          hint_ar: "ضع console.log داخل قوسي الحلقة { } لتُطبع في كل دورة.",
          hint_en: "Put console.log inside the loop's { } so it prints on every pass.",
        },
        {
          id: "c-7-5",
          kind: "regex",
          pattern: "\\*",
          label_ar: "عملية ضرب",
          label_en: "A multiplication",
          hint_ar: "علامة الضرب في البرمجة هي * وليست ×.",
          hint_en: "The multiplication sign in code is *, not ×.",
        },
      ],
      hints_ar: [
        "ابدأ بالحلقة الفارغة: for (let i = 1; i <= 10; i++) { }",
        "داخل الحلقة، احسب النتيجة: let result = number * i;",
        "ثم اطبع الجملة كاملة: console.log(number + \" × \" + i + \" = \" + result);",
      ],
      hints_en: [
        "Start with the empty loop: for (let i = 1; i <= 10; i++) { }",
        "Inside the loop, compute the result: let result = number * i;",
        "Then print the whole line: console.log(number + \" x \" + i + \" = \" + result);",
      ],
      points: 35,
    },
  },

  // ── 8 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-8",
    slug: "guessing-game-project",
    title_ar: "مشروع صغير: لعبة تخمين الرقم",
    title_en: "Mini Project: The Number Guessing Game",
    description_ar: "نجمع كل ما تعلّمناه — المتغيّرات والشروط والدوال — في لعبة حقيقية تعمل.",
    description_en: "Bring it all together — variables, conditions, and functions — in a real working game.",
    difficulty: "intermediate",
    grade_level: 8,
    estimated_minutes: 60,
    position: 8,
    icon: "🎮",
    quiz_id: "qz-8",
    steps: [
      {
        id: "st-8-1",
        lesson_id: "lsn-8",
        position: 1,
        type: "content",
        title_ar: "الدالة (Function)",
        title_en: "The function",
        body_ar:
          "الدالة قطعة كود لها اسم، نكتبها مرة ونستدعيها كلما احتجناها.\n\nfunction sayHello() {\n  console.log(\"مرحباً!\");\n}\n\nsayHello(); // استدعاء الدالة\n\nالدالة تستطيع أن تستقبل «مُدخلات» بين القوسين، وأن تُرجع نتيجة بكلمة return:\n\nfunction add(a, b) {\n  return a + b;\n}",
        body_en:
          "A function is a named piece of code. Write it once, call it whenever you need it.\n\nfunction sayHello() {\n  console.log(\"Hello!\");\n}\n\nsayHello(); // calling the function\n\nA function can take \"inputs\" between the parentheses, and hand back a result with return:\n\nfunction add(a, b) {\n  return a + b;\n}",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-8-2",
        lesson_id: "lsn-8",
        position: 2,
        type: "content",
        title_ar: "تفكيك المشروع",
        title_en: "Decomposing the project",
        body_ar:
          "قبل أن نكتب سطراً واحداً، نفكّك اللعبة (تذكر الدرس الأول!):\n\n1. الحاسوب يختار رقماً سرياً بين 1 و 10.\n2. اللاعب يخمّن رقماً.\n3. نقارن: إذا كان التخمين أكبر، نقول «أقل من ذلك». إذا كان أصغر، نقول «أكبر من ذلك».\n4. إذا تساوى، نقول «أحسنت!».\n\nلاختيار رقم عشوائي نستخدم:\nMath.floor(Math.random() * 10) + 1",
        body_en:
          "Before writing a single line, we decompose the game (remember lesson one!):\n\n1. The computer picks a secret number between 1 and 10.\n2. The player guesses a number.\n3. We compare: if the guess is too high, say \"lower\". If too low, say \"higher\".\n4. If they match, say \"well done!\".\n\nTo pick a random number we use:\nMath.floor(Math.random() * 10) + 1",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-8-3",
        lesson_id: "lsn-8",
        position: 3,
        type: "example",
        title_ar: "مثال: هيكل اللعبة",
        title_en: "Example: the game's skeleton",
        body_ar: "لاحظ كيف جمعنا الدالة والشرط والمتغيّر معاً. هذا هو المشروع الحقيقي!",
        body_en: "See how we combined a function, a condition, and variables. This is a real project!",
        example_code: `let secret = Math.floor(Math.random() * 10) + 1;

function checkGuess(guess) {
  if (guess === secret) {
    return "أحسنت! الرقم هو " + secret;
  } else if (guess > secret) {
    return "الرقم السري أقل من " + guess;
  } else {
    return "الرقم السري أكبر من " + guess;
  }
}

console.log(checkGuess(5));
console.log(checkGuess(8));
console.log("الرقم السري كان: " + secret);`,
        example_language: "javascript",
      },
    ],
    exercise: {
      id: "ex-8",
      lesson_id: "lsn-8",
      language: "javascript",
      title_ar: "ابنِ لعبة التخمين",
      title_en: "Build the guessing game",
      instructions_ar:
        "اكتب لعبة تخمين الرقم كاملة.\n\nالمطلوب:\n1. متغيّر secret فيه رقم عشوائي (استخدم Math.random).\n2. دالة باسم checkGuess تستقبل تخميناً.\n3. شرط if داخل الدالة للمقارنة.\n4. كلمة return لإرجاع الرسالة.\n5. استدعِ الدالة واطبع النتيجة بـ console.log.\n\nشغّل الكود عدة مرات — الرقم السري يتغيّر في كل مرة!",
      instructions_en:
        "Write the complete number-guessing game.\n\nRequirements:\n1. A secret variable holding a random number (use Math.random).\n2. A function called checkGuess that takes a guess.\n3. An if condition inside the function to compare.\n4. A return to hand back the message.\n5. Call the function and print the result with console.log.\n\nRun it a few times — the secret number changes each run!",
      starter_code: `// 1. الرقم السري
let secret =

// 2. الدالة
function checkGuess(guess) {

}

// 3. جرّب اللعبة
`,
      checks: [
        {
          id: "c-8-1",
          kind: "contains",
          pattern: "Math.random",
          label_ar: "رقم عشوائي باستخدام Math.random",
          label_en: "A random number using Math.random",
          hint_ar: "لرقم بين 1 و 10: Math.floor(Math.random() * 10) + 1",
          hint_en: "For a number between 1 and 10: Math.floor(Math.random() * 10) + 1",
        },
        {
          id: "c-8-2",
          kind: "regex",
          pattern: "function\\s+checkGuess\\s*\\(",
          label_ar: "دالة باسم checkGuess",
          label_en: "A function named checkGuess",
          hint_ar: "الدالة تُعرّف هكذا: function checkGuess(guess) { ... }",
          hint_en: "Define the function like this: function checkGuess(guess) { ... }",
        },
        {
          id: "c-8-3",
          kind: "regex",
          pattern: "if\\s*\\(",
          label_ar: "شرط if داخل الدالة",
          label_en: "An if condition inside the function",
          hint_ar: "قارن التخمين بالرقم السري: if (guess === secret)",
          hint_en: "Compare the guess to the secret: if (guess === secret)",
        },
        {
          id: "c-8-4",
          kind: "regex",
          pattern: "return\\s+\\S+",
          label_ar: "كلمة return تُرجع قيمة",
          label_en: "A return that hands back a value",
          hint_ar: "الدالة يجب أن تُرجع رسالة: return \"أحسنت!\";",
          hint_en: "The function must return a message: return \"Well done!\";",
        },
        {
          id: "c-8-5",
          kind: "regex",
          pattern: "checkGuess\\s*\\(\\s*\\d+",
          label_ar: "استدعاء الدالة برقم",
          label_en: "Calls the function with a number",
          hint_ar: "جرّب اللعبة: console.log(checkGuess(5));",
          hint_en: "Try the game: console.log(checkGuess(5));",
        },
      ],
      hints_ar: [
        "ابدأ بالرقم السري وحده، واطبعه للتأكد أنه يعمل: console.log(secret);",
        "الدالة تحتاج ثلاث حالات: أكبر، أصغر، ويساوي. استخدم if / else if / else.",
        "لا تنسَ return في كل حالة — بدونها ستُرجع الدالة undefined!",
      ],
      hints_en: [
        "Start with just the secret number and print it to check it works: console.log(secret);",
        "The function needs three cases: higher, lower, equal. Use if / else if / else.",
        "Don't forget a return in every branch — without it the function hands back undefined!",
      ],
      points: 50,
    },
  },

  // ── 9 ──────────────────────────────────────────────────────────────────────
  {
    id: "lsn-9",
    slug: "safe-intro-to-ai",
    title_ar: "مقدمة آمنة للذكاء الاصطناعي",
    title_en: "A Safe Introduction to AI",
    description_ar: "ما هو الذكاء الاصطناعي؟ وكيف نستخدمه بذكاء ومسؤولية — دون أن نتوقف عن التفكير بأنفسنا.",
    description_en: "What is AI? And how do we use it wisely and responsibly — without outsourcing our thinking?",
    difficulty: "beginner",
    grade_level: 9,
    estimated_minutes: 40,
    position: 9,
    icon: "🤖",
    quiz_id: "qz-9",
    steps: [
      {
        id: "st-9-1",
        lesson_id: "lsn-9",
        position: 1,
        type: "content",
        title_ar: "ما هو الذكاء الاصطناعي؟",
        title_en: "What is artificial intelligence?",
        body_ar:
          "الذكاء الاصطناعي برامج تتعلّم من كمّ هائل من الأمثلة، ثم تتنبّأ بالإجابة الأرجح.\n\nمهم جداً أن تفهم: النموذج لا «يعرف» الحقيقة، بل يتوقّع ما الكلمة التالية الأرجح. لذلك قد يعطيك إجابة تبدو واثقة وهي خاطئة تماماً. نسمّي هذا «الهلوسة».\n\nالذكاء الاصطناعي أداة قوية — لكنها أداة، تماماً كالآلة الحاسبة. الآلة الحاسبة لا تعفيك من فهم الرياضيات.",
        body_en:
          "AI is software that learns from an enormous number of examples, then predicts the most likely answer.\n\nThis matters: the model doesn't \"know\" the truth — it predicts the next likely word. So it can hand you a confident-sounding answer that is completely wrong. We call this a \"hallucination\".\n\nAI is a powerful tool — but it is a tool, just like a calculator. A calculator doesn't excuse you from understanding maths.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-9-2",
        lesson_id: "lsn-9",
        position: 2,
        type: "content",
        title_ar: "قواعد الاستخدام الآمن",
        title_en: "Rules for safe use",
        body_ar:
          "1. لا تشارك معلوماتك الشخصية أبداً: اسمك الكامل، عنوانك، مدرستك، رقم هاتفك، أو صورك.\n\n2. تحقّق دائماً: لا تصدّق أي معلومة دون التأكد منها من مصدر موثوق.\n\n3. لا تدع الذكاء الاصطناعي يفكّر بدلاً عنك: اطلب تلميحاً، لا حلاً جاهزاً. عقلك يقوى بالتمرين، لا بالاختصار.\n\n4. الأمانة العلمية: نسخ إجابة ذكاء اصطناعي وتقديمها كأنها من عندك غشّ.\n\n5. إذا رأيت محتوى مزعجاً أو غير لائق، أخبر معلمك فوراً.",
        body_en:
          "1. Never share personal information: your full name, address, school, phone number, or photos.\n\n2. Always verify: don't believe a claim until you've checked it against a trusted source.\n\n3. Don't let AI think for you: ask for a hint, not a finished answer. Your brain grows through practice, not shortcuts.\n\n4. Academic honesty: copying an AI's answer and presenting it as your own is cheating.\n\n5. If you see anything upsetting or inappropriate, tell your teacher immediately.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-9-3",
        lesson_id: "lsn-9",
        position: 3,
        type: "example",
        title_ar: "مثال: طلب جيد مقابل طلب سيّئ",
        title_en: "Example: a good ask vs. a bad ask",
        body_ar: "الفرق بين استخدام يعلّمك واستخدام يُضعفك.",
        body_en: "The difference between a use that teaches you and a use that weakens you.",
        example_code: `❌ طلب سيّئ:
"اكتب لي حل واجب البرمجة كاملاً"
→ لن تتعلّم شيئاً، وهذا غشّ.

✅ طلب جيد:
"كودي لا يعمل، هذا هو الخطأ الذي يظهر لي.
 ما الذي يعنيه هذا الخطأ؟ لا تعطني الحل."
→ تفهم المشكلة وتحلّها بنفسك.

❌ خطر على الخصوصية:
"اسمي أحمد الزعبي، أدرس في مدرسة ... في عمّان،
 ورقم هاتفي هو ..."
→ لا تشارك هذه المعلومات أبداً.

✅ آمن:
"أنا طالب في الصف التاسع، اشرح لي الحلقات ببساطة."`,
        example_language: "html",
      },
    ],
    exercise: null,
  },

  // ── 10 ─────────────────────────────────────────────────────────────────────
  {
    id: "lsn-10",
    slug: "writing-good-prompts",
    title_ar: "كيف تكتب Prompt جيد؟",
    title_en: "How to Write a Good Prompt",
    description_ar: "الطلب الواضح يعطي نتيجة أفضل. نتعلّم صياغة الطلبات — وهي مهارة تفكير قبل أن تكون مهارة تقنية.",
    description_en: "A clear ask gets a better answer. Learn to write prompts — a thinking skill before it's a technical one.",
    difficulty: "beginner",
    grade_level: 9,
    estimated_minutes: 40,
    position: 10,
    icon: "✍️",
    quiz_id: "qz-10",
    steps: [
      {
        id: "st-10-1",
        lesson_id: "lsn-10",
        position: 1,
        type: "content",
        title_ar: "ما هو الـ Prompt؟",
        title_en: "What is a prompt?",
        body_ar:
          "الـ Prompt هو الطلب الذي تكتبه للذكاء الاصطناعي.\n\nتخيّل أنك ترسل زميلك لشراء شيء من الدكان. لو قلت «اشترِ شيئاً» فسيعود بأي شيء. ولو قلت «اشترِ رغيفي خبز أبيض من مخبز الحي» فستحصل على ما تريد بالضبط.\n\nالذكاء الاصطناعي مثل ذلك تماماً: كلما كان طلبك أوضح، كانت النتيجة أدق. الطلب الغامض يعطي إجابة غامضة.",
        body_en:
          "A prompt is the request you write to an AI.\n\nImagine sending a friend to the shop. Say \"buy something\" and they'll come back with anything. Say \"buy two loaves of white bread from the bakery on our street\" and you get exactly what you wanted.\n\nAI works the same way: the clearer your ask, the better the answer. A vague prompt gets a vague reply.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-10-2",
        lesson_id: "lsn-10",
        position: 2,
        type: "content",
        title_ar: "أركان الطلب الجيد",
        title_en: "The parts of a good prompt",
        body_ar:
          "الطلب الجيد يجيب عن أربعة أسئلة:\n\n1. السياق: من أنت؟ «أنا طالب في الصف التاسع.»\n\n2. المهمة: ماذا تريد بالضبط؟ «اشرح لي الفرق بين let و const.»\n\n3. الشكل: كيف تريد الإجابة؟ «في ثلاث نقاط قصيرة، بالعربية.»\n\n4. القيود: ما الذي لا تريده؟ «لا تعطني الحل الكامل، أعطني تلميحاً فقط.»\n\nجرّب دائماً: اكتب طلبك، اقرأ الإجابة، ثم حسّن طلبك. هذه تسمى «التكرار».",
        body_en:
          "A good prompt answers four questions:\n\n1. Context: who are you? \"I'm a grade 9 student.\"\n\n2. Task: what exactly do you want? \"Explain the difference between let and const.\"\n\n3. Format: how should the answer look? \"In three short bullets, in Arabic.\"\n\n4. Constraints: what do you not want? \"Don't give me the full solution, just a hint.\"\n\nAlways iterate: write the prompt, read the answer, then improve the prompt.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-10-3",
        lesson_id: "lsn-10",
        position: 3,
        type: "example",
        title_ar: "مثال: من طلب ضعيف إلى طلب ممتاز",
        title_en: "Example: from a weak prompt to an excellent one",
        body_ar: "لاحظ كيف تتحسّن الجودة مع كل إضافة.",
        body_en: "Watch the quality improve with each addition.",
        example_code: `المستوى 1 (ضعيف):
"اشرح الحلقات"

المستوى 2 (أفضل — أضفنا السياق):
"أنا طالب في الصف الثامن. اشرح لي الحلقات في JavaScript."

المستوى 3 (جيد — أضفنا الشكل):
"أنا طالب في الصف الثامن. اشرح لي حلقة for
 في JavaScript، في ثلاث نقاط قصيرة، مع مثال واحد بسيط."

المستوى 4 (ممتاز — أضفنا القيود):
"أنا طالب في الصف الثامن. اشرح لي حلقة for في
 JavaScript، في ثلاث نقاط قصيرة، مع مثال واحد بسيط.
 استخدم لغة سهلة، ولا تستخدم مصطلحات متقدّمة.
 لا تحل واجبي — أريد أن أفهم فقط."`,
        example_language: "html",
      },
    ],
    exercise: {
      id: "ex-10",
      lesson_id: "lsn-10",
      language: "html",
      title_ar: "اكتب طلباً ممتازاً",
      title_en: "Write an excellent prompt",
      instructions_ar:
        "اكتب صفحة تعرض طلباً (Prompt) ممتازاً من تأليفك، مقسّماً إلى أركانه الأربعة.\n\nالمطلوب:\n1. عنوان <h1>.\n2. قائمة <ul> فيها أربعة عناصر <li>: السياق، المهمة، الشكل، القيود.\n3. فقرة <p> فيها طلبك الكامل مكتوباً كجملة واحدة.\n4. يجب أن يذكر طلبك كلمة «تلميح» أو «اشرح» — لأننا نطلب الفهم، لا الحل الجاهز.\n\nتذكّر: لا تكتب أي معلومة شخصية في طلبك!",
      instructions_en:
        "Write a page presenting an excellent prompt of your own, broken into its four parts.\n\nRequirements:\n1. An <h1> heading.\n2. A <ul> list with four <li> items: context, task, format, constraints.\n3. A <p> paragraph containing your full prompt as one sentence.\n4. Your prompt must contain the word \"hint\" or \"explain\" — because we ask for understanding, not a ready-made answer.\n\nRemember: never put personal information in your prompt!",
      starter_code: `<h1>طلبي الممتاز</h1>

<ul>
  <li>السياق: ...</li>
  <li>المهمة: ...</li>
  <li>الشكل: ...</li>
  <li>القيود: ...</li>
</ul>

<p>الطلب الكامل: ...</p>
`,
      checks: [
        {
          id: "c-10-1",
          kind: "regex",
          // `[^\s.<]` rather than `\S`: the starter template contains <h1>...</h1>,
          // and a student who changed nothing should not be credited with a heading.
          pattern: "<h1>\\s*[^\\s.<][\\s\\S]*?</h1>",
          label_ar: "عنوان <h1>",
          label_en: "An <h1> heading",
          hint_ar: "انتبه للوسم المطلوب: <h1> ... </h1>.",
          hint_en: "Check the required tag: <h1> ... </h1>.",
        },
        {
          id: "c-10-2",
          kind: "regex",
          pattern: "(<li>\\s*[^\\s.<][\\s\\S]*?</li>[\\s\\S]*?){4,}",
          label_ar: "أربعة عناصر <li> للأركان الأربعة",
          label_en: "Four <li> items for the four parts",
          hint_ar: "الأركان أربعة: السياق، المهمة، الشكل، القيود. كل واحد في <li>.",
          hint_en: "There are four parts: context, task, format, constraints. One per <li>.",
        },
        {
          id: "c-10-3",
          kind: "regex",
          pattern: "<p>[\\s\\S]{25,}?</p>",
          label_ar: "فقرة <p> فيها طلب مفصّل",
          label_en: "A <p> with a detailed prompt",
          hint_ar: "الطلب الكامل يجب أن يكون جملة حقيقية، لا كلمة واحدة.",
          hint_en: "The full prompt should be a real sentence, not a single word.",
        },
        {
          id: "c-10-4",
          kind: "regex",
          pattern: "(تلميح|اشرح|بسّط|hint|explain)",
          label_ar: "الطلب يسأل عن تلميح أو شرح، لا عن حل جاهز",
          label_en: "The prompt asks for a hint or explanation, not a ready answer",
          hint_ar: "اطلب الفهم لا الحل: استخدم كلمة «اشرح» أو «تلميح» في طلبك.",
          hint_en: "Ask to understand, not to be handed the answer: use \"explain\" or \"hint\".",
        },
      ],
      hints_ar: [
        "فكّر بموضوع تريد فهمه فعلاً — مثلاً: «لماذا لا تعمل حلقتي؟»",
        "املأ الأركان الأربعة واحداً واحداً داخل عناصر <li>. ابدأ بالسياق: من أنت وفي أي صف.",
        "في فقرة <p>، اجمع الأركان الأربعة في جملة واحدة متصلة — هذا هو طلبك النهائي.",
      ],
      hints_en: [
        "Pick a topic you genuinely want to understand — e.g. \"why doesn't my loop work?\"",
        "Fill the four parts one by one inside the <li> items. Start with context: who you are and your grade.",
        "In the <p>, join all four parts into one flowing sentence — that's your final prompt.",
      ],
      points: 30,
    },
  },
];

/**
 * The lesson quizzes. Each mixes the three question types the MVP supports:
 * multiple choice, true/false, and code understanding.
 */
const CORE_QUIZZES: Quiz[] = [
  {
    id: "qz-1",
    lesson_id: "lsn-1",
    class_id: null,
    title_ar: "اختبار: مقدمة في التفكير البرمجي",
    title_en: "Quiz: Introduction to Computational Thinking",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-1-1",
        quiz_id: "qz-1",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "أي مما يلي يمثّل «التفكيك» في التفكير البرمجي؟",
        prompt_en: "Which of these is an example of \"decomposition\"?",
        code_snippet: null,
        options_ar: [
          "تقسيم مشكلة كبيرة إلى مشاكل صغيرة",
          "تجاهل التفاصيل غير المهمة",
          "ملاحظة الأنماط المتكرّرة",
          "كتابة الكود بسرعة",
        ],
        options_en: [
          "Splitting a big problem into smaller ones",
          "Ignoring unimportant details",
          "Noticing repeating patterns",
          "Writing code quickly",
        ],
        correct_index: 0,
        explanation_ar: "التفكيك هو تقسيم المشكلة الكبيرة إلى أجزاء صغيرة يسهل حلّها. تجاهل التفاصيل هو «التجريد».",
        explanation_en: "Decomposition means breaking a big problem into small, solvable parts. Ignoring details is \"abstraction\".",
        points: 10,
      },
      {
        id: "q-1-2",
        quiz_id: "qz-1",
        position: 2,
        type: "true_false",
        prompt_ar: "الحاسوب يفهم التعليمات الغامضة مثل «رتّب الغرفة» ويستطيع تنفيذها.",
        prompt_en: "A computer understands vague instructions like \"tidy the room\" and can carry them out.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 1,
        explanation_ar: "خطأ. الحاسوب ينفّذ الخطوات الواضحة والمحدّدة فقط. التعليمات الغامضة لا يفهمها.",
        explanation_en: "False. A computer only follows clear, precise steps. Vague instructions mean nothing to it.",
        points: 10,
      },
      {
        id: "q-1-3",
        quiz_id: "qz-1",
        position: 3,
        type: "code_understanding",
        prompt_ar: "ماذا سيظهر على الصفحة عند تشغيل هذا الكود؟",
        prompt_en: "What appears on the page when this code runs?",
        code_snippet: `<h1>خطواتي</h1>
<ol>
  <li>استيقظ</li>
  <li>افطر</li>
</ol>`,
        options_ar: [
          "عنوان «خطواتي» ثم قائمة مرقّمة فيها خطوتان",
          "عنوان «خطواتي» ثم قائمة بنقاط فيها خطوتان",
          "خطوتان فقط بلا عنوان",
          "لن يظهر شيء لأن الكود خاطئ",
        ],
        options_en: [
          "The heading \"My steps\" then a numbered list with two items",
          "The heading \"My steps\" then a bulleted list with two items",
          "Only two items, with no heading",
          "Nothing, because the code is invalid",
        ],
        correct_index: 0,
        explanation_ar: "الوسم <ol> ينتج قائمة مرقّمة (1, 2). أما <ul> فينتج قائمة بنقاط.",
        explanation_en: "The <ol> tag produces a numbered list (1, 2). A <ul> would produce a bulleted one.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-2",
    lesson_id: "lsn-2",
    class_id: null,
    title_ar: "اختبار: ما هي الخوارزمية؟",
    title_en: "Quiz: What is an Algorithm?",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-2-1",
        quiz_id: "qz-2",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "أي صفة ليست من صفات الخوارزمية؟",
        prompt_en: "Which is NOT a property of an algorithm?",
        code_snippet: null,
        options_ar: ["أن تكون لا نهائية", "أن تكون مرتّبة", "أن تكون محدّدة", "أن تحلّ مشكلة"],
        options_en: ["It runs forever", "It is ordered", "It is precise", "It solves a problem"],
        correct_index: 0,
        explanation_ar: "الخوارزمية يجب أن تكون «منتهية» — تصل إلى نهاية. الخوارزمية التي لا تتوقف خطأ برمجي.",
        explanation_en: "An algorithm must be finite — it has to end. One that never stops is a bug.",
        points: 10,
      },
      {
        id: "q-2-2",
        quiz_id: "qz-2",
        position: 2,
        type: "true_false",
        prompt_ar: "ترتيب خطوات الخوارزمية لا يهم، المهم أن تكون كل الخطوات موجودة.",
        prompt_en: "The order of an algorithm's steps doesn't matter, as long as every step is there.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 1,
        explanation_ar: "خطأ. الترتيب جوهري: «ادخل الغرفة ثم افتح الباب» مستحيل، رغم أن الخطوتين موجودتان.",
        explanation_en: "False. Order is essential: \"walk in, then open the door\" is impossible, even though both steps are present.",
        points: 10,
      },
      {
        id: "q-2-3",
        quiz_id: "qz-2",
        position: 3,
        type: "multiple_choice",
        prompt_ar: "من أين جاءت كلمة «خوارزمية»؟",
        prompt_en: "Where does the word \"algorithm\" come from?",
        code_snippet: null,
        options_ar: [
          "من اسم العالِم محمد بن موسى الخوارزمي",
          "من كلمة يونانية تعني «الترتيب»",
          "من اسم أول حاسوب في التاريخ",
          "من كلمة لاتينية تعني «الخطوة»",
        ],
        options_en: [
          "From the scholar Muhammad ibn Musa al-Khwarizmi",
          "From a Greek word meaning \"order\"",
          "From the name of the first computer",
          "From a Latin word meaning \"step\"",
        ],
        correct_index: 0,
        explanation_ar: "نعم — نسبة إلى الخوارزمي، عالم الرياضيات المسلم في القرن التاسع.",
        explanation_en: "Correct — after al-Khwarizmi, the 9th-century Muslim mathematician.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-3",
    lesson_id: "lsn-3",
    class_id: null,
    title_ar: "اختبار: HTML — بناء أول صفحة",
    title_en: "Quiz: HTML — Build Your First Page",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-3-1",
        quiz_id: "qz-3",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "أي وسم نستخدمه للعنوان الرئيسي في الصفحة؟",
        prompt_en: "Which tag do we use for the main heading of a page?",
        code_snippet: null,
        options_ar: ["<h1>", "<p>", "<head>", "<title>"],
        options_en: ["<h1>", "<p>", "<head>", "<title>"],
        correct_index: 0,
        explanation_ar: "<h1> هو أكبر عنوان في الصفحة. أما <p> فهي فقرة نصية.",
        explanation_en: "<h1> is the largest heading on the page. <p> is a text paragraph.",
        points: 10,
      },
      {
        id: "q-3-2",
        quiz_id: "qz-3",
        position: 2,
        type: "true_false",
        prompt_ar: "HTML هي لغة برمجة فيها شروط وحلقات.",
        prompt_en: "HTML is a programming language with conditions and loops.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 1,
        explanation_ar: "خطأ. HTML لغة ترميز (وصف) وليست لغة برمجة. لا تحتوي شروطاً ولا حلقات.",
        explanation_en: "False. HTML is a markup (description) language, not a programming language. It has no conditions or loops.",
        points: 10,
      },
      {
        id: "q-3-3",
        quiz_id: "qz-3",
        position: 3,
        type: "code_understanding",
        prompt_ar: "ما الخطأ في هذا الكود؟",
        prompt_en: "What's wrong with this code?",
        code_snippet: `<h1>مرحباً
<p>هذه فقرتي.</p>`,
        options_ar: [
          "وسم <h1> لم يُغلق بـ </h1>",
          "وسم <p> لم يُغلق",
          "لا يمكن وضع <p> بعد <h1>",
          "لا يوجد خطأ",
        ],
        options_en: [
          "The <h1> tag is never closed with </h1>",
          "The <p> tag is never closed",
          "You can't put <p> after <h1>",
          "There's no error",
        ],
        correct_index: 0,
        explanation_ar: "كل وسم فتح يحتاج وسم إغلاق. نسيان </h1> من أكثر الأخطاء شيوعاً.",
        explanation_en: "Every opening tag needs a closing tag. Forgetting </h1> is one of the most common mistakes.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-4",
    lesson_id: "lsn-4",
    class_id: null,
    title_ar: "اختبار: CSS — تنسيق الصفحة",
    title_en: "Quiz: CSS — Styling the Page",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-4-1",
        quiz_id: "qz-4",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "أي خاصية تغيّر لون النص؟",
        prompt_en: "Which property changes the text colour?",
        code_snippet: null,
        options_ar: ["color", "background-color", "font-size", "text-align"],
        options_en: ["color", "background-color", "font-size", "text-align"],
        correct_index: 0,
        explanation_ar: "color للون النص، و background-color للون الخلفية. خلط الاثنين خطأ شائع.",
        explanation_en: "color sets the text colour; background-color sets the background. Mixing them up is a common slip.",
        points: 10,
      },
      {
        id: "q-4-2",
        quiz_id: "qz-4",
        position: 2,
        type: "code_understanding",
        prompt_ar: "ماذا سيحدث للعنوان عند تطبيق هذا التنسيق؟",
        prompt_en: "What happens to the heading with this style applied?",
        code_snippet: `h1 {
  color: red;
  text-align: center;
}`,
        options_ar: [
          "سيصبح لون النص أحمر ويتوسّط الصفحة",
          "ستصبح خلفيته حمراء ويتوسّط الصفحة",
          "سيصبح لون النص أحمر ويبقى في اليمين",
          "لن يحدث شيء",
        ],
        options_en: [
          "The text turns red and is centred",
          "The background turns red and it is centred",
          "The text turns red and stays on the right",
          "Nothing happens",
        ],
        correct_index: 0,
        explanation_ar: "color: red يلوّن النص نفسه، و text-align: center يتوسّطه أفقياً.",
        explanation_en: "color: red colours the text itself, and text-align: center centres it horizontally.",
        points: 10,
      },
      {
        id: "q-4-3",
        quiz_id: "qz-4",
        position: 3,
        type: "true_false",
        prompt_ar: "يجب أن ننهي كل خاصية CSS بفاصلة منقوطة ( ; ).",
        prompt_en: "Every CSS declaration should end with a semicolon ( ; ).",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 0,
        explanation_ar: "صح. نسيان الفاصلة المنقوطة يجعل المتصفح يتجاهل الخاصية التالية.",
        explanation_en: "True. A missing semicolon makes the browser ignore the declaration that follows.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-5",
    lesson_id: "lsn-5",
    class_id: null,
    title_ar: "اختبار: JavaScript — المتغيرات",
    title_en: "Quiz: JavaScript — Variables",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-5-1",
        quiz_id: "qz-5",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "أي سطر يُنشئ متغيّراً نصّياً بشكل صحيح؟",
        prompt_en: "Which line correctly creates a string variable?",
        code_snippet: null,
        options_ar: [`let name = "ليان";`, `let name = ليان;`, `name let = "ليان";`, `let "name" = ليان;`],
        options_en: [`let name = "Layan";`, `let name = Layan;`, `name let = "Layan";`, `let "name" = Layan;`],
        correct_index: 0,
        explanation_ar: "النص يجب أن يكون بين علامتي تنصيص. بدونها سيظن JavaScript أنه اسم متغيّر آخر.",
        explanation_en: "A string must sit inside quotes. Without them, JavaScript thinks it's another variable's name.",
        points: 10,
      },
      {
        id: "q-5-2",
        quiz_id: "qz-5",
        position: 2,
        type: "code_understanding",
        prompt_ar: "ماذا سيُطبع في الطرفية؟",
        prompt_en: "What gets printed to the console?",
        code_snippet: `let points = 50;
points = points + 30;
console.log(points);`,
        options_ar: ["80", "50", "30", "5030"],
        options_en: ["80", "50", "30", "5030"],
        correct_index: 0,
        explanation_ar: "قيمة points تتغيّر إلى 50 + 30 = 80. المتغيّر يحمل آخر قيمة أُسندت إليه.",
        explanation_en: "points becomes 50 + 30 = 80. A variable holds the last value assigned to it.",
        points: 10,
      },
      {
        id: "q-5-3",
        quiz_id: "qz-5",
        position: 3,
        type: "true_false",
        prompt_ar: "المتغيّر المُعرَّف بـ const يمكن تغيير قيمته لاحقاً.",
        prompt_en: "A variable declared with const can have its value changed later.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 1,
        explanation_ar: "خطأ. const للقيم الثابتة التي لا تتغيّر. إذا احتجت التغيير فاستخدم let.",
        explanation_en: "False. const is for values that never change. If you need to change it, use let.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-6",
    lesson_id: "lsn-6",
    class_id: null,
    title_ar: "اختبار: JavaScript — الشروط",
    title_en: "Quiz: JavaScript — Conditions",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-6-1",
        quiz_id: "qz-6",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "ما الفرق بين = و === ؟",
        prompt_en: "What's the difference between = and === ?",
        code_snippet: null,
        options_ar: [
          "= تُسند قيمة، و === تقارن",
          "= تقارن، و === تُسند قيمة",
          "لا فرق بينهما",
          "=== تُستخدم مع النصوص فقط",
        ],
        options_en: [
          "= assigns a value, === compares",
          "= compares, === assigns a value",
          "There is no difference",
          "=== is only for strings",
        ],
        correct_index: 0,
        explanation_ar: "= تعني «ضع هذه القيمة»، و === تعني «هل هما متساويان؟». استخدام = داخل if خطأ شائع جداً.",
        explanation_en: "= means \"store this value\", === means \"are these equal?\". Using = inside an if is a classic bug.",
        points: 10,
      },
      {
        id: "q-6-2",
        quiz_id: "qz-6",
        position: 2,
        type: "code_understanding",
        prompt_ar: "ماذا سيُطبع؟",
        prompt_en: "What gets printed?",
        code_snippet: `let age = 12;

if (age >= 18) {
  console.log("بالغ");
} else if (age >= 10) {
  console.log("يافع");
} else {
  console.log("طفل");
}`,
        options_ar: ["يافع", "بالغ", "طفل", "لن يُطبع شيء"],
        options_en: ["Teen", "Adult", "Child", "Nothing"],
        correct_index: 0,
        explanation_ar: "12 ليست >= 18، لكنها >= 10، فتتحقّق الحالة الثانية ويتوقف الفحص عندها.",
        explanation_en: "12 is not >= 18, but it is >= 10, so the second branch runs and checking stops there.",
        points: 10,
      },
      {
        id: "q-6-3",
        quiz_id: "qz-6",
        position: 3,
        type: "true_false",
        prompt_ar: "يمكن أن نكتب else بدون شرط بين قوسين.",
        prompt_en: "else is written without a condition in parentheses.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 0,
        explanation_ar: "صح. else هي «كل ما تبقّى»، فلا تحتاج شرطاً. أما else if فتحتاج شرطاً.",
        explanation_en: "True. else is the \"everything else\" case, so it needs no condition. else if does need one.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-7",
    lesson_id: "lsn-7",
    class_id: null,
    title_ar: "اختبار: JavaScript — الحلقات",
    title_en: "Quiz: JavaScript — Loops",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-7-1",
        quiz_id: "qz-7",
        position: 1,
        type: "code_understanding",
        prompt_ar: "كم مرة ستُطبع كلمة «مرحباً»؟",
        prompt_en: "How many times is \"Hello\" printed?",
        code_snippet: `for (let i = 1; i <= 5; i++) {
  console.log("مرحباً");
}`,
        options_ar: ["5 مرات", "4 مرات", "6 مرات", "مرة واحدة"],
        options_en: ["5 times", "4 times", "6 times", "Once"],
        correct_index: 0,
        explanation_ar: "العدّاد يبدأ من 1 وينتهي عند 5 (لأن الشرط <=)، أي 1، 2، 3، 4، 5 = خمس مرات.",
        explanation_en: "The counter starts at 1 and ends at 5 (because the test is <=): 1, 2, 3, 4, 5 = five times.",
        points: 10,
      },
      {
        id: "q-7-2",
        quiz_id: "qz-7",
        position: 2,
        type: "multiple_choice",
        prompt_ar: "ماذا يحدث لو نسيت i++ في الحلقة؟",
        prompt_en: "What happens if you forget the i++ in a loop?",
        code_snippet: null,
        options_ar: [
          "ستدور الحلقة إلى ما لا نهاية",
          "لن تدور الحلقة أبداً",
          "ستدور مرة واحدة فقط",
          "سيظهر خطأ فوراً",
        ],
        options_en: [
          "The loop runs forever",
          "The loop never runs",
          "The loop runs exactly once",
          "An error appears immediately",
        ],
        correct_index: 0,
        explanation_ar: "بدون i++ يبقى الشرط صحيحاً دائماً، فتتحوّل إلى «حلقة لانهائية» تجمّد الصفحة.",
        explanation_en: "Without i++ the condition stays true forever, producing an \"infinite loop\" that freezes the page.",
        points: 10,
      },
      {
        id: "q-7-3",
        quiz_id: "qz-7",
        position: 3,
        type: "true_false",
        prompt_ar: "الحلقات تساعدنا على تجنّب تكرار نفس الكود مرات كثيرة.",
        prompt_en: "Loops help us avoid writing the same code over and over.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 0,
        explanation_ar: "صح. هذا مبدأ DRY: اكتب الخطوة مرة، ودع الحلقة تكرّرها.",
        explanation_en: "True. That's the DRY principle: write the step once, let the loop repeat it.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-8",
    lesson_id: "lsn-8",
    class_id: null,
    title_ar: "اختبار: مشروع لعبة تخمين الرقم",
    title_en: "Quiz: The Number Guessing Game",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-8-1",
        quiz_id: "qz-8",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "ما فائدة كلمة return داخل الدالة؟",
        prompt_en: "What does return do inside a function?",
        code_snippet: null,
        options_ar: [
          "تُرجع قيمة من الدالة إلى المكان الذي استدعاها",
          "تطبع القيمة على الشاشة",
          "تعيد تشغيل الدالة من البداية",
          "تحذف المتغيّرات",
        ],
        options_en: [
          "Hands a value back to whoever called the function",
          "Prints the value to the screen",
          "Restarts the function from the top",
          "Deletes the variables",
        ],
        correct_index: 0,
        explanation_ar: "return تُرجع القيمة وتُنهي الدالة. الطباعة على الشاشة وظيفة console.log.",
        explanation_en: "return hands back a value and ends the function. Printing is console.log's job.",
        points: 10,
      },
      {
        id: "q-8-2",
        quiz_id: "qz-8",
        position: 2,
        type: "code_understanding",
        prompt_ar: "ما القيم الممكنة لهذا السطر؟",
        prompt_en: "What values can this line produce?",
        code_snippet: `let secret = Math.floor(Math.random() * 10) + 1;`,
        options_ar: [
          "رقم صحيح بين 1 و 10",
          "رقم صحيح بين 0 و 9",
          "رقم عشري بين 0 و 1",
          "رقم صحيح بين 1 و 100",
        ],
        options_en: [
          "A whole number between 1 and 10",
          "A whole number between 0 and 9",
          "A decimal between 0 and 1",
          "A whole number between 1 and 100",
        ],
        correct_index: 0,
        explanation_ar: "Math.random تعطي عشرياً بين 0 و 1، وبالضرب في 10 والتقريب لأسفل نحصل على 0–9، ثم +1 تجعلها 1–10.",
        explanation_en: "Math.random gives a decimal between 0 and 1; times 10 and floored gives 0–9; the +1 shifts it to 1–10.",
        points: 10,
      },
      {
        id: "q-8-3",
        quiz_id: "qz-8",
        position: 3,
        type: "true_false",
        prompt_ar: "الدالة التي لا تحتوي على return تُرجع قيمة undefined.",
        prompt_en: "A function with no return hands back undefined.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 0,
        explanation_ar: "صح. نسيان return من أكثر أسباب ظهور undefined في نتائج المبتدئين.",
        explanation_en: "True. A forgotten return is the most common reason beginners see undefined.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-9",
    lesson_id: "lsn-9",
    class_id: null,
    title_ar: "اختبار: مقدمة آمنة للذكاء الاصطناعي",
    title_en: "Quiz: A Safe Introduction to AI",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-9-1",
        quiz_id: "qz-9",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "أي مما يلي لا يجوز أن تشاركه مع الذكاء الاصطناعي؟",
        prompt_en: "Which of these must you never share with an AI?",
        code_snippet: null,
        options_ar: [
          "رقم هاتفك وعنوان بيتك",
          "سؤال عن درس الرياضيات",
          "طلب شرح لكلمة صعبة",
          "سؤال عن خطأ في كودك",
        ],
        options_en: [
          "Your phone number and home address",
          "A question about your maths lesson",
          "A request to explain a hard word",
          "A question about an error in your code",
        ],
        correct_index: 0,
        explanation_ar: "لا تشارك أبداً معلوماتك الشخصية. الأسئلة التعليمية آمنة تماماً.",
        explanation_en: "Never share personal information. Study questions are completely safe.",
        points: 10,
      },
      {
        id: "q-9-2",
        quiz_id: "qz-9",
        position: 2,
        type: "true_false",
        prompt_ar: "إجابة الذكاء الاصطناعي صحيحة دائماً ولا تحتاج تحقّقاً.",
        prompt_en: "An AI's answer is always right and needs no checking.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 1,
        explanation_ar: "خطأ. النموذج يتوقّع الإجابة الأرجح، وقد «يهلوس» معلومة خاطئة بثقة تامة. تحقّق دائماً.",
        explanation_en: "False. The model predicts the likeliest answer and can \"hallucinate\" something false with total confidence. Always verify.",
        points: 10,
      },
      {
        id: "q-9-3",
        quiz_id: "qz-9",
        position: 3,
        type: "multiple_choice",
        prompt_ar: "ما الاستخدام الأفضل للذكاء الاصطناعي في واجبك؟",
        prompt_en: "What's the best way to use AI on your homework?",
        code_snippet: null,
        options_ar: [
          "أن تطلب تلميحاً يساعدك على الفهم",
          "أن تطلب الحل الكامل وتنسخه",
          "أن تطلب منه كتابة الواجب باسمك",
          "ألا تستخدمه أبداً في أي شيء",
        ],
        options_en: [
          "Ask for a hint that helps you understand",
          "Ask for the full solution and copy it",
          "Ask it to write the homework as you",
          "Never use it for anything at all",
        ],
        correct_index: 0,
        explanation_ar: "التلميح يقوّي فهمك. نسخ الحل غشّ ويحرمك من التعلّم — عقلك يقوى بالتمرين.",
        explanation_en: "A hint strengthens your understanding. Copying the answer is cheating and robs you of the learning.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-10",
    lesson_id: "lsn-10",
    class_id: null,
    title_ar: "اختبار: كيف تكتب Prompt جيد؟",
    title_en: "Quiz: How to Write a Good Prompt",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-10-1",
        quiz_id: "qz-10",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "أي الطلبات التالية هو الأفضل؟",
        prompt_en: "Which of these prompts is best?",
        code_snippet: null,
        options_ar: [
          "«أنا طالب في الصف الثامن، اشرح لي حلقة for في ثلاث نقاط قصيرة مع مثال بسيط.»",
          "«اشرح الحلقات»",
          "«حل واجبي»",
          "«ساعدني»",
        ],
        options_en: [
          "\"I'm a grade 8 student — explain the for loop in three short bullets with one simple example.\"",
          "\"Explain loops\"",
          "\"Do my homework\"",
          "\"Help me\"",
        ],
        correct_index: 0,
        explanation_ar: "الطلب الأول يحدّد السياق والمهمة والشكل. الطلبات الغامضة تعطي إجابات غامضة.",
        explanation_en: "The first one gives context, task, and format. Vague prompts get vague answers.",
        points: 10,
      },
      {
        id: "q-10-2",
        quiz_id: "qz-10",
        position: 2,
        type: "true_false",
        prompt_ar: "إضافة «لا تعطني الحل الكامل، أعطني تلميحاً» تُعتبر «قيداً» في الطلب.",
        prompt_en: "Adding \"don't give me the full solution, just a hint\" counts as a constraint in the prompt.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 0,
        explanation_ar: "صح. القيد يخبر النموذج بما لا تريده، وهو أحد الأركان الأربعة للطلب الجيد.",
        explanation_en: "True. A constraint tells the model what you don't want, and it's one of the four parts of a good prompt.",
        points: 10,
      },
      {
        id: "q-10-3",
        quiz_id: "qz-10",
        position: 3,
        type: "multiple_choice",
        prompt_ar: "ما أركان الطلب الجيد الأربعة؟",
        prompt_en: "What are the four parts of a good prompt?",
        code_snippet: null,
        options_ar: [
          "السياق، المهمة، الشكل، القيود",
          "السؤال، الجواب، المثال، الخلاصة",
          "الاسم، العمر، الصف، المدرسة",
          "المقدمة، العرض، الخاتمة، المصادر",
        ],
        options_en: [
          "Context, task, format, constraints",
          "Question, answer, example, summary",
          "Name, age, grade, school",
          "Intro, body, conclusion, sources",
        ],
        correct_index: 0,
        explanation_ar: "السياق (من أنت)، المهمة (ماذا تريد)، الشكل (كيف تريد الإجابة)، القيود (ما لا تريده).",
        explanation_en: "Context (who you are), task (what you want), format (how the answer should look), constraints (what you don't want).",
        points: 10,
      },
    ],
  },
];

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getQuizById(id: string): Quiz | undefined {
  return QUIZZES.find((q) => q.id === id);
}

/**
 * The full curriculum: the ten web/JS/AI lessons above, plus the Python track.
 *
 * Python lives in its own file rather than being appended here because it is a
 * separable product decision — a school on an older lab with no reliable
 * internet can drop the Python track (its in-browser interpreter needs a
 * network on first run) without touching the rest of the curriculum.
 */
export const LESSONS: Lesson[] = [...CORE_LESSONS, ...PYTHON_LESSONS];
export const QUIZZES: Quiz[] = [...CORE_QUIZZES, ...PYTHON_QUIZZES];
