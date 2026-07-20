-- ============================================================================
-- School Coding Lab Jordan — seed data
--
-- GENERATED FILE. Do not edit by hand: run `npm run seed:sql` instead.
-- Source of truth: src/lib/seed/{lessons,badges,demo-data}.ts
--
-- Run this AFTER schema.sql, in the Supabase SQL editor.
--
-- It is idempotent: every insert is ON CONFLICT DO UPDATE / DO NOTHING, so you
-- can re-run it after changing a lesson without wiping student progress.
--
-- Demo logins. Create these three users first (Supabase Dashboard →
-- Authentication → Users → Add user, 'Auto Confirm' on), then run this file —
-- the last section links them to their profiles by email:
--     admin@demo.com    (School Admin)
--     teacher@demo.com  (Teacher)
--     student@demo.com  (Student)
-- Any password you like; the demo does not care which.
-- ============================================================================

begin;

-- ── School ─────────────────────────────────────────────────────────────────
insert into schools (id, name_ar, name_en, city, plan) values
  ('060ad0e3-e11d-494d-818e-81652e7280a3', 'مدرسة الرواد الدولية', 'Al-Rowad International School', 'عمّان', 'pilot')
on conflict (id) do update set name_ar = excluded.name_ar, name_en = excluded.name_en;

-- ── Badges ─────────────────────────────────────────────────────────────────
insert into badges (code, name_ar, name_en, description_ar, description_en, icon, color) values
  ('html_starter', 'HTML Starter', 'HTML Starter', 'أنشأت أول صفحة HTML بنجاح.', 'Built your first HTML page.', '🏗️', 'amber'),
  ('css_designer', 'CSS Designer', 'CSS Designer', 'نسّقت صفحة كاملة باستخدام CSS.', 'Styled a full page with CSS.', '🎨', 'pink'),
  ('js_beginner', 'JS Beginner', 'JS Beginner', 'كتبت أول برنامج بلغة JavaScript.', 'Wrote your first JavaScript program.', '⚡', 'yellow'),
  ('problem_solver', 'Problem Solver', 'Problem Solver', 'أكملت مشروع لعبة تخمين الرقم.', 'Finished the number-guessing game project.', '🧩', 'emerald'),
  ('ai_explorer', 'AI Explorer', 'AI Explorer', 'أنهيت دروس الذكاء الاصطناعي الآمن.', 'Completed the safe-AI lessons.', '🤖', 'violet'),
  ('python_starter', 'Python Starter', 'Python Starter', 'شغّلت أول برنامج بلغة بايثون.', 'Ran your first Python program.', '🐍', 'sky'),
  ('data_thinker', 'Data Thinker', 'Data Thinker', 'تعاملت مع القوائم والبيانات في بايثون.', 'Worked with lists and data in Python.', '📊', 'teal'),
  ('project_builder', 'Project Builder', 'Project Builder', 'نشرت أول مشروع لك في معرض الشعبة.', 'Published your first project to the class gallery.', '🚀', 'orange'),
  ('helpful_peer', 'Helpful Peer', 'Helpful Peer', 'شجّعت زملاءك بإعجابات على مشاريعهم.', 'Cheered on your classmates'' projects.', '🤝', 'rose'),
  ('streak_7', 'أسبوع كامل', 'Seven-Day Streak', 'تعلّمت سبعة أيام متتالية.', 'Learned seven days in a row.', '🔥', 'red')
on conflict (code) do update set name_ar = excluded.name_ar, icon = excluded.icon;

-- ── Lessons ────────────────────────────────────────────────────────────────
insert into lessons (id, slug, title_ar, title_en, description_ar, description_en, difficulty, grade_level, estimated_minutes, position, icon) values
  ('161bb300-636b-4e32-8570-3d3279874132', 'computational-thinking', 'مقدمة في التفكير البرمجي', 'Introduction to Computational Thinking', 'كيف يفكّر المبرمج؟ نتعلّم تفكيك المشكلة إلى خطوات صغيرة واضحة قبل أن نكتب أي كود.', 'How does a programmer think? Break a problem into small, clear steps before writing any code.', 'beginner', 5, 35, 1, '🧠'),
  ('191bb7b9-e957-48a9-8fb3-10f002731062', 'what-is-an-algorithm', 'ما هي الخوارزمية؟', 'What is an Algorithm?', 'الخوارزمية وصفة دقيقة يتبعها الحاسوب. نتعلّم كتابتها بالترتيب الصحيح ونكتشف أثر تغيير الترتيب.', 'An algorithm is a precise recipe the computer follows. Learn to order the steps — and see what breaks when you don''t.', 'beginner', 5, 35, 2, '📋'),
  ('181bb626-6f43-4320-8758-9506875ed946', 'html-first-page', 'HTML: بناء أول صفحة', 'HTML: Build Your First Page', 'HTML هو هيكل الصفحة. نتعلّم الوسوم الأساسية ونبني أول صفحة ويب حقيقية.', 'HTML is the skeleton of a page. Learn the core tags and build your first real web page.', 'beginner', 6, 45, 3, '🏗️'),
  ('1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'css-styling', 'CSS: تنسيق الصفحة', 'CSS: Styling the Page', 'الألوان والخطوط والمسافات. نحوّل صفحة عادية إلى صفحة جميلة باستخدام CSS.', 'Colours, fonts, and spacing. Turn a plain page into a beautiful one with CSS.', 'beginner', 6, 45, 4, '🎨'),
  ('1a1bb94c-7b1a-480e-8101-01429536715a', 'js-variables', 'JavaScript: المتغيرات', 'JavaScript: Variables', 'المتغيّر صندوق نحفظ فيه معلومة. أول خطوة نحو البرمجة الحقيقية.', 'A variable is a box that stores information. Your first step into real programming.', 'beginner', 7, 45, 5, '📦'),
  ('1d1bbe05-0106-4285-8c1d-3c801e22408a', 'js-conditions', 'JavaScript: الشروط', 'JavaScript: Conditions', 'كيف يتخذ البرنامج قراراً؟ نتعلّم if و else ونجعل الكود يفكّر.', 'How does a program make a decision? Learn if and else, and make your code think.', 'beginner', 7, 50, 6, '🔀'),
  ('1c1bbc72-86f2-4cfc-8651-60f72a30e096', 'js-loops', 'JavaScript: الحلقات', 'JavaScript: Loops', 'لا تكرّر نفسك! الحلقة تنفّذ نفس الخطوات عدة مرات دون أن تكتبها مرتين.', 'Don''t repeat yourself! A loop runs the same steps many times without writing them twice.', 'intermediate', 8, 50, 7, '🔁'),
  ('1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 'guessing-game-project', 'مشروع صغير: لعبة تخمين الرقم', 'Mini Project: The Number Guessing Game', 'نجمع كل ما تعلّمناه — المتغيّرات والشروط والدوال — في لعبة حقيقية تعمل.', 'Bring it all together — variables, conditions, and functions — in a real working game.', 'intermediate', 8, 60, 8, '🎮'),
  ('1e1bbf98-92c9-41ea-8732-da18eb0e5a18', 'safe-intro-to-ai', 'مقدمة آمنة للذكاء الاصطناعي', 'A Safe Introduction to AI', 'ما هو الذكاء الاصطناعي؟ وكيف نستخدمه بذكاء ومسؤولية — دون أن نتوقف عن التفكير بأنفسنا.', 'What is AI? And how do we use it wisely and responsibly — without outsourcing our thinking?', 'beginner', 9, 40, 9, '🤖'),
  ('fd9b1490-b34e-438e-8ed5-971eb0e9981e', 'writing-good-prompts', 'كيف تكتب Prompt جيد؟', 'How to Write a Good Prompt', 'الطلب الواضح يعطي نتيجة أفضل. نتعلّم صياغة الطلبات — وهي مهارة تفكير قبل أن تكون مهارة تقنية.', 'A clear ask gets a better answer. Learn to write prompts — a thinking skill before it''s a technical one.', 'beginner', 9, 40, 10, '✍️'),
  ('fe9b1623-393a-4e05-8385-ea7da37d5642', 'python-first-program', 'بايثون: أول برنامج', 'Python: Your First Program', 'بايثون لغة تُقرأ كأنها جملة إنجليزية. نكتب أول أمر print ونتعرّف على النصوص.', 'Python reads almost like an English sentence. Write your first print and meet strings.', 'beginner', 7, 40, 11, '🐍'),
  ('ff9b17b6-bf26-487c-80bd-0fcabec13032', 'python-variables-numbers', 'بايثون: المتغيّرات والأرقام', 'Python: Variables and Numbers', 'نخزّن القيم في متغيّرات، نحسب بها، ونكتشف لماذا يجب تحويل مُدخلات المستخدم إلى أرقام.', 'Store values in variables, do arithmetic with them, and learn why user input must be converted to a number.', 'beginner', 7, 45, 12, '🔢'),
  ('009b1949-4511-42f3-858a-fbba45acfc3c', 'python-conditions', 'بايثون: الشروط', 'Python: Conditions', '‏if و elif و else — ومعها أهم درسين في بايثون: النقطتان : والمسافة البادئة.', 'if, elif, and else — plus the two things Python cares about most: the colon and the indentation.', 'beginner', 8, 50, 13, '🔀'),
  ('019b1adc-cafd-4d6a-8349-9484acc98c84', 'python-loops', 'بايثون: الحلقات', 'Python: Loops', '‏for و while و range — وسرّ الرقم الناقص الذي يحيّر كل مبتدئ.', 'for, while, and range — including the missing-number puzzle that catches every beginner.', 'intermediate', 8, 55, 14, '🔁'),
  ('029b1c6f-50e9-47e1-8272-6b8e53849450', 'python-lists', 'بايثون: القوائم والبيانات', 'Python: Lists and Data', 'متغيّر واحد يحمل عشرين قيمة. القائمة هي أول أداة حقيقية للتعامل مع البيانات.', 'One variable holding twenty values. The list is your first real data-handling tool.', 'intermediate', 9, 55, 15, '📊'),
  ('039b1e02-d6d5-4258-82ab-1a3a6da70605', 'python-grade-analyzer-project', 'مشروع: محلّل درجات الصف', 'Project: The Class Grade Analyzer', 'المشروع الختامي للمسار: قوائم ودوال وشروط وحلقات تجتمع في أداة يستطيع معلّمك استخدامها فعلاً.', 'The track''s capstone: lists, functions, conditions, and loops combine into a tool your teacher could genuinely use.', 'intermediate', 9, 70, 16, '🏅')
on conflict (id) do update set
  title_ar = excluded.title_ar, title_en = excluded.title_en,
  description_ar = excluded.description_ar, description_en = excluded.description_en,
  difficulty = excluded.difficulty, grade_level = excluded.grade_level,
  estimated_minutes = excluded.estimated_minutes, position = excluded.position, icon = excluded.icon;

-- ── Lesson steps ───────────────────────────────────────────────────────────
insert into lesson_steps (id, lesson_id, position, type, title_ar, title_en, body_ar, body_en, example_code, example_language) values
  ('d9f3dab4-c564-43ce-8c97-b97a9f583e82', '161bb300-636b-4e32-8570-3d3279874132', 1, 'content', 'ما هو التفكير البرمجي؟', 'What is computational thinking?', 'التفكير البرمجي ليس كتابة أكواد. إنه طريقة في التفكير تستخدمها كل يوم دون أن تنتبه.

عندما تحضّر حقيبتك المدرسية، أنت تتبع خطوات مرتّبة: تفتح الحقيبة، تراجع جدول الحصص، تضع الكتب المطلوبة، تغلق الحقيبة. هذا بالضبط ما نفعله في البرمجة.

الحاسوب سريع جداً، لكنه لا يفهم إلا الخطوات الواضحة. لن يفهم «رتّب غرفتك»، لكنه سيفهم «ضع كل كتاب على الرف».', 'Computational thinking is not writing code. It''s a way of thinking you already use every day without noticing.

When you pack your school bag you follow ordered steps: open the bag, check the timetable, put in the books you need, close the bag. That is exactly what we do in programming.

A computer is very fast, but it only understands clear steps. It will never understand "tidy your room" — but it will understand "put each book on the shelf".', null, null),
  ('dcf3df6d-4b50-4e45-8685-c0ed828440db', '161bb300-636b-4e32-8570-3d3279874132', 2, 'content', 'المهارات الأربع', 'The four skills', '1. التفكيك: قسّم المشكلة الكبيرة إلى مشاكل صغيرة. «اصنع كعكة» تصبح: أحضر المكوّنات، اخلطها، اخبزها.

2. البحث عن الأنماط: لاحظ ما يتكرر. كل الكعك يحتاج طحيناً وسكراً وحرارة.

3. التجريد: تجاهل التفاصيل غير المهمة. لون الصحن لا يؤثر على طعم الكعكة.

4. الخوارزمية: اكتب الخطوات بالترتيب الصحيح، خطوة خطوة.', '1. Decomposition: split a big problem into small ones. "Bake a cake" becomes: gather ingredients, mix them, bake them.

2. Pattern recognition: notice what repeats. Every cake needs flour, sugar, and heat.

3. Abstraction: ignore the details that don''t matter. The colour of the plate doesn''t change the taste.

4. Algorithm: write the steps in the right order, one at a time.', null, null),
  ('dbf3ddda-d13b-48bc-8ac8-2566ad2fd696', '161bb300-636b-4e32-8570-3d3279874132', 3, 'example', 'مثال: خطوات تحضير كوب شاي', 'Example: steps to make a cup of tea', 'لاحظ كيف نكتب الخطوات في قائمة مرتّبة. في HTML نستخدم الوسم <ol> للقوائم المرتّبة، وكل خطوة داخل وسم <li>.', 'Notice how we write the steps as an ordered list. In HTML we use the <ol> tag for ordered lists, and each step goes inside an <li> tag.', '<h1>كيف أحضّر كوب شاي</h1>
<ol>
  <li>اغلِ الماء</li>
  <li>ضع كيس الشاي في الكوب</li>
  <li>اسكب الماء الساخن</li>
  <li>انتظر دقيقتين</li>
</ol>', 'html'),
  ('e16abf05-d7f4-4875-869e-6770b95f977a', '191bb7b9-e957-48a9-8fb3-10f002731062', 1, 'content', 'تعريف بسيط', 'A simple definition', 'الخوارزمية: مجموعة خطوات محدّدة، مرتّبة، ومنتهية، تحلّ مشكلة معيّنة.

ثلاث كلمات مهمة:

• محدّدة: كل خطوة واضحة، لا تحتمل تفسيرين.
• مرتّبة: الترتيب يهم. لا يمكنك أن تلبس حذاءك قبل جوربك.
• منتهية: تصل إلى نهاية، ولا تدور إلى الأبد.

كلمة «خوارزمية» مشتقة من اسم العالم المسلم محمد بن موسى الخوارزمي، الذي عاش في القرن التاسع الميلادي.', 'An algorithm is a set of steps that are precise, ordered, and finite, and that solve a specific problem.

Three important words:

• Precise: every step is unambiguous.
• Ordered: order matters. You can''t put your shoes on before your socks.
• Finite: it reaches an end — it doesn''t run forever.

The word "algorithm" comes from the name of the Muslim scholar Muhammad ibn Musa al-Khwarizmi, who lived in the 9th century.', null, null),
  ('de6aba4c-5de0-42ec-87c7-5e7603c4b5d3', '191bb7b9-e957-48a9-8fb3-10f002731062', 2, 'content', 'الترتيب يغيّر كل شيء', 'Order changes everything', 'جرّب أن تقرأ هاتين الخوارزميتين:

الأولى: 1) افتح الباب 2) ادخل الغرفة.
الثانية: 1) ادخل الغرفة 2) افتح الباب.

نفس الخطوتين، لكن الثانية مستحيلة! الحاسوب سينفّذ ما تكتبه بالضبط، حتى لو كان بلا معنى. لذلك المبرمج الجيد يراجع الترتيب قبل التشغيل.', 'Read these two algorithms:

First: 1) Open the door 2) Walk into the room.
Second: 1) Walk into the room 2) Open the door.

Same two steps, but the second one is impossible! A computer executes exactly what you write, even when it makes no sense. That''s why a good programmer checks the order before running anything.', null, null),
  ('df6abbdf-e3cc-4d63-8ca6-d6bcc3372942', '191bb7b9-e957-48a9-8fb3-10f002731062', 3, 'example', 'مثال: خوارزمية البحث عن أكبر رقم', 'Example: an algorithm to find the largest number', 'هذه خوارزمية مكتوبة بالكلمات (نسميها «شبه كود»). لاحظ كيف أن كل سطر خطوة واحدة واضحة.', 'This algorithm is written in words (we call it "pseudocode"). Notice that every line is one clear step.', 'الخطوة 1: ضع الرقم الأول في صندوق اسمه "الأكبر"
الخطوة 2: انظر إلى الرقم التالي
الخطوة 3: إذا كان أكبر من "الأكبر"، ضعه في الصندوق
الخطوة 4: كرّر الخطوتين 2 و 3 حتى تنتهي الأرقام
الخطوة 5: الرقم في الصندوق هو الأكبر', 'html'),
  ('ec88fd66-ea85-4d1c-860d-b07ad70e4a82', '181bb626-6f43-4320-8758-9506875ed946', 1, 'content', 'ما هو HTML؟', 'What is HTML?', 'HTML اختصار لـ HyperText Markup Language، أي «لغة ترميز النص التشعّبي».

تخيّل أنك تبني بيتاً: HTML هو الجدران والأبواب والنوافذ — الهيكل. لاحقاً سنستخدم CSS للدهان والتنسيق، و JavaScript للكهرباء والحركة.

HTML ليست لغة برمجة، بل لغة وصف. نحن نصف للمتصفح: «هذا عنوان»، «هذه فقرة»، «هذه صورة».', 'HTML stands for HyperText Markup Language.

Imagine building a house: HTML is the walls, doors, and windows — the structure. Later we''ll use CSS for the paint and styling, and JavaScript for the electricity and movement.

HTML isn''t a programming language, it''s a description language. We tell the browser: "this is a heading", "this is a paragraph", "this is an image".', null, null),
  ('eb88fbd3-7071-4793-8640-613c05bfa136', '181bb626-6f43-4320-8758-9506875ed946', 2, 'content', 'الوسوم (Tags)', 'Tags', 'الوسم يُكتب بين قوسين < و >، وغالباً يأتي على شكل زوج: وسم فتح ووسم إغلاق.

<h1>مرحباً</h1>

هنا <h1> وسم الفتح، و </h1> وسم الإغلاق (لاحظ الشرطة المائلة /). ما بينهما هو المحتوى.

أهم الوسوم:

• <h1> إلى <h6>: عناوين، من الأكبر إلى الأصغر.
• <p>: فقرة نصية.
• <ul> و <ol>: قوائم غير مرتّبة ومرتّبة.
• <li>: عنصر داخل قائمة.
• <img>: صورة (لا يحتاج وسم إغلاق).
• <a>: رابط.', 'A tag is written between < and >, and usually comes as a pair: an opening tag and a closing tag.

<h1>Hello</h1>

Here <h1> is the opening tag and </h1> is the closing tag (note the slash /). What sits between them is the content.

The most important tags:

• <h1> to <h6>: headings, largest to smallest.
• <p>: a paragraph of text.
• <ul> and <ol>: unordered and ordered lists.
• <li>: an item inside a list.
• <img>: an image (no closing tag needed).
• <a>: a link.', null, null),
  ('ea88fa40-f65c-420a-8cd4-184ae0e5dc4a', '181bb626-6f43-4320-8758-9506875ed946', 3, 'example', 'مثال: صفحة تعريف بسيطة', 'Example: a simple profile page', 'هذه صفحة كاملة. جرّب أن تقرأها سطراً سطراً وتتخيّل شكلها قبل أن ترى النتيجة.', 'This is a complete page. Read it line by line and picture the result before you see it.', '<h1>صفحتي الأولى</h1>
<p>مرحباً! اسمي سارة، وأنا في الصف السادس.</p>

<h2>هواياتي</h2>
<ul>
  <li>القراءة</li>
  <li>كرة السلة</li>
  <li>البرمجة</li>
</ul>

<a href="https://www.jo">موقعي المفضل</a>', 'html'),
  ('13129177-fd15-41c3-811f-8af4c1028533', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 1, 'content', 'ما هو CSS؟', 'What is CSS?', 'CSS اختصار لـ Cascading Style Sheets، أي «صفحات الأنماط المتتالية».

إذا كان HTML هو هيكل البيت، فـ CSS هو الدهان والأثاث والإضاءة. نفس الهيكل يمكن أن يبدو بألف شكل مختلف.

نكتب CSS داخل وسم <style> في صفحة HTML.', 'CSS stands for Cascading Style Sheets.

If HTML is the structure of the house, CSS is the paint, the furniture, and the lighting. The same structure can look a thousand different ways.

We write CSS inside a <style> tag in the HTML page.', null, null),
  ('1412930a-8301-4c3a-868e-ce0d097141f4', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 2, 'content', 'القاعدة (Rule)', 'The rule', 'كل قاعدة CSS لها جزآن: المُحدِّد (أي عنصر نريد تنسيقه) والخصائص (كيف ننسّقه).

h1 {
  color: blue;
}

هنا h1 هو المُحدِّد، و color هي الخاصية، و blue هي القيمة. لا تنسَ الفاصلة المنقوطة ; بعد كل خاصية!

أشهر الخصائص:

• color: لون النص.
• background-color: لون الخلفية.
• font-size: حجم الخط.
• text-align: محاذاة النص (center, right, left).
• padding: مسافة داخلية.
• margin: مسافة خارجية.', 'Every CSS rule has two parts: the selector (which element we''re styling) and the declarations (how we style it).

h1 {
  color: blue;
}

Here h1 is the selector, color is the property, and blue is the value. Don''t forget the semicolon ; after each declaration!

The most common properties:

• color: text colour.
• background-color: background colour.
• font-size: text size.
• text-align: alignment (center, right, left).
• padding: space inside.
• margin: space outside.', null, null),
  ('1512949d-08ed-46b1-8dff-c22c1dffeb4e', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 3, 'example', 'مثال: بطاقة ملوّنة', 'Example: a coloured card', 'لاحظ وسم <style> في الأعلى، وكيف تؤثر كل قاعدة على العنصر المقابل لها.', 'Notice the <style> tag at the top, and how each rule affects its matching element.', '<style>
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
<p>هذه الفقرة منسّقة باستخدام CSS.</p>', 'html'),
  ('8e4507e0-0fa6-466a-87e1-cce769deb3e4', '1a1bb94c-7b1a-480e-8101-01429536715a', 1, 'content', 'ما هو المتغيّر؟', 'What is a variable?', 'المتغيّر صندوق له اسم، نضع فيه قيمة، ونستطيع أن نستخدمها لاحقاً أو نغيّرها.

let age = 12;

هنا:
• let: كلمة تخبر JavaScript أننا ننشئ متغيّراً جديداً.
• age: اسم الصندوق. اختر اسماً يصف محتواه.
• 12: القيمة داخل الصندوق.
• ; : تنهي الجملة.

نستخدم const بدل let عندما تكون القيمة ثابتة لن تتغيّر أبداً.', 'A variable is a named box. We put a value in it, then use it later or change it.

let age = 12;

Here:
• let: tells JavaScript we''re creating a new variable.
• age: the name of the box. Pick a name that describes what''s inside.
• 12: the value in the box.
• ; : ends the statement.

Use const instead of let when the value will never change.', null, null),
  ('91450c99-9592-40e1-84d7-0c7826d70d7a', '1a1bb94c-7b1a-480e-8101-01429536715a', 2, 'content', 'أنواع القيم', 'Types of values', '• الرقم (Number): let score = 95;
• النص (String): let name = "ليان"; — لاحظ علامتي التنصيص.
• المنطقي (Boolean): let isReady = true; — إما true أو false فقط.

لطباعة قيمة على الشاشة نستخدم console.log:

console.log(name);

ستظهر النتيجة في «الطرفية» أسفل المعاينة.', '• Number: let score = 95;
• String: let name = "Layan"; — note the quotation marks.
• Boolean: let isReady = true; — either true or false, nothing else.

To print a value we use console.log:

console.log(name);

The result appears in the console below the preview.', null, null),
  ('90450b06-1b7d-4b58-874c-73fa2abc2d65', '1a1bb94c-7b1a-480e-8101-01429536715a', 3, 'example', 'مثال: بطاقة طالب', 'Example: a student card', 'لاحظ كيف نجمع النصوص مع المتغيّرات باستخدام علامة +.', 'Notice how we join text and variables together using the + sign.', 'let name = "ليان";
let grade = 7;
let points = 120;

console.log("الاسم: " + name);
console.log("الصف: " + grade);
console.log("النقاط: " + points);

// نستطيع تغيير قيمة المتغيّر
points = points + 10;
console.log("النقاط بعد الإضافة: " + points);', 'javascript'),
  ('b60bd071-2236-4b11-86bc-284a0d8427b8', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 1, 'content', 'القرار في الحياة والبرمجة', 'Decisions in life and in code', 'كل يوم تتخذ قرارات شرطية: «إذا كان الجو ماطراً، آخذ المظلة. وإلا، لا آخذها.»

في JavaScript نكتبها هكذا:

if (isRaining) {
  console.log("خذ المظلة");
} else {
  console.log("لا حاجة للمظلة");
}

الشرط داخل الأقواس ( ) يجب أن ينتج true أو false.', 'You make conditional decisions every day: "If it''s raining, take an umbrella. Otherwise, don''t."

In JavaScript we write it like this:

if (isRaining) {
  console.log("Take an umbrella");
} else {
  console.log("No umbrella needed");
}

The condition inside the parentheses ( ) must evaluate to true or false.', null, null),
  ('b30bcbb8-a822-4588-8b29-be305b2e4140', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 2, 'content', 'عوامل المقارنة', 'Comparison operators', '• >  أكبر من
• <  أصغر من
• >= أكبر من أو يساوي
• <= أصغر من أو يساوي
• === يساوي تماماً
• !== لا يساوي

تحذير مهم: علامة = واحدة تعني «ضع القيمة»، أما === فتعني «قارن». هذا خطأ شائع جداً عند المبتدئين!

إذا كان لديك أكثر من حالتين، استخدم else if:

if (score >= 90) { ... }
else if (score >= 75) { ... }
else { ... }', '• >  greater than
• <  less than
• >= greater than or equal
• <= less than or equal
• === exactly equal
• !== not equal

Important warning: a single = means "assign this value", while === means "compare". This trips up beginners constantly!

When you have more than two cases, use else if:

if (score >= 90) { ... }
else if (score >= 75) { ... }
else { ... }', null, null),
  ('b40bcd4b-2e0e-4fff-865f-a0d4ce21a0d4', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 3, 'example', 'مثال: تقدير الطالب', 'Example: a student''s grade band', 'لاحظ أن JavaScript يفحص الشروط بالترتيب، ويتوقف عند أول شرط صحيح.', 'Notice that JavaScript checks the conditions in order and stops at the first true one.', 'let score = 82;

if (score >= 90) {
  console.log("ممتاز");
} else if (score >= 80) {
  console.log("جيد جداً");
} else if (score >= 65) {
  console.log("جيد");
} else {
  console.log("تحتاج مراجعة");
}', 'javascript'),
  ('c12a0ed2-34c7-4fb8-8a12-ee96f5f12e8a', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', 1, 'content', 'لماذا نحتاج الحلقات؟', 'Why do we need loops?', 'تخيّل أنك تريد طباعة الأرقام من 1 إلى 100. هل ستكتب console.log مئة مرة؟

الحلقة تحلّ هذا: نكتب الخطوة مرة واحدة، ونخبر الحاسوب كم مرة يكرّرها.

هذا هو مبدأ DRY: Don''t Repeat Yourself — لا تكرّر نفسك.', 'Imagine printing the numbers 1 to 100. Would you write console.log a hundred times?

A loop solves this: write the step once, and tell the computer how many times to repeat it.

This is the DRY principle: Don''t Repeat Yourself.', null, null),
  ('c02a0d3f-bab2-4a2f-8a98-e7107adcf76e', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', 2, 'content', 'حلقة for', 'The for loop', 'for (let i = 1; i <= 5; i++) {
  console.log(i);
}

داخل الأقواس ثلاثة أجزاء تفصلها فاصلة منقوطة:

1. let i = 1 — من أين نبدأ (العدّاد).
2. i <= 5 — متى نتوقف (الشرط). ما دام صحيحاً، الحلقة تستمر.
3. i++ — كيف نتقدّم. i++ تعني «زد i بمقدار واحد».

حذار من الحلقة اللانهائية: لو نسيت i++ فلن تتوقف الحلقة أبداً!', 'for (let i = 1; i <= 5; i++) {
  console.log(i);
}

The parentheses hold three parts separated by semicolons:

1. let i = 1 — where we start (the counter).
2. i <= 5 — when we stop (the condition). While it''s true, the loop keeps going.
3. i++ — how we move forward. i++ means "increase i by one".

Beware the infinite loop: forget the i++ and the loop never stops!', null, null),
  ('bf2a0bac-409e-44a6-8-4b-40f6ffc8c052', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', 3, 'example', 'مثال: جدول الضرب', 'Example: a times table', 'حلقة واحدة تطبع جدول ضرب كامل. تخيّل كم سطراً كنت ستكتب بدونها.', 'One loop prints an entire times table. Imagine how many lines you''d write without it.', 'let number = 7;

for (let i = 1; i <= 10; i++) {
  let result = number * i;
  console.log(number + " × " + i + " = " + result);
}', 'javascript'),
  ('966e24b3-4757-445f-82ec-64f14ddc5b91', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 1, 'content', 'الدالة (Function)', 'The function', 'الدالة قطعة كود لها اسم، نكتبها مرة ونستدعيها كلما احتجناها.

function sayHello() {
  console.log("مرحباً!");
}

sayHello(); // استدعاء الدالة

الدالة تستطيع أن تستقبل «مُدخلات» بين القوسين، وأن تُرجع نتيجة بكلمة return:

function add(a, b) {
  return a + b;
}', 'A function is a named piece of code. Write it once, call it whenever you need it.

function sayHello() {
  console.log("Hello!");
}

sayHello(); // calling the function

A function can take "inputs" between the parentheses, and hand back a result with return:

function add(a, b) {
  return a + b;
}', null, null),
  ('976e2646-cd43-4ed6-8a2d-789064b1851c', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 2, 'content', 'تفكيك المشروع', 'Decomposing the project', 'قبل أن نكتب سطراً واحداً، نفكّك اللعبة (تذكر الدرس الأول!):

1. الحاسوب يختار رقماً سرياً بين 1 و 10.
2. اللاعب يخمّن رقماً.
3. نقارن: إذا كان التخمين أكبر، نقول «أقل من ذلك». إذا كان أصغر، نقول «أكبر من ذلك».
4. إذا تساوى، نقول «أحسنت!».

لاختيار رقم عشوائي نستخدم:
Math.floor(Math.random() * 10) + 1', 'Before writing a single line, we decompose the game (remember lesson one!):

1. The computer picks a secret number between 1 and 10.
2. The player guesses a number.
3. We compare: if the guess is too high, say "lower". If too low, say "higher".
4. If they match, say "well done!".

To pick a random number we use:
Math.floor(Math.random() * 10) + 1', null, null),
  ('986e27d9-532f-494d-834b-ef16ceb9d512', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 3, 'example', 'مثال: هيكل اللعبة', 'Example: the game''s skeleton', 'لاحظ كيف جمعنا الدالة والشرط والمتغيّر معاً. هذا هو المشروع الحقيقي!', 'See how we combined a function, a condition, and variables. This is a real project!', 'let secret = Math.floor(Math.random() * 10) + 1;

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
console.log("الرقم السري كان: " + secret);', 'javascript'),
  ('b1a003fc-59e8-4906-817b-7f5060b880d0', '1e1bbf98-92c9-41ea-8732-da18eb0e5a18', 1, 'content', 'ما هو الذكاء الاصطناعي؟', 'What is artificial intelligence?', 'الذكاء الاصطناعي برامج تتعلّم من كمّ هائل من الأمثلة، ثم تتنبّأ بالإجابة الأرجح.

مهم جداً أن تفهم: النموذج لا «يعرف» الحقيقة، بل يتوقّع ما الكلمة التالية الأرجح. لذلك قد يعطيك إجابة تبدو واثقة وهي خاطئة تماماً. نسمّي هذا «الهلوسة».

الذكاء الاصطناعي أداة قوية — لكنها أداة، تماماً كالآلة الحاسبة. الآلة الحاسبة لا تعفيك من فهم الرياضيات.', 'AI is software that learns from an enormous number of examples, then predicts the most likely answer.

This matters: the model doesn''t "know" the truth — it predicts the next likely word. So it can hand you a confident-sounding answer that is completely wrong. We call this a "hallucination".

AI is a powerful tool — but it is a tool, just like a calculator. A calculator doesn''t excuse you from understanding maths.', null, null),
  ('b4a008b5-dfd3-437d-8b73-dbc89473dc32', '1e1bbf98-92c9-41ea-8732-da18eb0e5a18', 2, 'content', 'قواعد الاستخدام الآمن', 'Rules for safe use', '1. لا تشارك معلوماتك الشخصية أبداً: اسمك الكامل، عنوانك، مدرستك، رقم هاتفك، أو صورك.

2. تحقّق دائماً: لا تصدّق أي معلومة دون التأكد منها من مصدر موثوق.

3. لا تدع الذكاء الاصطناعي يفكّر بدلاً عنك: اطلب تلميحاً، لا حلاً جاهزاً. عقلك يقوى بالتمرين، لا بالاختصار.

4. الأمانة العلمية: نسخ إجابة ذكاء اصطناعي وتقديمها كأنها من عندك غشّ.

5. إذا رأيت محتوى مزعجاً أو غير لائق، أخبر معلمك فوراً.', '1. Never share personal information: your full name, address, school, phone number, or photos.

2. Always verify: don''t believe a claim until you''ve checked it against a trusted source.

3. Don''t let AI think for you: ask for a hint, not a finished answer. Your brain grows through practice, not shortcuts.

4. Academic honesty: copying an AI''s answer and presenting it as your own is cheating.

5. If you see anything upsetting or inappropriate, tell your teacher immediately.', null, null),
  ('b3a00722-65bf-4df4-829e-0652a195fa51', '1e1bbf98-92c9-41ea-8732-da18eb0e5a18', 3, 'example', 'مثال: طلب جيد مقابل طلب سيّئ', 'Example: a good ask vs. a bad ask', 'الفرق بين استخدام يعلّمك واستخدام يُضعفك.', 'The difference between a use that teaches you and a use that weakens you.', '❌ طلب سيّئ:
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
"أنا طالب في الصف التاسع، اشرح لي الحلقات ببساطة."', 'html'),
  ('c107af20-83f0-423a-82f7-ad1a44f7b15a', 'fd9b1490-b34e-438e-8ed5-971eb0e9981e', 1, 'content', 'ما هو الـ Prompt؟', 'What is a prompt?', 'الـ Prompt هو الطلب الذي تكتبه للذكاء الاصطناعي.

تخيّل أنك ترسل زميلك لشراء شيء من الدكان. لو قلت «اشترِ شيئاً» فسيعود بأي شيء. ولو قلت «اشترِ رغيفي خبز أبيض من مخبز الحي» فستحصل على ما تريد بالضبط.

الذكاء الاصطناعي مثل ذلك تماماً: كلما كان طلبك أوضح، كانت النتيجة أدق. الطلب الغامض يعطي إجابة غامضة.', 'A prompt is the request you write to an AI.

Imagine sending a friend to the shop. Say "buy something" and they''ll come back with anything. Say "buy two loaves of white bread from the bakery on our street" and you get exactly what you wanted.

AI works the same way: the clearer your ask, the better the answer. A vague prompt gets a vague reply.', null, null),
  ('c407b3d9-09db-4cb1-8322-38098cde3808', 'fd9b1490-b34e-438e-8ed5-971eb0e9981e', 2, 'content', 'أركان الطلب الجيد', 'The parts of a good prompt', 'الطلب الجيد يجيب عن أربعة أسئلة:

1. السياق: من أنت؟ «أنا طالب في الصف التاسع.»

2. المهمة: ماذا تريد بالضبط؟ «اشرح لي الفرق بين let و const.»

3. الشكل: كيف تريد الإجابة؟ «في ثلاث نقاط قصيرة، بالعربية.»

4. القيود: ما الذي لا تريده؟ «لا تعطني الحل الكامل، أعطني تلميحاً فقط.»

جرّب دائماً: اكتب طلبك، اقرأ الإجابة، ثم حسّن طلبك. هذه تسمى «التكرار».', 'A good prompt answers four questions:

1. Context: who are you? "I''m a grade 9 student."

2. Task: what exactly do you want? "Explain the difference between let and const."

3. Format: how should the answer look? "In three short bullets, in Arabic."

4. Constraints: what do you not want? "Don''t give me the full solution, just a hint."

Always iterate: write the prompt, read the answer, then improve the prompt.', null, null),
  ('c307b246-8fc7-4728-8cc0-256e52cf496e', 'fd9b1490-b34e-438e-8ed5-971eb0e9981e', 3, 'example', 'مثال: من طلب ضعيف إلى طلب ممتاز', 'Example: from a weak prompt to an excellent one', 'لاحظ كيف تتحسّن الجودة مع كل إضافة.', 'Watch the quality improve with each addition.', 'المستوى 1 (ضعيف):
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
 لا تحل واجبي — أريد أن أفهم فقط."', 'html'),
  ('45d538b7-9680-46e1-82ca-ab1aadc55af9', 'fe9b1623-393a-4e05-8385-ea7da37d5642', 1, 'content', 'لماذا بايثون؟', 'Why Python?', 'بايثون لغة برمجة صُمّمت لتكون قريبة من لغة البشر. تعليمة الطباعة فيها تُكتب هكذا:

print("مرحباً")

هذا كل شيء. لا فاصلة منقوطة في النهاية، ولا أقواس معقوفة { }.

لهذا السبب تُستخدم بايثون في تحليل البيانات، وفي الذكاء الاصطناعي، وفي مواقع الإنترنت. وهي أول لغة تُدرّس في أغلب جامعات العالم اليوم.

إن كنت أنهيت دروس JavaScript، ستلاحظ أن الأفكار نفسها: متغيّرات، شروط، حلقات. ما يتغيّر هو شكل الكتابة فقط.', 'Python is a programming language designed to sit close to human language. Printing looks like this:

print("Hello")

That''s the whole line. No semicolon at the end, no curly braces { }.

That readability is why Python runs data analysis, artificial intelligence, and a large share of the web. It is also the first language taught in most universities today.

If you finished the JavaScript lessons you''ll recognise every idea here: variables, conditions, loops. Only the spelling changes.', null, null),
  ('46d53a4a-1c6c-4158-8ab9-7b1263417ba2', 'fe9b1623-393a-4e05-8385-ea7da37d5642', 2, 'content', 'النص (String) وعلامات التنصيص', 'Strings and quotation marks', 'أي حروف نريد طباعتها كما هي، نضعها بين علامتي تنصيص. بايثون تقبل الاثنتين:

print("مرحباً")
print(''مرحباً'')

المهم أن تفتح وتغلق بنفس النوع. لو كتبت "مرحباً'' فسيظهر خطأ اسمه SyntaxError.

وإذا نسيت علامتي التنصيص تماماً:

print(مرحباً)

ستظن بايثون أن «مرحباً» اسم متغيّر لا نص، وستشتكي بـ NameError. تذكّر القاعدة: نص = بين تنصيص.

يمكنك طباعة أكثر من قيمة في سطر واحد بفصلها بفاصلة، وبايثون تضع مسافة بينها تلقائياً:

print("صفّي هو", 7)', 'Anything we want printed literally goes inside quotation marks. Python accepts either kind:

print("Hello")
print(''Hello'')

What matters is opening and closing with the same one. Write "Hello'' and you get a SyntaxError.

And if you drop the quotes entirely:

print(Hello)

Python assumes Hello is the name of a variable, not text, and raises a NameError. Remember the rule: text lives inside quotes.

You can print several values on one line by separating them with a comma — Python inserts a space between them for you:

print("My grade is", 7)', null, null),
  ('47d53bdd-a258-4bcf-81a7-2cfeeea2d47a', 'fe9b1623-393a-4e05-8385-ea7da37d5642', 3, 'example', 'مثال: بطاقة تعريف مطبوعة', 'Example: a printed profile card', 'لاحظ السطر الذي يبدأ بعلامة #: هذا تعليق، بايثون تتجاهله تماماً. نكتبه لنشرح لأنفسنا ولزملائنا ماذا يفعل الكود.

ولاحظ أيضاً السطر الأخير: قيمتان داخل print مفصولتان بفاصلة.', 'Notice the line starting with #: that''s a comment, and Python ignores it completely. We write comments to explain the code to ourselves and to our classmates.

Also notice the last line: two values inside one print, separated by a comma.', '# بطاقة تعريف بسيطة
print("=============================")
print("الاسم: ليان")
print("المدرسة: مدرسة الأمير حسن")
print("=============================")

# سطر فارغ يفصل بين الأقسام
print()

# قيمتان في أمر طباعة واحد
print("عدد النقاط:", 120)', 'python'),
  ('40d530d8-2843-4646-8896-e69e6919071e', 'fe9b1623-393a-4e05-8385-ea7da37d5642', 4, 'exercise', 'دورك الآن', 'Your turn', 'انتقل إلى التمرين واكتب بطاقتك أنت. استخدم اسمك الأول فقط — لا تكتب اسم عائلتك ولا عنوانك ولا رقم هاتفك، تماماً كما تعلّمنا في درس الاستخدام الآمن.', 'Move on to the exercise and write your own card. Use your first name only — no family name, address, or phone number, exactly as we learned in the safe-use lesson.', null, null),
  ('f3ecb612-a910-4b88-8afc-5d9a9cfda19a', 'ff9b17b6-bf26-487c-80bd-0fcabec13032', 1, 'content', 'المتغيّر في بايثون', 'Variables in Python', 'المتغيّر صندوق له اسم. في بايثون لا نكتب let ولا const ولا var — نكتب الاسم وعلامة يساوي والقيمة، وانتهى:

name = "ليان"
age = 12
height = 1.52

بايثون تعرف النوع وحدها:

• str: نص، بين تنصيص.
• int: عدد صحيح، بلا كسور.
• float: عدد عشري، فيه فاصلة عشرية (نكتبها نقطة).
• bool: صح أو خطأ، ويُكتبان True و False — بحرف كبير في أوّلهما، وهذا مهم.

قواعد التسمية: بلا مسافات، ولا تبدأ برقم، والأحرف الكبيرة والصغيرة تفرق — score غير Score.', 'A variable is a named box. In Python there is no let, const, or var — you write the name, an equals sign, and the value:

name = "Layan"
age = 12
height = 1.52

Python works out the type itself:

• str: text, inside quotes.
• int: a whole number.
• float: a decimal number (written with a dot).
• bool: true or false, spelled True and False — capital first letter, and that matters.

Naming rules: no spaces, never start with a digit, and case matters — score is not Score.', null, null),
  ('f2ecb47f-2efc-45ff-823e-ffe8021e96a7', 'ff9b17b6-bf26-487c-80bd-0fcabec13032', 2, 'content', 'الحساب، و f-string', 'Arithmetic, and the f-string', 'العمليات: + جمع، - طرح، * ضرب، / قسمة، // قسمة صحيحة (بلا كسر)، % الباقي، ** أُسّ.

مثال: 7 // 2 تساوي 3، أما 7 % 2 فتساوي 1.

لطباعة جملة فيها متغيّر، أسهل طريقة في بايثون هي f-string: نضع حرف f قبل علامة التنصيص، ونضع اسم المتغيّر بين قوسين معقوفين { }:

name = "ليان"
score = 95
print(f"حصلت {name} على {score} علامة")

لا تنسَ حرف f! بدونه ستُطبع الأقواس المعقوفة كما هي.', 'The operators: + add, - subtract, * multiply, / divide, // integer division, % remainder, ** power.

For example 7 // 2 is 3, while 7 % 2 is 1.

To print a sentence containing a variable, the easiest way in Python is an f-string: put an f before the quote and the variable name inside curly braces { }:

name = "Layan"
score = 95
print(f"{name} scored {score} marks")

Don''t forget the f! Without it the braces are printed literally.', null, null),
  ('f1ecb2ec-b4e8-4076-8504-329aa6d53362', 'ff9b17b6-bf26-487c-80bd-0fcabec13032', 3, 'content', '‏input() تعطيك نصاً دائماً', 'input() always hands you text', 'الدالة input() تسأل المستخدم وتنتظر ما يكتبه. لكن انتبه جيداً: مهما كتب المستخدم، فإن input() تُرجع نصاً (str) وليس رقماً.

age = input("كم عمرك؟ ")
print(age + 1)   # ← خطأ!

الرسالة التي ستراها: TypeError. لماذا؟ لأن بايثون تحاول جمع نص مع رقم، وهذا مستحيل. لو كتب المستخدم 12، فما تحمله age هو "12" — نص فيه رقمان، لا الرقم اثنا عشر.

الحل: نحوّل بأنفسنا باستخدام int() للعدد الصحيح، أو float() للعشري:

age = int(input("كم عمرك؟ "))
print(age + 1)   # ← يعمل

اقرأها من الداخل إلى الخارج: أولاً input() تجمع النص، ثم int() تحوّله إلى رقم.', 'The input() function asks the user something and waits for them to type. But be careful: whatever they type, input() hands back text (str), never a number.

age = input("How old are you? ")
print(age + 1)   # ← error!

The message you''d see is a TypeError. Why? Because Python is trying to add text to a number, which is impossible. If the user typed 12, what age holds is "12" — two characters, not the number twelve.

The fix is to convert it yourself with int() for whole numbers, or float() for decimals:

age = int(input("How old are you? "))
print(age + 1)   # ← works

Read it from the inside out: input() collects the text first, then int() turns it into a number.', null, null),
  ('f0ecb159-3ad4-4aed-835c-7044c2bc0fc4', 'ff9b17b6-bf26-487c-80bd-0fcabec13032', 4, 'example', 'مثال: حاسبة معدّل بسيطة', 'Example: a simple average calculator', 'لاحظ ثلاثة أشياء: التحويل بـ int حول كل input، عملية القسمة، و f-string في الطباعة. ولاحظ round التي تقرّب العدد العشري إلى منزلتين.', 'Notice three things: the int conversion wrapped around each input, the division, and the f-string in the print. Also notice round, which trims the decimal to two places.', '# حاسبة معدّل ثلاث مواد
name = "ليان"

math = int(input("علامة الرياضيات: "))
arabic = int(input("علامة اللغة العربية: "))
science = int(input("علامة العلوم: "))

total = math + arabic + science
average = total / 3

print(f"الطالبة: {name}")
print(f"المجموع: {total}")
print(f"المعدّل: {round(average, 2)}")', 'python'),
  ('e8ce77b1-bba1-402f-836f-179ea46fd7e0', '009b1949-4511-42f3-858a-fbba45acfc3c', 1, 'content', 'المسافة البادئة ليست زينة', 'Indentation is not decoration', 'هذا أهم اختلاف بين بايثون وبقية اللغات، وأكثر خطأ يقع فيه المبتدئون.

في JavaScript نحدّد الكتلة بالأقواس المعقوفة { }. أما بايثون فتحدّدها بالمسافة البادئة: الأسطر التي تُزاح إلى الداخل هي التي تنتمي للشرط.

if score >= 50:
    print("ناجح")
print("انتهى البرنامج")

السطر الأول المُزاح يُطبع فقط عند تحقق الشرط. أما السطر الأخير فهو خارج الشرط ويُطبع دائماً، لأنه رجع إلى الحافة.

القاعدة العملية: أربع مسافات لكل مستوى. اضغط زر Tab أو أربع مسافات — لكن لا تخلط بينهما في الملف نفسه، وإلا ظهر لك IndentationError.

المسافة البادئة في بايثون ليست تجميلاً — إنها جزء من معنى البرنامج.', 'This is the biggest difference between Python and other languages, and the mistake beginners hit most.

In JavaScript a block is marked by curly braces { }. Python marks it with indentation instead: the lines pushed inwards are the ones that belong to the condition.

if score >= 50:
    print("Pass")
print("Program finished")

The indented line only prints when the condition holds. The last line sits outside the condition and always prints, because it came back to the margin.

The practical rule: four spaces per level. Use Tab or four spaces — but never mix the two in one file, or you''ll meet an IndentationError.

Indentation in Python isn''t cosmetic — it is part of what the program means.', null, null),
  ('e5ce72f8-418d-4aa6-85bb-ca7a2275b9d9', '009b1949-4511-42f3-858a-fbba45acfc3c', 2, 'content', 'النقطتان : تفتحان الكتلة', 'The colon opens the block', 'كل سطر يفتح كتلة جديدة في بايثون ينتهي بنقطتين رأسيتين : — بلا استثناء.

if age >= 13:
elif age >= 6:
else:

نسيان النقطتين يعطي SyntaxError، ورسالة الخطأ ستشير إلى السطر التالي لا إلى سطرك — وهذا ما يربك المبتدئ. لذلك إن رأيت SyntaxError، فانظر إلى السطر الذي قبله وتأكد من النقطتين.

عوامل المقارنة: > أكبر، < أصغر، >= أكبر أو يساوي، <= أصغر أو يساوي، == يساوي، != لا يساوي.

انتبه: == للمقارنة (علامتان)، و = للإسناد (علامة واحدة). كتابة if score = 90 خطأ صريح في بايثون.

ولربط شرطين نستخدم كلمات إنجليزية مقروءة بدل الرموز: and و or و not.', 'Every line that opens a new block in Python ends with a colon : — no exceptions.

if age >= 13:
elif age >= 6:
else:

A missing colon gives a SyntaxError, and the message points at the following line rather than yours — which is exactly what confuses beginners. So when you see a SyntaxError, look at the line above and check its colon.

Comparison operators: > greater, < less, >= greater or equal, <= less or equal, == equal, != not equal.

Watch out: == compares (two signs), = assigns (one sign). Writing if score = 90 is an outright error in Python.

And to join two conditions we use readable English words instead of symbols: and, or, not.', null, null),
  ('e6ce748b-c778-451d-81b6-8196ae4769a8', '009b1949-4511-42f3-858a-fbba45acfc3c', 3, 'example', 'مثال: تصنيف التذكرة حسب العمر', 'Example: ticket price by age', 'تتبّع الكود بعينك: بايثون تفحص الشروط من الأعلى إلى الأسفل، وتتوقف عند أول شرط صحيح وتتجاهل الباقي. لذلك ترتيب elif مهم جداً.

لاحظ أيضاً أن كل سطر تحت النقطتين مُزاح أربع مسافات، وأن السطر الأخير رجع إلى الحافة لأنه خارج الشرط.', 'Trace it with your eye: Python checks conditions top to bottom, stops at the first true one, and skips the rest. That''s why the order of the elif branches matters so much.

Notice too that every line under a colon is indented by four spaces, and that the final line returns to the margin because it sits outside the condition.', 'age = int(input("كم عمرك؟ "))

if age < 6:
    price = 0
    print("الدخول مجاني")
elif age < 13:
    price = 2
    print("تذكرة أطفال")
elif age < 18:
    price = 3
    print("تذكرة طلاب")
else:
    price = 5
    print("تذكرة بالغين")

# هذا السطر خارج الشرط — يُطبع في كل الحالات
print(f"السعر: {price} دينار")', 'python'),
  ('ebce7c6a-4d64-4f94-8595-53c0239333bf', '009b1949-4511-42f3-858a-fbba45acfc3c', 4, 'quiz', 'قبل الاختبار', 'Before the quiz', 'راجع بسرعة: ما الذي ينهي سطر if؟ وكم مسافة نُزيح السطر الذي تحته؟ وما الفرق بين = و == ؟ إن أجبت عن الثلاثة بثقة، انتقل إلى الاختبار.', 'Quick review: what ends an if line? How far do we indent the line beneath it? And what''s the difference between = and ==? If you can answer all three confidently, go ahead to the quiz.', null, null),
  ('0cb681f4-ce31-44d6-83d7-8aadedae856c', '019b1adc-cafd-4d6a-8349-9484acc98c84', 1, 'content', 'حلقة for و دالة range', 'The for loop and range', 'حلقة for في بايثون أبسط بكثير منها في JavaScript. لا يوجد عدّاد نزيده بأنفسنا، بل نقول ببساطة: «لكل عنصر في هذه المجموعة، افعل كذا».

for i in range(5):
    print(i)

النتيجة: 0 و 1 و 2 و 3 و 4.

لاحظ أمرين مهمّين:

1. ‏range تبدأ من الصفر تلقائياً.
2. ‏range لا تشمل رقم النهاية أبداً. ‏range(5) تعني «من 0 إلى ما قبل 5». لهذا طبعنا خمسة أرقام لكن الرقم 5 نفسه لم يظهر.

هذه أشهر نقطة ارتباك في بايثون. لو أردت الأرقام من 1 إلى 10 فعلاً، اكتب range(1, 11) — أي ابدأ من 1 وتوقّف قبل 11.

ويمكن إضافة خطوة ثالثة: range(0, 20, 5) تعطي 0، 5، 10، 15.', 'Python''s for loop is far simpler than JavaScript''s. There is no counter you advance yourself; you simply say "for each item in this collection, do this".

for i in range(5):
    print(i)

The result: 0, 1, 2, 3, 4.

Two important details:

1. range starts at zero automatically.
2. range never includes its end number. range(5) means "from 0 up to but not including 5". That''s why five numbers printed but 5 itself never appeared.

This is the single most confusing point in Python. If you genuinely want 1 to 10, write range(1, 11) — start at 1, stop before 11.

You can add a third value for the step: range(0, 20, 5) gives 0, 5, 10, 15.', null, null),
  ('0fb686ad-541d-4f4d-8bab-19e063d425fa', '019b1adc-cafd-4d6a-8349-9484acc98c84', 2, 'content', 'حلقة while', 'The while loop', 'نستخدم for عندما نعرف عدد التكرارات مسبقاً، و while عندما لا نعرف — «كرّر ما دام هذا الشرط صحيحاً».

count = 3
while count > 0:
    print(count)
    count = count - 1
print("انطلق!")

السطر count = count - 1 هو الأهم. لو حذفته لبقي count يساوي 3 إلى الأبد، وستدور الحلقة بلا توقف. نسمّي هذا «الحلقة اللانهائية»، وهي أشهر خطأ في while.

القاعدة الذهبية: كل حلقة while يجب أن تحتوي سطراً يقرّبها من نهايتها.

ويمكن اختصار السطر بكتابة count -= 1، وهي تعني نفس الشيء تماماً.

ولاحظ أن كلا النوعين — for و while — ينتهي سطرهما بنقطتين، وما تحتهما مُزاح. نفس القاعدتين اللتين تعلّمناهما في درس الشروط.', 'Use for when you know the number of repetitions in advance, and while when you don''t — "repeat as long as this condition holds".

count = 3
while count > 0:
    print(count)
    count = count - 1
print("Go!")

The line count = count - 1 is the crucial one. Delete it and count stays at 3 forever, so the loop never stops. We call that an infinite loop, and it''s the classic while mistake.

The golden rule: every while loop must contain a line that moves it closer to ending.

You can shorten that line to count -= 1, which means exactly the same thing.

And notice that both kinds — for and while — end their line with a colon and indent what follows. The same two rules from the conditions lesson.', null, null),
  ('0eb6851a-da09-49c4-82b4-01322e8bfeed', '019b1adc-cafd-4d6a-8349-9484acc98c84', 3, 'example', 'مثال: جدول ضرب وعدّ تنازلي', 'Example: a times table and a countdown', 'برنامجان صغيران في واحد. ركّز على range(1, 11): كتبنا 11 لأننا نريد الرقم 10 أن يظهر، و range تتوقف قبل نهايتها دائماً.', 'Two small programs in one. Focus on range(1, 11): we wrote 11 because we want 10 to appear, and range always stops before its end value.', 'number = 7

# حلقة for: نعرف عدد التكرارات (عشرة)
for i in range(1, 11):
    result = number * i
    print(f"{number} × {i} = {result}")

print()

# حلقة while: نكرّر ما دام الشرط صحيحاً
count = 3
while count > 0:
    print(count)
    count -= 1

print("انتهى العدّ!")', 'python'),
  ('09b67d3b-5ff5-443b-8643-490069abb176', '019b1adc-cafd-4d6a-8349-9484acc98c84', 4, 'exercise', 'دورك الآن', 'Your turn', 'في التمرين ستكتب الحلقتين معاً. قبل أن تبدأ، أجب في ذهنك: إن أردت الأرقام من 1 إلى 10، ماذا تكتب داخل range؟', 'In the exercise you''ll write both loops. Before you start, answer this in your head: if you want the numbers 1 to 10, what goes inside range?', null, null),
  ('f222736b-e0c2-497d-82e0-3a16d2e4bce8', '029b1c6f-50e9-47e1-8272-6b8e53849450', 1, 'content', 'ما هي القائمة؟', 'What is a list?', 'تخيّل أنك تريد تخزين علامات ثلاثين طالباً. هل ستنشئ ثلاثين متغيّراً؟

القائمة (list) صندوق واحد يحمل عدة قيم مرتّبة، ونكتبها بين قوسين مربّعين:

scores = [88, 92, 75, 60]
names = ["ليان", "عمر", "سلمى"]

للوصول إلى عنصر نستخدم رقم موقعه، ويُسمى «الفهرس» (index):

print(scores[0])   # 88
print(scores[2])   # 75

انتبه جيداً: الفهرس يبدأ من الصفر لا من الواحد. العنصر الأول هو scores[0]، والرابع هو scores[3].

ولمعرفة عدد العناصر نستخدم len:

print(len(scores))   # 4

لاحظ العلاقة: آخر عنصر في القائمة فهرسه دائماً len - 1. لو كتبت scores[4] في قائمة فيها أربعة عناصر، ستحصل على IndexError.', 'Imagine storing the scores of thirty students. Would you create thirty variables?

A list is one box holding several ordered values, written inside square brackets:

scores = [88, 92, 75, 60]
names = ["Layan", "Omar", "Salma"]

To reach an item we use its position number, called the index:

print(scores[0])   # 88
print(scores[2])   # 75

Look carefully: the index starts at zero, not one. The first item is scores[0], the fourth is scores[3].

To count the items we use len:

print(len(scores))   # 4

Notice the relationship: the last item''s index is always len - 1. Write scores[4] on a four-item list and you get an IndexError.', null, null),
  ('f32274fe-66ae-43f4-86a7-398f659d088f', '029b1c6f-50e9-47e1-8272-6b8e53849450', 2, 'content', 'التعديل على القائمة، والمرور عليها', 'Changing a list, and walking through it', 'القائمة قابلة للتغيير بعد إنشائها:

• scores.append(70) تضيف عنصراً في النهاية.
• scores.remove(60) تحذف أول عنصر قيمته 60.
• scores[0] = 90 تستبدل العنصر الأول.

وأجمل ما في بايثون أننا نمرّ على القائمة مباشرة، بلا عدّاد ولا فهارس:

for score in scores:
    print(score)

اقرأها كجملة: «لكل علامة في العلامات، اطبع العلامة». المتغيّر score اسم من اختيارنا، يأخذ قيمة عنصر مختلف في كل دورة.

وهناك دوال جاهزة توفّر عليك كتابة حلقة كاملة:

• sum(scores) مجموع الأرقام.
• max(scores) أكبر قيمة، و min(scores) أصغرها.
• len(scores) عدد العناصر.

المعدّل إذن سطر واحد: sum(scores) / len(scores)', 'A list can be changed after it''s created:

• scores.append(70) adds an item at the end.
• scores.remove(60) deletes the first item equal to 60.
• scores[0] = 90 replaces the first item.

And the loveliest thing in Python: we walk a list directly, with no counter and no indexes:

for score in scores:
    print(score)

Read it as a sentence: "for each score in scores, print the score". The name score is ours to choose; it takes a different item''s value on each pass.

Some built-in functions save you a whole loop:

• sum(scores) — the total.
• max(scores) and min(scores) — the largest and smallest.
• len(scores) — how many.

So the average is a single line: sum(scores) / len(scores)', null, null),
  ('f4227691-ec99-4e6b-88bb-a8fae0bc54fc', '029b1c6f-50e9-47e1-8272-6b8e53849450', 3, 'example', 'مثال: علامات حصّة الرياضيات', 'Example: the maths lesson''s scores', 'لاحظ كيف حسبنا المعدّل بسطر واحد بفضل sum و len، وكيف مررنا على القائمة بحلقة for بلا فهارس إطلاقاً.', 'Notice how one line computes the average thanks to sum and len, and how the for loop walks the list without touching indexes at all.', 'scores = [88, 92, 75, 60, 95]

# إضافة علامة طالب تأخّر في التسليم
scores.append(83)

print("عدد الطلاب:", len(scores))
print("أعلى علامة:", max(scores))
print("أدنى علامة:", min(scores))
print("المعدّل:", round(sum(scores) / len(scores), 2))

print("\nالعلامات كلها:")
for score in scores:
    if score >= 90:
        print(score, "← ممتاز")
    else:
        print(score)', 'python'),
  ('f5227824-7285-48e2-8785-82f3a67a8210', '029b1c6f-50e9-47e1-8272-6b8e53849450', 4, 'quiz', 'قبل الاختبار', 'Before the quiz', 'سؤالان سريعان: ما فهرس العنصر الأول في القائمة؟ وإذا كانت len(scores) تساوي 5، فما فهرس آخر عنصر؟', 'Two quick questions: what is the index of the first item in a list? And if len(scores) is 5, what is the index of the last item?', null, null),
  ('1f4ba4a6-f352-4e24-813e-6e57e129e62c', '039b1e02-d6d5-4258-82ab-1a3a6da70605', 1, 'content', 'الدالة في بايثون', 'Functions in Python', 'الدالة قطعة كود لها اسم، نكتبها مرة ونستدعيها كلما احتجناها. في بايثون نعرّفها بكلمة def:

def band(score):
    if score >= 90:
        return "ممتاز"
    return "جيد"

ثلاث ملاحظات:

1. سطر def ينتهي بنقطتين، وجسم الدالة كله مُزاح — نفس القاعدة التي رافقتنا منذ درس الشروط.
2. ‏score بين القوسين اسم نستخدمه داخل الدالة فقط، ويُسمّى «المُعامل».
3. ‏return تُرجع القيمة وتُنهي الدالة فوراً. أي سطر بعدها لا يُنفَّذ.

والاستدعاء بسيط:

print(band(95))

لماذا نستخدم الدوال؟ لأن الكود المكرّر عدوّ المبرمج. لو أردت تغيير حدود التقديرات لاحقاً، ستغيّرها في مكان واحد لا في عشرين.', 'A function is a named piece of code: write it once, call it whenever you need it. In Python we define it with def:

def band(score):
    if score >= 90:
        return "Excellent"
    return "Good"

Three things to note:

1. The def line ends with a colon and the whole body is indented — the same rule we''ve had since the conditions lesson.
2. score inside the parentheses is a name used only within the function; it''s called the parameter.
3. return hands back a value and ends the function immediately. Any line after it never runs.

Calling it is simple:

print(band(95))

Why bother with functions? Because repeated code is a programmer''s enemy. If you later change the grade boundaries, you change them in one place instead of twenty.', null, null),
  ('1e4ba313-793e-489b-8775-2b88978a2bae', '039b1e02-d6d5-4258-82ab-1a3a6da70605', 2, 'content', 'تفكيك المشروع', 'Decomposing the project', 'قبل أن نكتب سطراً واحداً، نفكّك المشكلة — تماماً كما تعلّمنا في الدرس الأول من المسار كلّه.

محلّل الدرجات يجب أن:

1. يحفظ أسماء الطلاب وعلاماتهم.
2. يمرّ على كل طالب ويحسب تقديره.
3. يعدّ كم طالباً نجح وكم رسب.
4. يحسب معدّل الصف وأعلى علامة وأدنى علامة.
5. يطبع تقريراً مرتّباً.

خمس مهام صغيرة، كل واحدة تعرف كيف تحلّها وحدها. هذا هو معنى المشروع: لا شيء جديد، فقط تركيب ما تعرفه بترتيب ذكي.

نصيحة عملية: اكتب مهمة واحدة، شغّل البرنامج، تأكد أنها تعمل، ثم انتقل للتالية. لا تكتب الخمسة دفعة واحدة ثم تبحث عن الخطأ فيها كلها.', 'Before writing a single line, we decompose the problem — exactly as we learned in the very first lesson of the whole track.

The grade analyzer must:

1. Hold the students'' names and scores.
2. Walk through each student and work out their band.
3. Count how many passed and how many failed.
4. Compute the class average, the highest score, and the lowest.
5. Print a tidy report.

Five small tasks, each of which you already know how to solve. That is what a project is: nothing new, just what you know assembled in a smart order.

Practical advice: write one task, run it, confirm it works, then move to the next. Don''t write all five and then hunt for the bug across the lot.', null, null),
  ('1d4ba180-ff2a-4312-81d9-e0d6e1c75f49', '039b1e02-d6d5-4258-82ab-1a3a6da70605', 3, 'example', 'مثال: هيكل المحلّل', 'Example: the analyzer''s skeleton', 'اقرأ الكود مرتين. في المرة الأولى انظر إلى الشكل العام فقط: دالة، ثم بيانات، ثم حلقة، ثم تقرير. في المرة الثانية تتبّع قيمة passed وهي تكبر داخل الحلقة.

ولاحظ zip: دالة جاهزة تمشي على قائمتين معاً، فتعطيك اسم الطالب وعلامته في نفس الدورة.', 'Read it twice. On the first pass look only at the overall shape: a function, then the data, then a loop, then the report. On the second pass, trace the value of passed as it grows inside the loop.

Also notice zip: a built-in that walks two lists together, handing you a student''s name and score on the same pass.', 'def band(score):
    """تُرجع التقدير المقابل للعلامة."""
    if score >= 90:
        return "ممتاز"
    elif score >= 80:
        return "جيد جداً"
    elif score >= 65:
        return "جيد"
    else:
        return "يحتاج مراجعة"


names = ["ليان", "عمر", "سلمى", "زيد"]
scores = [95, 78, 88, 54]

passed = 0

print("=== تقرير الصف ===")
for name, score in zip(names, scores):
    print(f"{name}: {score} ({band(score)})")
    if score >= 65:
        passed += 1

print("------------------")
print("عدد الطلاب:", len(scores))
print("الناجحون:", passed)
print("الراسبون:", len(scores) - passed)
print("المعدّل:", round(sum(scores) / len(scores), 2))
print("أعلى علامة:", max(scores))', 'python'),
  ('244bac85-8516-4d89-85ea-24ef4a961ca0', '039b1e02-d6d5-4258-82ab-1a3a6da70605', 4, 'exercise', 'دورك: ابنِ المحلّل', 'Your turn: build the analyzer', 'لا تنسخ المثال. ابنِ نسختك أنت، وأضف إليها شيئاً من عندك: ربما رسالة تهنئة لصاحب أعلى علامة، أو نجمة ⭐ بجانب كل من تجاوز 90.', 'Don''t copy the example. Build your own version and add something of your own: perhaps a congratulations line for the top scorer, or a star next to everyone above 90.', null, null),
  ('234baaf2-0b01-4800-884a-42f22e4d92f2', '039b1e02-d6d5-4258-82ab-1a3a6da70605', 5, 'quiz', 'ختام المسار', 'End of the track', 'أنهيت مسار بايثون كاملاً: الطباعة، المتغيّرات، الشروط، الحلقات، القوائم، والدوال. الاختبار الأخير يجمع من كل درس سؤالاً.', 'You''ve finished the whole Python track: printing, variables, conditions, loops, lists, and functions. This last quiz takes one question from each lesson.', null, null)
on conflict (id) do update set
  title_ar = excluded.title_ar, title_en = excluded.title_en,
  body_ar = excluded.body_ar, body_en = excluded.body_en, example_code = excluded.example_code;

-- ── Exercises ──────────────────────────────────────────────────────────────
-- `checks` is the grading contract: pure text assertions run in the browser.
-- `hints_*` are the progressive hints behind the student AI Hint button.
insert into exercises (id, lesson_id, language, title_ar, title_en, instructions_ar, instructions_en, starter_code, checks, hints_ar, hints_en, points) values
  ('ace92d78-db64-4aa4-878d-a7dc884db81c', '161bb300-636b-4e32-8570-3d3279874132', 'html', 'اكتب خوارزمية يومك الصباحي', 'Write the algorithm for your morning', 'اكتب صفحة تشرح خطوات استعدادك للمدرسة صباحاً.

المطلوب:
1. عنوان رئيسي باستخدام الوسم <h1>.
2. قائمة مرتّبة باستخدام الوسم <ol>.
3. أربع خطوات على الأقل، كل خطوة داخل وسم <li>.

تذكّر: الخطوات يجب أن تكون واضحة ومرتّبة — الحاسوب لا يخمّن!', 'Write a page that explains how you get ready for school in the morning.

Requirements:
1. A main heading using the <h1> tag.
2. An ordered list using the <ol> tag.
3. At least four steps, each inside an <li> tag.

Remember: the steps must be clear and in order — a computer never guesses!', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', '[{"id":"c-1-1","kind":"regex","pattern":"<h1>\\s*[^\\s.<][\\s\\S]*?</h1>","label_ar":"يوجد عنوان <h1> غير فارغ","label_en":"A non-empty <h1> heading","hint_ar":"انتبه للوسم المطلوب: ضع عنوان صفحتك بين <h1> و </h1>.","hint_en":"Check the required tag: put your page title between <h1> and </h1>."},{"id":"c-1-2","kind":"contains","pattern":"<ol","label_ar":"يوجد قائمة مرتّبة <ol>","label_en":"An ordered list <ol>","hint_ar":"القائمة المرتّبة تبدأ بالوسم <ol> وتنتهي بـ </ol>.","hint_en":"An ordered list opens with <ol> and closes with </ol>."},{"id":"c-1-3","kind":"regex","pattern":"(<li>\\s*[^\\s.<][\\s\\S]*?</li>[\\s\\S]*?){4,}","label_ar":"أربع خطوات <li> على الأقل","label_en":"At least four <li> steps","hint_ar":"عدّ خطواتك: تحتاج أربع خطوات على الأقل، كل واحدة داخل <li> ... </li>.","hint_en":"Count your steps: you need at least four, each inside <li> ... </li>."}]'::jsonb, ARRAY['ابدأ بالعنوان. ما اسم خوارزميتك؟ مثلاً: «كيف أستعد للمدرسة».', 'بعد العنوان، افتح الوسم <ol> واتركه فارغاً مؤقتاً. سنملؤه بالخطوات.', 'كل خطوة تكتب هكذا: <li>أستيقظ من النوم</li>. كرّر ذلك أربع مرات بخطوات مختلفة.']::text[], ARRAY['Start with the heading. What is your algorithm called? For example: "How I get ready for school".', 'After the heading, open an <ol> tag and leave it empty for now. We''ll fill it with steps.', 'Each step looks like this: <li>I wake up</li>. Repeat it four times with different steps.']::text[], 20),
  ('afe93231-6150-451b-8314-698d61139874', '191bb7b9-e957-48a9-8fb3-10f002731062', 'html', 'خوارزمية عبور الشارع', 'The crossing-the-street algorithm', 'اكتب صفحة فيها خوارزمية عبور الشارع بأمان.

المطلوب:
1. عنوان <h1> يحمل اسم الخوارزمية.
2. فقرة <p> تشرح الهدف من الخوارزمية.
3. قائمة مرتّبة <ol> فيها خمس خطوات <li> على الأقل.

انتبه للترتيب — خطوة «انظر يميناً ويساراً» يجب أن تأتي قبل «اعبر»!', 'Write a page containing an algorithm for crossing the street safely.

Requirements:
1. An <h1> heading naming the algorithm.
2. A <p> paragraph explaining its purpose.
3. An ordered list <ol> with at least five <li> steps.

Mind the order — "look both ways" must come before "cross"!', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', '[{"id":"c-2-1","kind":"regex","pattern":"<h1>\\s*[^\\s.<][\\s\\S]*?</h1>","label_ar":"عنوان <h1> غير فارغ","label_en":"A non-empty <h1>","hint_ar":"انتبه للوسم المطلوب: العنوان بين <h1> و </h1>.","hint_en":"Check the required tag: the title goes between <h1> and </h1>."},{"id":"c-2-2","kind":"regex","pattern":"<p>\\s*[^\\s.<][\\s\\S]*?</p>","label_ar":"فقرة <p> غير فارغة","label_en":"A non-empty <p>","hint_ar":"أضف فقرة تشرح هدف الخوارزمية بين <p> و </p>.","hint_en":"Add a paragraph explaining the goal between <p> and </p>."},{"id":"c-2-3","kind":"regex","pattern":"(<li>\\s*[^\\s.<][\\s\\S]*?</li>[\\s\\S]*?){5,}","label_ar":"خمس خطوات <li> على الأقل","label_en":"At least five <li> steps","hint_ar":"تحتاج خمس خطوات. عدّ وسوم <li> في كودك.","hint_en":"You need five steps. Count the <li> tags in your code."}]'::jsonb, ARRAY['فكّر أولاً بالخطوات على ورقة، ثم اكتبها. ما أول شيء تفعله قبل أن تعبر؟', 'الفقرة <p> تجيب عن سؤال: لماذا نحتاج هذه الخوارزمية؟ مثلاً: «لنعبر الشارع بأمان».', 'خطوات مقترحة: قف على الرصيف، انظر يساراً، انظر يميناً، تأكد أن الطريق خالٍ، اعبر بهدوء.']::text[], ARRAY['Think through the steps on paper first, then write them. What''s the very first thing you do?', 'The <p> answers: why do we need this algorithm? For example: "To cross the street safely".', 'Suggested steps: stand on the pavement, look left, look right, check the road is clear, walk across calmly.']::text[], 20),
  ('aee9309e-e73c-4f92-89d5-2f0c96255030', '181bb626-6f43-4320-8758-9506875ed946', 'html', 'ابنِ صفحة التعريف الخاصة بك', 'Build your own profile page', 'ابنِ صفحة تعرّف بنفسك — استخدم اسمك الأول فقط، لا تكتب أي معلومات شخصية أخرى.

المطلوب:
1. عنوان رئيسي <h1>.
2. فقرة <p> تعرّف بك.
3. عنوان فرعي <h2> لهواياتك.
4. قائمة غير مرتّبة <ul> فيها ثلاثة عناصر <li> على الأقل.

اضغط «شغّل الكود» لترى صفحتك، ثم «تحقق من الحل».', 'Build a page that introduces you — use your first name only, and no other personal details.

Requirements:
1. A main heading <h1>.
2. A <p> paragraph introducing you.
3. An <h2> subheading for your hobbies.
4. An unordered list <ul> with at least three <li> items.

Hit "Run code" to see your page, then "Check answer".', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', '[{"id":"c-3-1","kind":"regex","pattern":"<h1>\\s*[^\\s.<][\\s\\S]*?</h1>","label_ar":"عنوان رئيسي <h1>","label_en":"A main heading <h1>","hint_ar":"انتبه للوسم المطلوب: <h1> ... </h1>.","hint_en":"Check the required tag: <h1> ... </h1>."},{"id":"c-3-2","kind":"regex","pattern":"<p>\\s*[^\\s.<][\\s\\S]*?</p>","label_ar":"فقرة <p> غير فارغة","label_en":"A non-empty <p>","hint_ar":"الفقرة تُكتب بين <p> و </p>، ويجب أن تحتوي نصاً.","hint_en":"A paragraph goes between <p> and </p>, and must contain text."},{"id":"c-3-3","kind":"regex","pattern":"<h2>\\s*[^\\s.<][\\s\\S]*?</h2>","label_ar":"عنوان فرعي <h2>","label_en":"A subheading <h2>","hint_ar":"العنوان الفرعي هو <h2> وليس <h1>. لاحظ الرقم.","hint_en":"The subheading is <h2>, not <h1>. Watch the number."},{"id":"c-3-4","kind":"contains","pattern":"<ul","label_ar":"قائمة غير مرتّبة <ul>","label_en":"An unordered list <ul>","hint_ar":"القائمة غير المرتّبة تبدأ بـ <ul> (وليس <ol>).","hint_en":"An unordered list starts with <ul> (not <ol>)."},{"id":"c-3-5","kind":"regex","pattern":"(<li>\\s*[^\\s.<][\\s\\S]*?</li>[\\s\\S]*?){3,}","label_ar":"ثلاثة عناصر <li> على الأقل","label_en":"At least three <li> items","hint_ar":"تحتاج ثلاث هوايات على الأقل، كل واحدة داخل <li>.","hint_en":"You need at least three hobbies, each inside an <li>."}]'::jsonb, ARRAY['ابدأ بالعنوان: <h1>اسمي ...</h1>. استخدم اسمك الأول فقط.', 'بعد الفقرة، أضف <h2>هواياتي</h2>، ثم افتح <ul> تحته مباشرة.', 'كل هواية تُكتب هكذا: <li>القراءة</li>. لا تنسَ إغلاق القائمة بـ </ul>.']::text[], ARRAY['Start with the heading: <h1>My name is ...</h1>. First name only.', 'After the paragraph, add <h2>My hobbies</h2>, then open a <ul> right underneath it.', 'Each hobby looks like: <li>Reading</li>. Don''t forget to close the list with </ul>.']::text[], 30),
  ('b1e93557-6d27-4a09-8233-120a21f111f6', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'html', 'نسّق صفحتك', 'Style your page', 'أضف تنسيقاً للصفحة الجاهزة أمامك.

المطلوب:
1. وسم <style> في أعلى الصفحة.
2. خاصية color لتلوين النص.
3. خاصية background-color للخلفية.
4. خاصية text-align لمحاذاة العنوان.

جرّب ألواناً مختلفة وشاهد النتيجة مباشرة في المعاينة!', 'Add styling to the page in front of you.

Requirements:
1. A <style> tag at the top of the page.
2. A color property to colour the text.
3. A background-color property for the background.
4. A text-align property to align the heading.

Try different colours and watch the preview update live!', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', '[{"id":"c-4-1","kind":"contains","pattern":"<style","label_ar":"يوجد وسم <style>","label_en":"A <style> tag is present","hint_ar":"التنسيق يُكتب داخل وسم <style> ... </style>.","hint_en":"Styling goes inside a <style> ... </style> tag."},{"id":"c-4-2","kind":"regex","pattern":"color\\s*:\\s*\\S+","label_ar":"خاصية color","label_en":"A color property","hint_ar":"استخدم color لتلوين النص، مثل: color: blue;","hint_en":"Use color to set the text colour, e.g. color: blue;"},{"id":"c-4-3","kind":"regex","pattern":"background(-color)?\\s*:\\s*\\S+","label_ar":"خاصية background-color","label_en":"A background-color property","hint_ar":"لون الخلفية يُكتب هكذا: background-color: #eef4ff;","hint_en":"Set the background like this: background-color: #eef4ff;"},{"id":"c-4-4","kind":"regex","pattern":"text-align\\s*:\\s*\\S+","label_ar":"خاصية text-align","label_en":"A text-align property","hint_ar":"لمحاذاة العنوان في الوسط: text-align: center;","hint_en":"To centre the heading: text-align: center;"}]'::jsonb, ARRAY['ابدأ بتحديد العنصر الذي تريد تنسيقه. لتنسيق العنوان اكتب: h1 { }', 'داخل الأقواس المعقوفة ضع الخصائص. مثال: h1 { color: #2546eb; text-align: center; }', 'لتلوين خلفية الصفحة كلها، نسّق العنصر body: body { background-color: #eef4ff; }']::text[], ARRAY['Start by choosing the element to style. For the heading, write: h1 { }', 'Put the properties inside the braces. Example: h1 { color: #2546eb; text-align: center; }', 'To colour the whole page background, style the body: body { background-color: #eef4ff; }']::text[], 30),
  ('b0e933c4-f313-4480-83fa-8744a3fce844', '1a1bb94c-7b1a-480e-8101-01429536715a', 'javascript', 'بطاقتك الشخصية بالمتغيّرات', 'Your profile card with variables', 'أنشئ ثلاثة متغيّرات واطبعها.

المطلوب:
1. متغيّر باسم name فيه اسمك الأول (نص بين علامتي تنصيص).
2. متغيّر باسم grade فيه صفّك (رقم).
3. متغيّر باسم points فيه عدد نقاطك (رقم).
4. استخدم console.log ثلاث مرات على الأقل لطباعتها.

ستظهر النتيجة في «الطرفية» على اليمين.', 'Create three variables and print them.

Requirements:
1. A variable called name holding your first name (a string in quotes).
2. A variable called grade holding your grade (a number).
3. A variable called points holding your points (a number).
4. Use console.log at least three times to print them.

The output appears in the console on the right.', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', '[{"id":"c-5-1","kind":"regex","pattern":"(let|const|var)\\s+name\\s*=\\s*[\"''][^\"'']+[\"'']","label_ar":"متغيّر name فيه نص غير فارغ","label_en":"A name variable holding a non-empty string","hint_ar":"النص يجب أن يكون بين علامتي تنصيص: let name = \"ليان\";","hint_en":"A string must sit inside quotes: let name = \"Layan\";"},{"id":"c-5-2","kind":"regex","pattern":"(let|const|var)\\s+grade\\s*=\\s*\\d+","label_ar":"متغيّر grade فيه رقم","label_en":"A grade variable holding a number","hint_ar":"الرقم يُكتب بلا علامات تنصيص: let grade = 7;","hint_en":"A number needs no quotes: let grade = 7;"},{"id":"c-5-3","kind":"regex","pattern":"(let|const|var)\\s+points\\s*=\\s*\\d+","label_ar":"متغيّر points فيه رقم","label_en":"A points variable holding a number","hint_ar":"أنشئ متغيّراً ثالثاً: let points = 100;","hint_en":"Create a third variable: let points = 100;"},{"id":"c-5-4","kind":"regex","pattern":"(console\\.log[\\s\\S]*?){3,}","label_ar":"ثلاث طباعات console.log على الأقل","label_en":"At least three console.log calls","hint_ar":"اطبع كل متغيّر على سطر: console.log(name);","hint_en":"Print each variable on its own line: console.log(name);"}]'::jsonb, ARRAY['المتغيّر النصي يحتاج علامتي تنصيص، والرقمي لا يحتاجها. هذا أكثر خطأ شائع!', 'لطباعة جملة كاملة اجمع النص مع المتغيّر: console.log("الاسم: " + name);', 'تأكد أن أسماء المتغيّرات مكتوبة بالضبط: name و grade و points — الأحرف الكبيرة والصغيرة تفرق.']::text[], ARRAY['A string variable needs quotes; a number doesn''t. This is the most common mistake!', 'To print a full sentence, join text and variable: console.log("Name: " + name);', 'Make sure the names are spelled exactly: name, grade, points — case matters.']::text[], 30),
  ('b3e9387d-78ff-4ef7-834e-9b9762ce8b77', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'javascript', 'برنامج التقديرات', 'The grade-band program', 'اكتب برنامجاً يحدّد تقدير الطالب حسب علامته.

المطلوب:
1. متغيّر باسم score فيه علامة (رقم).
2. جملة if للتحقق من الشرط.
3. جملة else if لحالة إضافية.
4. جملة else للحالة الأخيرة.
5. استخدم console.log لطباعة التقدير.

غيّر قيمة score وشغّل الكود عدة مرات لتختبر كل الحالات.', 'Write a program that decides a student''s grade band from their score.

Requirements:
1. A variable called score holding a number.
2. An if statement to test a condition.
3. An else if for an extra case.
4. An else for the final case.
5. Use console.log to print the band.

Change score and run it a few times to test every branch.', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', '[{"id":"c-6-1","kind":"regex","pattern":"(let|const|var)\\s+score\\s*=\\s*\\d+","label_ar":"متغيّر score فيه رقم","label_en":"A score variable holding a number","hint_ar":"ابدأ بتخزين العلامة: let score = 82;","hint_en":"Start by storing the score: let score = 82;"},{"id":"c-6-2","kind":"regex","pattern":"if\\s*\\([^)]*[<>=][^)]*\\)","label_ar":"جملة if فيها مقارنة","label_en":"An if statement with a comparison","hint_ar":"الشرط يحتاج مقارنة، مثل: if (score >= 90)","hint_en":"The condition needs a comparison, e.g. if (score >= 90)"},{"id":"c-6-3","kind":"regex","pattern":"else\\s+if\\s*\\(","label_ar":"جملة else if","label_en":"An else if statement","hint_ar":"أضف حالة وسطى: else if (score >= 80) { ... }","hint_en":"Add a middle case: else if (score >= 80) { ... }"},{"id":"c-6-4","kind":"regex","pattern":"else\\s*\\{","label_ar":"جملة else","label_en":"An else statement","hint_ar":"else هي الحالة الأخيرة، ولا تأخذ شرطاً: else { ... }","hint_en":"else is the final case and takes no condition: else { ... }"},{"id":"c-6-5","kind":"contains","pattern":"console.log","label_ar":"طباعة النتيجة","label_en":"Prints the result","hint_ar":"اطبع التقدير داخل كل حالة: console.log(\"ممتاز\");","hint_en":"Print the band inside each branch: console.log(\"Excellent\");"}]'::jsonb, ARRAY['رتّب شروطك من الأكبر إلى الأصغر. لو بدأت بـ score >= 60 فستنطبق على الجميع تقريباً!', 'الشكل الكامل: if (شرط) { ... } else if (شرط آخر) { ... } else { ... }', 'تذكّر: === للمقارنة، و = للإسناد فقط. ومع الأرقام غالباً نستخدم >= و <=.']::text[], ARRAY['Order your conditions from highest to lowest. If you start with score >= 60, almost everything matches it!', 'The full shape: if (cond) { ... } else if (other cond) { ... } else { ... }', 'Remember: === compares, = only assigns. With numbers you''ll mostly use >= and <=.']::text[], 35),
  ('b2e936ea-feeb-496e-8c02-7f84b1d48058', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', 'javascript', 'اطبع جدول الضرب', 'Print a times table', 'اكتب برنامجاً يطبع جدول ضرب رقم من اختيارك، من 1 إلى 10.

المطلوب:
1. متغيّر باسم number فيه الرقم.
2. حلقة for.
3. عدّاد يزيد باستخدام ++ أو += .
4. طباعة النتيجة داخل الحلقة باستخدام console.log.

النتيجة يجب أن تكون عشرة أسطر في الطرفية.', 'Write a program that prints the times table for a number of your choice, from 1 to 10.

Requirements:
1. A variable called number holding the number.
2. A for loop.
3. A counter that increments with ++ or +=.
4. Print the result inside the loop using console.log.

You should end up with ten lines in the console.', 'let number = 7;

// اكتب حلقتك هنا
for (  ) {

}
', '[{"id":"c-7-1","kind":"regex","pattern":"(let|const|var)\\s+number\\s*=\\s*\\d+","label_ar":"متغيّر number فيه رقم","label_en":"A number variable holding a number","hint_ar":"اختر أي رقم: let number = 7;","hint_en":"Pick any number: let number = 7;"},{"id":"c-7-2","kind":"regex","pattern":"for\\s*\\([^)]*;[^)]*;[^)]*\\)","label_ar":"حلقة for كاملة الأجزاء الثلاثة","label_en":"A for loop with all three parts","hint_ar":"الحلقة تحتاج ثلاثة أجزاء: for (let i = 1; i <= 10; i++)","hint_en":"The loop needs three parts: for (let i = 1; i <= 10; i++)"},{"id":"c-7-3","kind":"regex","pattern":"(\\+\\+|\\+=)","label_ar":"عدّاد يتقدّم (++ أو +=)","label_en":"A counter that advances (++ or +=)","hint_ar":"بدون i++ ستدور الحلقة إلى الأبد. لا تنسَها!","hint_en":"Without i++ the loop runs forever. Don''t forget it!"},{"id":"c-7-4","kind":"contains","pattern":"console.log","label_ar":"طباعة داخل الحلقة","label_en":"Prints inside the loop","hint_ar":"ضع console.log داخل قوسي الحلقة { } لتُطبع في كل دورة.","hint_en":"Put console.log inside the loop''s { } so it prints on every pass."},{"id":"c-7-5","kind":"regex","pattern":"\\*","label_ar":"عملية ضرب","label_en":"A multiplication","hint_ar":"علامة الضرب في البرمجة هي * وليست ×.","hint_en":"The multiplication sign in code is *, not ×."}]'::jsonb, ARRAY['ابدأ بالحلقة الفارغة: for (let i = 1; i <= 10; i++) { }', 'داخل الحلقة، احسب النتيجة: let result = number * i;', 'ثم اطبع الجملة كاملة: console.log(number + " × " + i + " = " + result);']::text[], ARRAY['Start with the empty loop: for (let i = 1; i <= 10; i++) { }', 'Inside the loop, compute the result: let result = number * i;', 'Then print the whole line: console.log(number + " x " + i + " = " + result);']::text[], 35),
  ('a5e92273-84d7-43e5-813e-31962ac03658', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 'javascript', 'ابنِ لعبة التخمين', 'Build the guessing game', 'اكتب لعبة تخمين الرقم كاملة.

المطلوب:
1. متغيّر secret فيه رقم عشوائي (استخدم Math.random).
2. دالة باسم checkGuess تستقبل تخميناً.
3. شرط if داخل الدالة للمقارنة.
4. كلمة return لإرجاع الرسالة.
5. استدعِ الدالة واطبع النتيجة بـ console.log.

شغّل الكود عدة مرات — الرقم السري يتغيّر في كل مرة!', 'Write the complete number-guessing game.

Requirements:
1. A secret variable holding a random number (use Math.random).
2. A function called checkGuess that takes a guess.
3. An if condition inside the function to compare.
4. A return to hand back the message.
5. Call the function and print the result with console.log.

Run it a few times — the secret number changes each run!', '// 1. الرقم السري
let secret =

// 2. الدالة
function checkGuess(guess) {

}

// 3. جرّب اللعبة
', '[{"id":"c-8-1","kind":"contains","pattern":"Math.random","label_ar":"رقم عشوائي باستخدام Math.random","label_en":"A random number using Math.random","hint_ar":"لرقم بين 1 و 10: Math.floor(Math.random() * 10) + 1","hint_en":"For a number between 1 and 10: Math.floor(Math.random() * 10) + 1"},{"id":"c-8-2","kind":"regex","pattern":"function\\s+checkGuess\\s*\\(","label_ar":"دالة باسم checkGuess","label_en":"A function named checkGuess","hint_ar":"الدالة تُعرّف هكذا: function checkGuess(guess) { ... }","hint_en":"Define the function like this: function checkGuess(guess) { ... }"},{"id":"c-8-3","kind":"regex","pattern":"if\\s*\\(","label_ar":"شرط if داخل الدالة","label_en":"An if condition inside the function","hint_ar":"قارن التخمين بالرقم السري: if (guess === secret)","hint_en":"Compare the guess to the secret: if (guess === secret)"},{"id":"c-8-4","kind":"regex","pattern":"return\\s+\\S+","label_ar":"كلمة return تُرجع قيمة","label_en":"A return that hands back a value","hint_ar":"الدالة يجب أن تُرجع رسالة: return \"أحسنت!\";","hint_en":"The function must return a message: return \"Well done!\";"},{"id":"c-8-5","kind":"regex","pattern":"checkGuess\\s*\\(\\s*\\d+","label_ar":"استدعاء الدالة برقم","label_en":"Calls the function with a number","hint_ar":"جرّب اللعبة: console.log(checkGuess(5));","hint_en":"Try the game: console.log(checkGuess(5));"}]'::jsonb, ARRAY['ابدأ بالرقم السري وحده، واطبعه للتأكد أنه يعمل: console.log(secret);', 'الدالة تحتاج ثلاث حالات: أكبر، أصغر، ويساوي. استخدم if / else if / else.', 'لا تنسَ return في كل حالة — بدونها ستُرجع الدالة undefined!']::text[], ARRAY['Start with just the secret number and print it to check it works: console.log(secret);', 'The function needs three cases: higher, lower, equal. Use if / else if / else.', 'Don''t forget a return in every branch — without it the function hands back undefined!']::text[], 50),
  ('7b124858-e5e3-408c-8610-e672c60f618e', 'fd9b1490-b34e-438e-8ed5-971eb0e9981e', 'html', 'اكتب طلباً ممتازاً', 'Write an excellent prompt', 'اكتب صفحة تعرض طلباً (Prompt) ممتازاً من تأليفك، مقسّماً إلى أركانه الأربعة.

المطلوب:
1. عنوان <h1>.
2. قائمة <ul> فيها أربعة عناصر <li>: السياق، المهمة، الشكل، القيود.
3. فقرة <p> فيها طلبك الكامل مكتوباً كجملة واحدة.
4. يجب أن يذكر طلبك كلمة «تلميح» أو «اشرح» — لأننا نطلب الفهم، لا الحل الجاهز.

تذكّر: لا تكتب أي معلومة شخصية في طلبك!', 'Write a page presenting an excellent prompt of your own, broken into its four parts.

Requirements:
1. An <h1> heading.
2. A <ul> list with four <li> items: context, task, format, constraints.
3. A <p> paragraph containing your full prompt as one sentence.
4. Your prompt must contain the word "hint" or "explain" — because we ask for understanding, not a ready-made answer.

Remember: never put personal information in your prompt!', '<h1>طلبي الممتاز</h1>

<ul>
  <li>السياق: ...</li>
  <li>المهمة: ...</li>
  <li>الشكل: ...</li>
  <li>القيود: ...</li>
</ul>

<p>الطلب الكامل: ...</p>
', '[{"id":"c-10-1","kind":"regex","pattern":"<h1>\\s*[^\\s.<][\\s\\S]*?</h1>","label_ar":"عنوان <h1>","label_en":"An <h1> heading","hint_ar":"انتبه للوسم المطلوب: <h1> ... </h1>.","hint_en":"Check the required tag: <h1> ... </h1>."},{"id":"c-10-2","kind":"regex","pattern":"(<li>\\s*[^\\s.<][\\s\\S]*?</li>[\\s\\S]*?){4,}","label_ar":"أربعة عناصر <li> للأركان الأربعة","label_en":"Four <li> items for the four parts","hint_ar":"الأركان أربعة: السياق، المهمة، الشكل، القيود. كل واحد في <li>.","hint_en":"There are four parts: context, task, format, constraints. One per <li>."},{"id":"c-10-3","kind":"regex","pattern":"<p>[\\s\\S]{25,}?</p>","label_ar":"فقرة <p> فيها طلب مفصّل","label_en":"A <p> with a detailed prompt","hint_ar":"الطلب الكامل يجب أن يكون جملة حقيقية، لا كلمة واحدة.","hint_en":"The full prompt should be a real sentence, not a single word."},{"id":"c-10-4","kind":"regex","pattern":"(تلميح|اشرح|بسّط|hint|explain)","label_ar":"الطلب يسأل عن تلميح أو شرح، لا عن حل جاهز","label_en":"The prompt asks for a hint or explanation, not a ready answer","hint_ar":"اطلب الفهم لا الحل: استخدم كلمة «اشرح» أو «تلميح» في طلبك.","hint_en":"Ask to understand, not to be handed the answer: use \"explain\" or \"hint\"."}]'::jsonb, ARRAY['فكّر بموضوع تريد فهمه فعلاً — مثلاً: «لماذا لا تعمل حلقتي؟»', 'املأ الأركان الأربعة واحداً واحداً داخل عناصر <li>. ابدأ بالسياق: من أنت وفي أي صف.', 'في فقرة <p>، اجمع الأركان الأربعة في جملة واحدة متصلة — هذا هو طلبك النهائي.']::text[], ARRAY['Pick a topic you genuinely want to understand — e.g. "why doesn''t my loop work?"', 'Fill the four parts one by one inside the <li> items. Start with context: who you are and your grade.', 'In the <p>, join all four parts into one flowing sentence — that''s your final prompt.']::text[], 30),
  ('7c1249eb-6bcf-4b03-87dd-d2e8e7e1e4ee', 'fe9b1623-393a-4e05-8385-ea7da37d5642', 'python', 'بطاقتك بلغة بايثون', 'Your card in Python', 'اكتب برنامجاً يطبع بطاقة تعريف بك.

المطلوب:
1. أربعة أوامر print على الأقل.
2. كل نص بين علامتي تنصيص (لا تتركها فارغة!).
3. أمر print واحد على الأقل فيه قيمتان مفصولتان بفاصلة، مثل: print("صفّي:", 7)
4. تعليق واحد على الأقل يبدأ بعلامة #.

استخدم اسمك الأول فقط.', 'Write a program that prints a profile card for you.

Requirements:
1. At least four print statements.
2. Every piece of text inside quotation marks (and not empty!).
3. At least one print holding two values separated by a comma, e.g. print("Grade:", 7)
4. At least one comment starting with #.

First name only.', '# بطاقتي الشخصية
print("=============================")

# 1) اطبع اسمك الأول


# 2) اطبع صفّك أو مدرستك


# 3) اطبع هوايتك المفضّلة


# 4) اطبع سطراً فيه قيمتان مفصولتان بفاصلة

', '[{"id":"c-11-1","kind":"regex","pattern":"(print\\s*\\([\\s\\S]*?\\)[\\s\\S]*?){4,}","label_ar":"أربعة أوامر print على الأقل","label_en":"At least four print statements","hint_ar":"عدّ أوامرك: تحتاج أربعة أسطر print، كل واحد على سطر مستقل.","hint_en":"Count your statements: you need four print lines, each on its own line."},{"id":"c-11-2","kind":"regex","pattern":"print\\s*\\(\\s*[\"''][^\"'']+[\"'']","label_ar":"نص غير فارغ بين علامتي تنصيص","label_en":"A non-empty string in quotes","hint_ar":"النص يجب أن يكون بين علامتي تنصيص من نفس النوع: print(\"ليان\") — وليس print(ليان).","hint_en":"Text must sit inside matching quotes: print(\"Layan\") — not print(Layan)."},{"id":"c-11-3","kind":"regex","pattern":"print\\s*\\([^)\\n]+,[^)\\n]+\\)","label_ar":"أمر print فيه قيمتان مفصولتان بفاصلة","label_en":"A print holding two comma-separated values","hint_ar":"افصل القيمتين بفاصلة داخل نفس الأقواس: print(\"صفّي:\", 7)","hint_en":"Separate the two values with a comma inside the same parentheses: print(\"Grade:\", 7)"},{"id":"c-11-4","kind":"regex","pattern":"#[ \\t]*\\S+","label_ar":"تعليق يبدأ بعلامة #","label_en":"A comment starting with #","hint_ar":"التعليق سطر يبدأ بـ # ولا تنفّذه بايثون، مثل: # هذه بطاقتي","hint_en":"A comment is a line starting with # that Python never runs, e.g. # this is my card"}]'::jsonb, ARRAY['كل سطر طباعة له نفس الشكل: الكلمة print، ثم قوس، ثم نصّك بين تنصيص، ثم قوس إغلاق.', 'انتبه لعلامتي التنصيص: افتح وأغلق بنفس النوع. "ليان" صحيحة، أما "ليان'' فخطأ.', 'للسطر الأخير، ضع الفاصلة بين القيمتين داخل نفس الأقواس: print("النقاط:", 120)']::text[], ARRAY['Every print line has the same shape: the word print, an opening bracket, your quoted text, a closing bracket.', 'Watch the quotes: open and close with the same kind. "Layan" is fine, "Layan'' is not.', 'For the last line, put the comma between the two values inside the same brackets: print("Points:", 120)']::text[], 25),
  ('7d124b7e-f1bb-457a-8735-6d1fc6ecdb0f', 'ff9b17b6-bf26-487c-80bd-0fcabec13032', 'python', 'حاسبة مصروفك الأسبوعي', 'Your weekly pocket-money calculator', 'اكتب برنامجاً يحسب مصروفك الأسبوعي والشهري.

المطلوب:
1. متغيّر نصّي فيه اسمك الأول.
2. قراءة المصروف اليومي من المستخدم مع تحويله إلى رقم باستخدام int() أو float().
3. عملية حسابية واحدة على الأقل (ضرب أو جمع) لحساب المجموع.
4. طباعة النتيجة باستخدام f-string.

تذكّر: input() تعطيك نصاً — بدون int() لن تستطيع الضرب!', 'Write a program that works out your weekly and monthly pocket money.

Requirements:
1. A string variable holding your first name.
2. Read the daily amount from the user and convert it with int() or float().
3. At least one calculation (multiplication or addition) for the total.
4. Print the result using an f-string.

Remember: input() gives you text — without int() you can''t multiply it!', '# 1) اسمك
name = ""

# 2) اقرأ المصروف اليومي وحوّله إلى رقم
daily =

# 3) احسب المصروف الأسبوعي والشهري


# 4) اطبع النتيجة باستخدام f-string

', '[{"id":"c-12-1","kind":"regex","pattern":"name\\s*=\\s*[\"''][^\"'']+[\"'']","label_ar":"متغيّر name فيه نص غير فارغ","label_en":"A name variable holding a non-empty string","hint_ar":"املأ المتغيّر الجاهز: name = \"ليان\" — علامتا التنصيص الفارغتان لا تكفيان.","hint_en":"Fill in the ready-made variable: name = \"Layan\" — empty quotes aren''t enough."},{"id":"c-12-2","kind":"regex","pattern":"(int|float)\\s*\\(\\s*input\\s*\\(","label_ar":"تحويل مُدخل المستخدم برقم باستخدام int() أو float()","label_en":"User input converted with int() or float()","hint_ar":"‏input() تُرجع نصاً دائماً. لُفّها بالتحويل: daily = int(input(\"مصروفك اليومي: \"))","hint_en":"input() always returns text. Wrap it in a conversion: daily = int(input(\"Daily amount: \"))"},{"id":"c-12-3","kind":"regex","pattern":"=\\s*[^=\\n]*\\w\\s*[*+]\\s*\\w","label_ar":"عملية حسابية تُخزَّن في متغيّر","label_en":"A calculation stored in a variable","hint_ar":"احسب واحفظ النتيجة في متغيّر: weekly = daily * 7","hint_en":"Do the maths and keep the result in a variable: weekly = daily * 7"},{"id":"c-12-4","kind":"regex","pattern":"f[\"''][^\"'']*\\{[^}\\n]+\\}","label_ar":"طباعة باستخدام f-string","label_en":"Output using an f-string","hint_ar":"لا تنسَ حرف f قبل التنصيص: print(f\"المجموع {weekly}\") — بدونه ستُطبع الأقواس نفسها.","hint_en":"Don''t forget the f before the quote: print(f\"Total {weekly}\") — without it the braces print literally."}]'::jsonb, ARRAY['ابدأ بالاسم فقط، وشغّل البرنامج للتأكد أنه يعمل قبل أن تكمل.', 'اقرأ السطر من الداخل للخارج: input() تجمع النص، ثم int() تحوّله. لذلك يكون الشكل: int(input("..."))', 'المصروف الأسبوعي = اليومي × 7، والشهري = اليومي × 30. خزّن كلاً منهما في متغيّر باسم واضح.']::text[], ARRAY['Start with just the name and run it, to check things work before you continue.', 'Read the line inside out: input() collects the text, then int() converts it. Hence the shape int(input("...")).', 'Weekly = daily x 7, monthly = daily x 30. Store each in a clearly named variable.']::text[], 30),
  ('7e124d11-77a7-4ff1-89b5-62e0f5b97d02', '009b1949-4511-42f3-858a-fbba45acfc3c', 'python', 'مصنّف التقديرات', 'The grade-band classifier', 'اكتب برنامجاً يقرأ علامة الطالب ويطبع تقديره.

المطلوب:
1. قراءة العلامة من المستخدم وتحويلها برقم باستخدام int().
2. جملة if فيها مقارنة، تنتهي بنقطتين :
3. جملة elif واحدة على الأقل، وجملة else في النهاية.
4. كل سطر تحت الشرط مُزاح بمسافة بادئة (أربع مسافات).

التقديرات المقترحة: 90 فأكثر ممتاز، 80 جيد جداً، 65 جيد، وما دون ذلك يحتاج مراجعة.

رتّب شروطك من الأعلى إلى الأدنى — لو بدأت بـ 65 فسينطبق على الجميع تقريباً!', 'Write a program that reads a student''s score and prints their band.

Requirements:
1. Read the score from the user and convert it with int().
2. An if statement with a comparison, ending in a colon :
3. At least one elif, and a closing else.
4. Every line under a condition indented (four spaces).

Suggested bands: 90+ excellent, 80 very good, 65 good, below that needs review.

Order your conditions high to low — start at 65 and almost everything matches it!', '# مصنّف التقديرات
score = int(input("أدخل العلامة: "))

# اكتب شروطك هنا — لا تنسَ النقطتين والمسافة البادئة


print("انتهى التصنيف")
', '[{"id":"c-13-1","kind":"regex","pattern":"if\\s+[^\\n:]*[<>=!]=?[^\\n:]*:","label_ar":"جملة if فيها مقارنة وتنتهي بنقطتين :","label_en":"An if with a comparison, ending in a colon","hint_ar":"كل سطر if ينتهي بنقطتين رأسيتين: if score >= 90:  — نسيانها يعطي SyntaxError.","hint_en":"Every if line ends with a colon: if score >= 90:  — leaving it out gives a SyntaxError."},{"id":"c-13-2","kind":"regex","pattern":"elif\\s+[^\\n:]+:","label_ar":"جملة elif واحدة على الأقل","label_en":"At least one elif","hint_ar":"الحالة الوسطى تُكتب elif وليس else if: elif score >= 80:","hint_en":"The middle case is written elif, not else if: elif score >= 80:"},{"id":"c-13-3","kind":"regex","pattern":"else\\s*:","label_ar":"جملة else في النهاية","label_en":"A closing else","hint_ar":"‏else لا تأخذ شرطاً، لكنها تأخذ النقطتين: else:","hint_en":"else takes no condition, but it still takes the colon: else:"},{"id":"c-13-4","kind":"regex","pattern":":[ \\t]*\\r?\\n[ \\t]+\\S","label_ar":"مسافة بادئة تحت كل شرط","label_en":"An indented line under a condition","hint_ar":"انتبه للمسافة البادئة: السطر الذي بعد النقطتين يجب أن يُزاح أربع مسافات إلى الداخل.","hint_en":"Mind the indentation: the line after the colon must be pushed in by four spaces."},{"id":"c-13-5","kind":"contains","pattern":"print","label_ar":"طباعة التقدير","label_en":"Prints the band","hint_ar":"ضع أمر print داخل كل حالة ليظهر التقدير: print(\"ممتاز\")","hint_en":"Put a print inside each branch so the band shows: print(\"Excellent\")"}]'::jsonb, ARRAY['ابدأ بحالة واحدة فقط: اكتب if score >= 90: ثم في السطر التالي أزح المؤشّر أربع مسافات واكتب الطباعة.', 'أضف الحالات الوسطى بـ elif — انتبه، في بايثون تُكتب elif ككلمة واحدة، لا else if.', '‏else هي الحالة الأخيرة وتلتقط كل ما لم تلتقطه الشروط السابقة. لا تضع لها شرطاً، لكن لا تنسَ نقطتيها.']::text[], ARRAY['Start with a single case: write if score >= 90: then on the next line push in four spaces and write the print.', 'Add the middle cases with elif — note it''s one word in Python, not else if.', 'else is the final case and catches everything the earlier conditions missed. Give it no condition, but don''t drop its colon.']::text[], 35),
  ('7f124ea4-fd92-4a68-87d7-f4b347ca5490', '019b1adc-cafd-4d6a-8349-9484acc98c84', 'python', 'جدول الضرب والعدّ التنازلي', 'Times table and countdown', 'اكتب برنامجاً فيه حلقتان.

المطلوب:
1. حلقة for تستخدم range لطباعة جدول ضرب رقم من اختيارك من 1 إلى 10.
2. عملية ضرب * داخل الحلقة، وطباعة النتيجة.
3. المسافة البادئة صحيحة تحت كل حلقة.
4. حلقة while تعدّ تنازلياً من 5 إلى 1، مع سطر ينقص العدّاد حتى لا تصبح لانهائية.

انتبه: range(1, 10) تتوقف عند 9! فكّر جيداً في الرقم الثاني.', 'Write a program containing two loops.

Requirements:
1. A for loop using range to print the times table of a number of your choice, 1 to 10.
2. A multiplication * inside the loop, and a print of the result.
3. Correct indentation under each loop.
4. A while loop counting down from 5 to 1, with a line that decreases the counter so it isn''t infinite.

Careful: range(1, 10) stops at 9! Think hard about that second number.', 'number = 7

# 1) حلقة for مع range لطباعة جدول الضرب
for

# 2) حلقة while للعدّ التنازلي من 5
count = 5

', '[{"id":"c-14-1","kind":"regex","pattern":"for\\s+\\w+\\s+in\\s+range\\s*\\([^)\\n]*\\)\\s*:","label_ar":"حلقة for تستخدم range وتنتهي بنقطتين","label_en":"A for loop using range and ending in a colon","hint_ar":"الشكل الكامل: for i in range(1, 11):  — لا تنسَ كلمة in ولا النقطتين.","hint_en":"The full shape: for i in range(1, 11):  — don''t drop the word in or the colon."},{"id":"c-14-2","kind":"regex","pattern":"range\\s*\\(\\s*1\\s*,\\s*1[1-9]\\s*\\)","label_ar":"‏range تصل فعلاً إلى الرقم 10","label_en":"The range actually reaches 10","hint_ar":"‏range لا تشمل رقم النهاية. للوصول إلى 10 اكتب range(1, 11) وليس range(1, 10).","hint_en":"range excludes its end value. To reach 10 write range(1, 11), not range(1, 10)."},{"id":"c-14-3","kind":"regex","pattern":":[ \\t]*\\r?\\n[ \\t]+\\S","label_ar":"مسافة بادئة تحت الحلقة","label_en":"An indented line under the loop","hint_ar":"انتبه للمسافة البادئة: ما تريد تكراره يجب أن يُزاح أربع مسافات تحت سطر for.","hint_en":"Mind the indentation: whatever repeats must be pushed in four spaces under the for line."},{"id":"c-14-4","kind":"regex","pattern":"while\\s+[^\\n:]+:","label_ar":"حلقة while بشرط ونقطتين","label_en":"A while loop with a condition and a colon","hint_ar":"‏while تحتاج شرطاً يصبح خاطئاً يوماً ما: while count > 0:","hint_en":"while needs a condition that eventually turns false: while count > 0:"},{"id":"c-14-5","kind":"regex","pattern":"(-=\\s*\\d+|=\\s*\\w+\\s*-\\s*\\d+)","label_ar":"سطر ينقص العدّاد داخل while","label_en":"A line that decreases the counter inside while","hint_ar":"بدون إنقاص العدّاد ستدور الحلقة إلى الأبد. أضف: count -= 1","hint_en":"Without decreasing the counter the loop runs forever. Add: count -= 1"}]'::jsonb, ARRAY['ابدأ بحلقة for فارغة تطبع العدّاد فقط: for i in range(1, 11): ثم تحتها print(i). شغّلها وتأكد أنك ترى عشرة أرقام.', 'بعد أن تنجح، استبدل الطباعة بجملة الضرب: print(f"{number} × {i} = {number * i}")', 'في حلقة while، اسأل نفسك بعد كل سطر: هل اقترب count من الصفر؟ إن لم يقترب، فالحلقة لن تتوقف.']::text[], ARRAY['Start with an empty for loop that just prints the counter: for i in range(1, 11): then print(i) beneath it. Run it and check you see ten numbers.', 'Once that works, swap the print for the multiplication: print(f"{number} x {i} = {number * i}")', 'In the while loop, ask yourself after every line: did count get closer to zero? If not, the loop will never stop.']::text[], 40),
  ('80125037-837e-44df-836c-94e803911516', '029b1c6f-50e9-47e1-8272-6b8e53849450', 'python', 'قائمة علامات صفّك', 'Your class''s score list', 'اكتب برنامجاً يتعامل مع قائمة علامات.

المطلوب:
1. قائمة باسم scores فيها خمسة أرقام على الأقل بين قوسين مربّعين.
2. استخدام append لإضافة علامة جديدة.
3. حلقة for تمرّ على القائمة وتطبع كل علامة (بمسافة بادئة صحيحة).
4. حساب المعدّل باستخدام sum و len وطباعته.

جرّب أيضاً max و min إن أردت.', 'Write a program that works with a list of scores.

Requirements:
1. A list called scores holding at least five numbers in square brackets.
2. Use append to add one more score.
3. A for loop that walks the list and prints each score (correctly indented).
4. Compute the average with sum and len, and print it.

Try max and min too if you like.', '# 1) قائمة العلامات
scores = []

# 2) أضف علامة جديدة باستخدام append


# 3) مرّ على القائمة واطبع كل علامة


# 4) احسب المعدّل واطبعه

', '[{"id":"c-15-1","kind":"regex","pattern":"scores\\s*=\\s*\\[\\s*\\d+\\s*(,\\s*\\d+\\s*){4,}\\]","label_ar":"قائمة scores فيها خمسة أرقام على الأقل","label_en":"A scores list with at least five numbers","hint_ar":"القائمة تُكتب بين قوسين مربّعين والأرقام بينها فواصل: scores = [88, 92, 75, 60, 95]","hint_en":"A list goes in square brackets with commas between: scores = [88, 92, 75, 60, 95]"},{"id":"c-15-2","kind":"regex","pattern":"\\w+\\.append\\s*\\(\\s*\\d+\\s*\\)","label_ar":"إضافة عنصر باستخدام append","label_en":"An item added with append","hint_ar":"‏append تُكتب بعد اسم القائمة ونقطة: scores.append(83)","hint_en":"append comes after the list name and a dot: scores.append(83)"},{"id":"c-15-3","kind":"regex","pattern":"for\\s+\\w+\\s+in\\s+scores\\s*:[ \\t]*\\r?\\n[ \\t]+\\S","label_ar":"حلقة for تمرّ على القائمة، وتحتها مسافة بادئة","label_en":"A for loop over the list with an indented body","hint_ar":"في بايثون نمرّ على القائمة مباشرة: for score in scores:  ثم أزح السطر التالي أربع مسافات.","hint_en":"In Python we walk the list directly: for score in scores:  then indent the next line four spaces."},{"id":"c-15-4","kind":"regex","pattern":"sum\\s*\\(\\s*\\w+\\s*\\)\\s*/\\s*len\\s*\\(","label_ar":"حساب المعدّل باستخدام sum و len","label_en":"The average computed with sum and len","hint_ar":"المعدّل = المجموع ÷ العدد: sum(scores) / len(scores)","hint_en":"Average = total divided by count: sum(scores) / len(scores)"}]'::jsonb, ARRAY['املأ القائمة أولاً واطبعها كاملة بأمر print(scores) للتأكد أنها صحيحة قبل أن تكمل.', '‏append تُغيّر القائمة نفسها ولا تُرجع قائمة جديدة. اكتب scores.append(83) على سطر مستقل — لا تكتب scores = scores.append(83).', 'لتقريب المعدّل إلى منزلتين استخدم round: print(round(sum(scores) / len(scores), 2))']::text[], ARRAY['Fill the list first and print it whole with print(scores) to check it before moving on.', 'append changes the list in place and returns nothing. Write scores.append(83) on its own line — never scores = scores.append(83).', 'To round the average to two places use round: print(round(sum(scores) / len(scores), 2))']::text[], 40),
  ('811251ca-096a-4f56-8778-721648a7ce12', '039b1e02-d6d5-4258-82ab-1a3a6da70605', 'python', 'محلّل درجات الصف', 'The class grade analyzer', 'ابنِ محلّل الدرجات كاملاً.

المطلوب:
1. دالة معرّفة بـ def تستقبل علامة وتُرجع تقديرها (بنقطتين ومسافة بادئة صحيحة).
2. كلمة return داخل الدالة.
3. قائمة scores فيها أربعة أرقام على الأقل.
4. حلقة for تمرّ على الطلاب وتطبع سطراً لكل واحد.
5. حساب المعدّل باستخدام sum و len.

أضف لمستك الخاصة: عدّاد للناجحين، أو رسالة لصاحب أعلى علامة.', 'Build the full grade analyzer.

Requirements:
1. A function defined with def that takes a score and returns its band (with the colon and correct indentation).
2. A return inside the function.
3. A scores list with at least four numbers.
4. A for loop that walks the students and prints a line for each.
5. The average computed with sum and len.

Add your own touch: a pass counter, or a message for the top scorer.', '# 1) دالة التقدير
def band(score):
    # اكتب شروطك هنا وأرجِع التقدير المناسب


# 2) بيانات الصف
names = []
scores = []

# 3) اطبع تقريراً لكل طالب


# 4) اطبع إحصاءات الصف: العدد، المعدّل، أعلى علامة

', '[{"id":"c-16-1","kind":"regex","pattern":"def\\s+\\w+\\s*\\([^)\\n]*\\)\\s*:[ \\t]*\\r?\\n[ \\t]+\\S","label_ar":"دالة معرّفة بـ def، بنقطتين وجسم مُزاح","label_en":"A def function with a colon and an indented body","hint_ar":"سطر def ينتهي بنقطتين، وكل ما بداخل الدالة يُزاح أربع مسافات: def band(score):","hint_en":"The def line ends with a colon and everything inside is indented four spaces: def band(score):"},{"id":"c-16-2","kind":"regex","pattern":"return\\s+[\"''\\w]","label_ar":"كلمة return تُرجع قيمة","label_en":"A return that hands back a value","hint_ar":"الدالة يجب أن تُرجع التقدير: return \"ممتاز\" — بدون return ستُرجع None.","hint_en":"The function must return the band: return \"Excellent\" — without a return it hands back None."},{"id":"c-16-3","kind":"regex","pattern":"scores\\s*=\\s*\\[\\s*\\d+\\s*(,\\s*\\d+\\s*){3,}\\]","label_ar":"قائمة scores فيها أربعة أرقام على الأقل","label_en":"A scores list with at least four numbers","hint_ar":"املأ القائمة الجاهزة بأرقام حقيقية: scores = [95, 78, 88, 54]","hint_en":"Fill the ready-made list with real numbers: scores = [95, 78, 88, 54]"},{"id":"c-16-4","kind":"regex","pattern":"for\\s+[\\w,\\s]+\\s+in\\s+[^\\n:]+:[ \\t]*\\r?\\n[ \\t]+\\S","label_ar":"حلقة for على بيانات الطلاب، بجسم مُزاح","label_en":"A for loop over the student data with an indented body","hint_ar":"مرّ على العلامات: for score in scores:  أو على الاثنتين معاً: for name, score in zip(names, scores):","hint_en":"Walk the scores: for score in scores:  or both at once: for name, score in zip(names, scores):"},{"id":"c-16-5","kind":"regex","pattern":"sum\\s*\\(\\s*\\w+\\s*\\)\\s*/\\s*len\\s*\\(","label_ar":"حساب معدّل الصف","label_en":"The class average is computed","hint_ar":"معدّل الصف: sum(scores) / len(scores) — ويمكن تقريبه بـ round.","hint_en":"The class average: sum(scores) / len(scores) — wrap it in round if you like."}]'::jsonb, ARRAY['ابدأ بالدالة وحدها. اكتبها، ثم جرّبها بسطر واحد: print(band(95)). لا تكمل قبل أن تعطيك التقدير الصحيح.', 'بعد أن تنجح الدالة، املأ القائمتين names و scores بنفس العدد من العناصر — وإلا فستمشي zip حتى أقصرهما فقط.', 'لعدّ الناجحين، أنشئ متغيّراً passed = 0 قبل الحلقة، وزده بـ passed += 1 داخل الحلقة عند تحقق الشرط. المتغيّر يجب أن يُنشأ خارج الحلقة، وإلا صُفّر في كل دورة.']::text[], ARRAY['Start with the function alone. Write it, then test it with one line: print(band(95)). Don''t continue until it gives the right band.', 'Once the function works, fill names and scores with the same number of items — otherwise zip stops at the shorter one.', 'To count passes, create passed = 0 before the loop and add passed += 1 inside it when the condition holds. The variable must live outside the loop, or it resets every pass.']::text[], 60)
on conflict (id) do update set
  instructions_ar = excluded.instructions_ar, instructions_en = excluded.instructions_en,
  starter_code = excluded.starter_code, checks = excluded.checks,
  hints_ar = excluded.hints_ar, hints_en = excluded.hints_en, points = excluded.points;

-- ── Quizzes ────────────────────────────────────────────────────────────────
-- created_by is left null: these are curriculum quizzes, not a teacher's own.
insert into quizzes (id, lesson_id, class_id, title_ar, title_en, due_at, created_by) values
  ('173b252f-f2db-49ab-81a1-f137c0a16eed', '161bb300-636b-4e32-8570-3d3279874132', null, 'اختبار: مقدمة في التفكير البرمجي', 'Quiz: Introduction to Computational Thinking', null, null),
  ('183b26c2-78c7-4422-80fc-b2e09102bae4', '191bb7b9-e957-48a9-8fb3-10f002731062', null, 'اختبار: ما هي الخوارزمية؟', 'Quiz: What is an Algorithm?', null, null),
  ('193b2855-feb3-4e99-8187-7893417ee86e', '181bb626-6f43-4320-8758-9506875ed946', null, 'اختبار: HTML — بناء أول صفحة', 'Quiz: HTML — Build Your First Page', null, null),
  ('123b1d50-849f-4910-8695-bcbc096da466', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', null, 'اختبار: CSS — تنسيق الصفحة', 'Quiz: CSS — Styling the Page', null, null),
  ('133b1ee3-0a8a-4387-89b1-ed641dc6126a', '1a1bb94c-7b1a-480e-8101-01429536715a', null, 'اختبار: JavaScript — المتغيرات', 'Quiz: JavaScript — Variables', null, null),
  ('143b2076-9076-4dfe-87bb-26278a4b1de7', '1d1bbe05-0106-4285-8c1d-3c801e22408a', null, 'اختبار: JavaScript — الشروط', 'Quiz: JavaScript — Conditions', null, null),
  ('153b2209-1662-4875-8359-aa7c2b9daa7e', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', null, 'اختبار: JavaScript — الحلقات', 'Quiz: JavaScript — Loops', null, null),
  ('1e3b3034-9c4e-42ec-87d8-a9d28ba89832', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', null, 'اختبار: مشروع لعبة تخمين الرقم', 'Quiz: The Number Guessing Game', null, null),
  ('1f3b31c7-223a-4d63-8d01-2ca441754f2a', '1e1bbf98-92c9-41ea-8732-da18eb0e5a18', null, 'اختبار: مقدمة آمنة للذكاء الاصطناعي', 'Quiz: A Safe Introduction to AI', null, null),
  ('b11b6fcd-647a-42cd-82a9-e33001596129', 'fd9b1490-b34e-438e-8ed5-971eb0e9981e', null, 'اختبار: كيف تكتب Prompt جيد؟', 'Quiz: How to Write a Good Prompt', null, null),
  ('b01b6e3a-ea66-4d44-8a7d-037e9a81db7e', 'fe9b1623-393a-4e05-8385-ea7da37d5642', null, 'اختبار: بايثون — أول برنامج', 'Quiz: Python — Your First Program', null, null),
  ('af1b6ca7-7052-47bb-820b-6a4e41f6da46', 'ff9b17b6-bf26-487c-80bd-0fcabec13032', null, 'اختبار: بايثون — المتغيّرات والأرقام', 'Quiz: Python — Variables and Numbers', null, null),
  ('ae1b6b14-f63e-4232-8825-6926a4596d46', '009b1949-4511-42f3-858a-fbba45acfc3c', null, 'اختبار: بايثون — الشروط', 'Quiz: Python — Conditions', null, null),
  ('ad1b6981-7c29-4ca9-82ec-d5ad82945362', '019b1adc-cafd-4d6a-8349-9484acc98c84', null, 'اختبار: بايثون — الحلقات', 'Quiz: Python — Loops', null, null),
  ('ac1b67ee-0215-4720-851f-10f32ae30ff0', '029b1c6f-50e9-47e1-8272-6b8e53849450', null, 'اختبار: بايثون — القوائم والبيانات', 'Quiz: Python — Lists and Data', null, null),
  ('ab1b665b-8801-4197-831a-07cc331cc7f2', '039b1e02-d6d5-4258-82ab-1a3a6da70605', null, 'اختبار: مشروع محلّل الدرجات', 'Quiz: The Grade Analyzer Project', null, null)
on conflict (id) do update set title_ar = excluded.title_ar, title_en = excluded.title_en;

-- ── Teacher-created class quizzes ──────────────────────────────────────────
insert into quizzes (id, lesson_id, class_id, title_ar, title_en, due_at, created_by) values
  ('021e968a-91ad-427e-86c4-c7b0c93cba90', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', '4689de4f-3d00-4c09-8b89-a246838a5a58', 'اختبار الشعبة: مراجعة CSS', 'Class quiz: CSS review', '2026-07-23T09:07:18.496Z', '8e26b989-bb51-49c5-8577-704c4978834e')
on conflict (id) do update set title_ar = excluded.title_ar, due_at = excluded.due_at;

-- ── Quiz questions ─────────────────────────────────────────────────────────
insert into quiz_questions (id, quiz_id, position, type, prompt_ar, prompt_en, code_snippet, options_ar, options_en, correct_index, explanation_ar, explanation_en, points) values
  ('7f72d988-235b-4b0e-8c29-d286a2cde496', '173b252f-f2db-49ab-81a1-f137c0a16eed', 1, 'multiple_choice', 'أي مما يلي يمثّل «التفكيك» في التفكير البرمجي؟', 'Which of these is an example of "decomposition"?', null, ARRAY['تقسيم مشكلة كبيرة إلى مشاكل صغيرة', 'تجاهل التفاصيل غير المهمة', 'ملاحظة الأنماط المتكرّرة', 'كتابة الكود بسرعة']::text[], ARRAY['Splitting a big problem into smaller ones', 'Ignoring unimportant details', 'Noticing repeating patterns', 'Writing code quickly']::text[], 0, 'التفكيك هو تقسيم المشكلة الكبيرة إلى أجزاء صغيرة يسهل حلّها. تجاهل التفاصيل هو «التجريد».', 'Decomposition means breaking a big problem into small, solvable parts. Ignoring details is "abstraction".', 10),
  ('8272de41-a946-4585-8b34-0bc42bb9b3c6', '173b252f-f2db-49ab-81a1-f137c0a16eed', 2, 'true_false', 'الحاسوب يفهم التعليمات الغامضة مثل «رتّب الغرفة» ويستطيع تنفيذها.', 'A computer understands vague instructions like "tidy the room" and can carry them out.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 1, 'خطأ. الحاسوب ينفّذ الخطوات الواضحة والمحدّدة فقط. التعليمات الغامضة لا يفهمها.', 'False. A computer only follows clear, precise steps. Vague instructions mean nothing to it.', 10),
  ('8172dcae-2f32-4ffc-851b-fbcaeb0a57ca', '173b252f-f2db-49ab-81a1-f137c0a16eed', 3, 'code_understanding', 'ماذا سيظهر على الصفحة عند تشغيل هذا الكود؟', 'What appears on the page when this code runs?', '<h1>خطواتي</h1>
<ol>
  <li>استيقظ</li>
  <li>افطر</li>
</ol>', ARRAY['عنوان «خطواتي» ثم قائمة مرقّمة فيها خطوتان', 'عنوان «خطواتي» ثم قائمة بنقاط فيها خطوتان', 'خطوتان فقط بلا عنوان', 'لن يظهر شيء لأن الكود خاطئ']::text[], ARRAY['The heading "My steps" then a numbered list with two items', 'The heading "My steps" then a bulleted list with two items', 'Only two items, with no heading', 'Nothing, because the code is invalid']::text[], 0, 'الوسم <ol> ينتج قائمة مرقّمة (1, 2). أما <ul> فينتج قائمة بنقاط.', 'The <ol> tag produces a numbered list (1, 2). A <ul> would produce a bulleted one.', 10),
  ('069ad579-35eb-4fb5-8371-aacc3c86552e', '183b26c2-78c7-4422-80fc-b2e09102bae4', 1, 'multiple_choice', 'أي صفة ليست من صفات الخوارزمية؟', 'Which is NOT a property of an algorithm?', null, ARRAY['أن تكون لا نهائية', 'أن تكون مرتّبة', 'أن تكون محدّدة', 'أن تحلّ مشكلة']::text[], ARRAY['It runs forever', 'It is ordered', 'It is precise', 'It solves a problem']::text[], 0, 'الخوارزمية يجب أن تكون «منتهية» — تصل إلى نهاية. الخوارزمية التي لا تتوقف خطأ برمجي.', 'An algorithm must be finite — it has to end. One that never stops is a bug.', 10),
  ('039ad0c0-bbd7-4a2c-847b-26514bf721ae', '183b26c2-78c7-4422-80fc-b2e09102bae4', 2, 'true_false', 'ترتيب خطوات الخوارزمية لا يهم، المهم أن تكون كل الخطوات موجودة.', 'The order of an algorithm''s steps doesn''t matter, as long as every step is there.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 1, 'خطأ. الترتيب جوهري: «ادخل الغرفة ثم افتح الباب» مستحيل، رغم أن الخطوتين موجودتان.', 'False. Order is essential: "walk in, then open the door" is impossible, even though both steps are present.', 10),
  ('049ad253-41c3-44a3-8559-c6f0465de6f6', '183b26c2-78c7-4422-80fc-b2e09102bae4', 3, 'multiple_choice', 'من أين جاءت كلمة «خوارزمية»؟', 'Where does the word "algorithm" come from?', null, ARRAY['من اسم العالِم محمد بن موسى الخوارزمي', 'من كلمة يونانية تعني «الترتيب»', 'من اسم أول حاسوب في التاريخ', 'من كلمة لاتينية تعني «الخطوة»']::text[], ARRAY['From the scholar Muhammad ibn Musa al-Khwarizmi', 'From a Greek word meaning "order"', 'From the name of the first computer', 'From a Latin word meaning "step"']::text[], 0, 'نعم — نسبة إلى الخوارزمي، عالم الرياضيات المسلم في القرن التاسع.', 'Correct — after al-Khwarizmi, the 9th-century Muslim mathematician.', 10),
  ('b257e07a-487b-445c-85d3-ebdafad3d4d6', '193b2855-feb3-4e99-8187-7893417ee86e', 1, 'multiple_choice', 'أي وسم نستخدمه للعنوان الرئيسي في الصفحة؟', 'Which tag do we use for the main heading of a page?', null, ARRAY['<h1>', '<p>', '<head>', '<title>']::text[], ARRAY['<h1>', '<p>', '<head>', '<title>']::text[], 0, '<h1> هو أكبر عنوان في الصفحة. أما <p> فهي فقرة نصية.', '<h1> is the largest heading on the page. <p> is a text paragraph.', 10),
  ('b157dee7-ce67-4ed3-8f30-60347fbf9dba', '193b2855-feb3-4e99-8187-7893417ee86e', 2, 'true_false', 'HTML هي لغة برمجة فيها شروط وحلقات.', 'HTML is a programming language with conditions and loops.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 1, 'خطأ. HTML لغة ترميز (وصف) وليست لغة برمجة. لا تحتوي شروطاً ولا حلقات.', 'False. HTML is a markup (description) language, not a programming language. It has no conditions or loops.', 10),
  ('b057dd54-5453-494a-81bf-babe204ab669', '193b2855-feb3-4e99-8187-7893417ee86e', 3, 'code_understanding', 'ما الخطأ في هذا الكود؟', 'What''s wrong with this code?', '<h1>مرحباً
<p>هذه فقرتي.</p>', ARRAY['وسم <h1> لم يُغلق بـ </h1>', 'وسم <p> لم يُغلق', 'لا يمكن وضع <p> بعد <h1>', 'لا يوجد خطأ']::text[], ARRAY['The <h1> tag is never closed with </h1>', 'The <p> tag is never closed', 'You can''t put <p> after <h1>', 'There''s no error']::text[], 0, 'كل وسم فتح يحتاج وسم إغلاق. نسيان </h1> من أكثر الأخطاء شيوعاً.', 'Every opening tag needs a closing tag. Forgetting </h1> is one of the most common mistakes.', 10),
  ('108e34f3-5b0c-4903-8b82-5df06b9a9df6', '123b1d50-849f-4910-8695-bcbc096da466', 1, 'multiple_choice', 'أي خاصية تغيّر لون النص؟', 'Which property changes the text colour?', null, ARRAY['color', 'background-color', 'font-size', 'text-align']::text[], ARRAY['color', 'background-color', 'font-size', 'text-align']::text[], 0, 'color للون النص، و background-color للون الخلفية. خلط الاثنين خطأ شائع.', 'color sets the text colour; background-color sets the background. Mixing them up is a common slip.', 10),
  ('118e3686-e0f8-437a-8e89-fa04f2866a00', '123b1d50-849f-4910-8695-bcbc096da466', 2, 'code_understanding', 'ماذا سيحدث للعنوان عند تطبيق هذا التنسيق؟', 'What happens to the heading with this style applied?', 'h1 {
  color: red;
  text-align: center;
}', ARRAY['سيصبح لون النص أحمر ويتوسّط الصفحة', 'ستصبح خلفيته حمراء ويتوسّط الصفحة', 'سيصبح لون النص أحمر ويبقى في اليمين', 'لن يحدث شيء']::text[], ARRAY['The text turns red and is centred', 'The background turns red and it is centred', 'The text turns red and stays on the right', 'Nothing happens']::text[], 0, 'color: red يلوّن النص نفسه، و text-align: center يتوسّطه أفقياً.', 'color: red colours the text itself, and text-align: center centres it horizontally.', 10),
  ('128e3819-66e3-4df1-846d-c5e87972360a', '123b1d50-849f-4910-8695-bcbc096da466', 3, 'true_false', 'يجب أن ننهي كل خاصية CSS بفاصلة منقوطة ( ; ).', 'Every CSS declaration should end with a semicolon ( ; ).', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح. نسيان الفاصلة المنقوطة يجعل المتصفح يتجاهل الخاصية التالية.', 'True. A missing semicolon makes the browser ignore the declaration that follows.', 10),
  ('2bc0143c-6d9c-4daa-865c-c996995cf1e6', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', 1, 'multiple_choice', 'أي سطر يُنشئ متغيّراً نصّياً بشكل صحيح؟', 'Which line correctly creates a string variable?', null, ARRAY['let name = "ليان";', 'let name = ليان;', 'name let = "ليان";', 'let "name" = ليان;']::text[], ARRAY['let name = "Layan";', 'let name = Layan;', 'name let = "Layan";', 'let "name" = Layan;']::text[], 0, 'النص يجب أن يكون بين علامتي تنصيص. بدونها سيظن JavaScript أنه اسم متغيّر آخر.', 'A string must sit inside quotes. Without them, JavaScript thinks it''s another variable''s name.', 10),
  ('2ec018f5-f388-4821-822b-74f2c2248c11', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', 2, 'code_understanding', 'ماذا سيُطبع في الطرفية؟', 'What gets printed to the console?', 'let points = 50;
points = points + 30;
console.log(points);', ARRAY['80', '50', '30', '5030']::text[], ARRAY['80', '50', '30', '5030']::text[], 0, 'قيمة points تتغيّر إلى 50 + 30 = 80. المتغيّر يحمل آخر قيمة أُسندت إليه.', 'points becomes 50 + 30 = 80. A variable holds the last value assigned to it.', 10),
  ('2dc01762-7974-4298-84b4-65faa73489fa', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', 3, 'true_false', 'المتغيّر المُعرَّف بـ const يمكن تغيير قيمته لاحقاً.', 'A variable declared with const can have its value changed later.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 1, 'خطأ. const للقيم الثابتة التي لا تتغيّر. إذا احتجت التغيير فاستخدم let.', 'False. const is for values that never change. If you need to change it, use let.', 10),
  ('5249a84d-802d-4251-82d9-b05e4d276fa9', '143b2076-9076-4dfe-87bb-26278a4b1de7', 1, 'multiple_choice', 'ما الفرق بين = و === ؟', 'What''s the difference between = and === ?', null, ARRAY['= تُسند قيمة، و === تقارن', '= تقارن، و === تُسند قيمة', 'لا فرق بينهما', '=== تُستخدم مع النصوص فقط']::text[], ARRAY['= assigns a value, === compares', '= compares, === assigns a value', 'There is no difference', '=== is only for strings']::text[], 0, '= تعني «ضع هذه القيمة»، و === تعني «هل هما متساويان؟». استخدام = داخل if خطأ شائع جداً.', '= means "store this value", === means "are these equal?". Using = inside an if is a classic bug.', 10),
  ('4f49a394-0619-4cc8-8950-bf5c5562c05c', '143b2076-9076-4dfe-87bb-26278a4b1de7', 2, 'code_understanding', 'ماذا سيُطبع؟', 'What gets printed?', 'let age = 12;

if (age >= 18) {
  console.log("بالغ");
} else if (age >= 10) {
  console.log("يافع");
} else {
  console.log("طفل");
}', ARRAY['يافع', 'بالغ', 'طفل', 'لن يُطبع شيء']::text[], ARRAY['Teen', 'Adult', 'Child', 'Nothing']::text[], 0, '12 ليست >= 18، لكنها >= 10، فتتحقّق الحالة الثانية ويتوقف الفحص عندها.', '12 is not >= 18, but it is >= 10, so the second branch runs and checking stops there.', 10),
  ('5049a527-8c04-473f-823b-2bde8dc4e8c6', '143b2076-9076-4dfe-87bb-26278a4b1de7', 3, 'true_false', 'يمكن أن نكتب else بدون شرط بين قوسين.', 'else is written without a condition in parentheses.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح. else هي «كل ما تبقّى»، فلا تحتاج شرطاً. أما else if فتحتاج شرطاً.', 'True. else is the "everything else" case, so it needs no condition. else if does need one.', 10),
  ('5d67e6ae-92bd-46f8-8302-5dfaaf025ada', '153b2209-1662-4875-8359-aa7c2b9daa7e', 1, 'code_understanding', 'كم مرة ستُطبع كلمة «مرحباً»؟', 'How many times is "Hello" printed?', 'for (let i = 1; i <= 5; i++) {
  console.log("مرحباً");
}', ARRAY['5 مرات', '4 مرات', '6 مرات', 'مرة واحدة']::text[], ARRAY['5 times', '4 times', '6 times', 'Once']::text[], 0, 'العدّاد يبدأ من 1 وينتهي عند 5 (لأن الشرط <=)، أي 1، 2، 3، 4، 5 = خمس مرات.', 'The counter starts at 1 and ends at 5 (because the test is <=): 1, 2, 3, 4, 5 = five times.', 10),
  ('5c67e51b-18a9-416f-84ce-74747511768a', '153b2209-1662-4875-8359-aa7c2b9daa7e', 2, 'multiple_choice', 'ماذا يحدث لو نسيت i++ في الحلقة؟', 'What happens if you forget the i++ in a loop?', null, ARRAY['ستدور الحلقة إلى ما لا نهاية', 'لن تدور الحلقة أبداً', 'ستدور مرة واحدة فقط', 'سيظهر خطأ فوراً']::text[], ARRAY['The loop runs forever', 'The loop never runs', 'The loop runs exactly once', 'An error appears immediately']::text[], 0, 'بدون i++ يبقى الشرط صحيحاً دائماً، فتتحوّل إلى «حلقة لانهائية» تجمّد الصفحة.', 'Without i++ the condition stays true forever, producing an "infinite loop" that freezes the page.', 10),
  ('5b67e388-9e95-4be6-83a0-d4792f9fd3f6', '153b2209-1662-4875-8359-aa7c2b9daa7e', 3, 'true_false', 'الحلقات تساعدنا على تجنّب تكرار نفس الكود مرات كثيرة.', 'Loops help us avoid writing the same code over and over.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح. هذا مبدأ DRY: اكتب الخطوة مرة، ودع الحلقة تكرّرها.', 'True. That''s the DRY principle: write the step once, let the loop repeat it.', 10),
  ('8d32a1b7-a54e-4b9f-887c-9a283280dd56', '1e3b3034-9c4e-42ec-87d8-a9d28ba89832', 1, 'multiple_choice', 'ما فائدة كلمة return داخل الدالة؟', 'What does return do inside a function?', null, ARRAY['تُرجع قيمة من الدالة إلى المكان الذي استدعاها', 'تطبع القيمة على الشاشة', 'تعيد تشغيل الدالة من البداية', 'تحذف المتغيّرات']::text[], ARRAY['Hands a value back to whoever called the function', 'Prints the value to the screen', 'Restarts the function from the top', 'Deletes the variables']::text[], 0, 'return تُرجع القيمة وتُنهي الدالة. الطباعة على الشاشة وظيفة console.log.', 'return hands back a value and ends the function. Printing is console.log''s job.', 10),
  ('8e32a34a-2b3a-4616-85af-75aa4b96ca96', '1e3b3034-9c4e-42ec-87d8-a9d28ba89832', 2, 'code_understanding', 'ما القيم الممكنة لهذا السطر؟', 'What values can this line produce?', 'let secret = Math.floor(Math.random() * 10) + 1;', ARRAY['رقم صحيح بين 1 و 10', 'رقم صحيح بين 0 و 9', 'رقم عشري بين 0 و 1', 'رقم صحيح بين 1 و 100']::text[], ARRAY['A whole number between 1 and 10', 'A whole number between 0 and 9', 'A decimal between 0 and 1', 'A whole number between 1 and 100']::text[], 0, 'Math.random تعطي عشرياً بين 0 و 1، وبالضرب في 10 والتقريب لأسفل نحصل على 0–9، ثم +1 تجعلها 1–10.', 'Math.random gives a decimal between 0 and 1; times 10 and floored gives 0–9; the +1 shifts it to 1–10.', 10),
  ('8f32a4dd-b125-408d-8e17-74504058756a', '1e3b3034-9c4e-42ec-87d8-a9d28ba89832', 3, 'true_false', 'الدالة التي لا تحتوي على return تُرجع قيمة undefined.', 'A function with no return hands back undefined.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح. نسيان return من أكثر أسباب ظهور undefined في نتائج المبتدئين.', 'True. A forgotten return is the most common reason beginners see undefined.', 10),
  ('08651820-b7de-4046-8404-4579ac043c86', '1f3b31c7-223a-4d63-8d01-2ca441754f2a', 1, 'multiple_choice', 'أي مما يلي لا يجوز أن تشاركه مع الذكاء الاصطناعي؟', 'Which of these must you never share with an AI?', null, ARRAY['رقم هاتفك وعنوان بيتك', 'سؤال عن درس الرياضيات', 'طلب شرح لكلمة صعبة', 'سؤال عن خطأ في كودك']::text[], ARRAY['Your phone number and home address', 'A question about your maths lesson', 'A request to explain a hard word', 'A question about an error in your code']::text[], 0, 'لا تشارك أبداً معلوماتك الشخصية. الأسئلة التعليمية آمنة تماماً.', 'Never share personal information. Study questions are completely safe.', 10),
  ('0b651cd9-3dca-4abd-86af-6664492f9796', '1f3b31c7-223a-4d63-8d01-2ca441754f2a', 2, 'true_false', 'إجابة الذكاء الاصطناعي صحيحة دائماً ولا تحتاج تحقّقاً.', 'An AI''s answer is always right and needs no checking.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 1, 'خطأ. النموذج يتوقّع الإجابة الأرجح، وقد «يهلوس» معلومة خاطئة بثقة تامة. تحقّق دائماً.', 'False. The model predicts the likeliest answer and can "hallucinate" something false with total confidence. Always verify.', 10),
  ('0a651b46-c3b6-4534-8362-ca18ece1b607', '1f3b31c7-223a-4d63-8d01-2ca441754f2a', 3, 'multiple_choice', 'ما الاستخدام الأفضل للذكاء الاصطناعي في واجبك؟', 'What''s the best way to use AI on your homework?', null, ARRAY['أن تطلب تلميحاً يساعدك على الفهم', 'أن تطلب الحل الكامل وتنسخه', 'أن تطلب منه كتابة الواجب باسمك', 'ألا تستخدمه أبداً في أي شيء']::text[], ARRAY['Ask for a hint that helps you understand', 'Ask for the full solution and copy it', 'Ask it to write the homework as you', 'Never use it for anything at all']::text[], 0, 'التلميح يقوّي فهمك. نسخ الحل غشّ ويحرمك من التعلّم — عقلك يقوى بالتمرين.', 'A hint strengthens your understanding. Copying the answer is cheating and robs you of the learning.', 10),
  ('b2bcd4bc-9950-40fa-8bec-94464c0d15b6', 'b11b6fcd-647a-42cd-82a9-e33001596129', 1, 'multiple_choice', 'أي الطلبات التالية هو الأفضل؟', 'Which of these prompts is best?', null, ARRAY['«أنا طالب في الصف الثامن، اشرح لي حلقة for في ثلاث نقاط قصيرة مع مثال بسيط.»', '«اشرح الحلقات»', '«حل واجبي»', '«ساعدني»']::text[], ARRAY['"I''m a grade 8 student — explain the for loop in three short bullets with one simple example."', '"Explain loops"', '"Do my homework"', '"Help me"']::text[], 0, 'الطلب الأول يحدّد السياق والمهمة والشكل. الطلبات الغامضة تعطي إجابات غامضة.', 'The first one gives context, task, and format. Vague prompts get vague answers.', 10),
  ('b5bcd975-1f3c-4b71-8557-f2dfcd4f8e4e', 'b11b6fcd-647a-42cd-82a9-e33001596129', 2, 'true_false', 'إضافة «لا تعطني الحل الكامل، أعطني تلميحاً» تُعتبر «قيداً» في الطلب.', 'Adding "don''t give me the full solution, just a hint" counts as a constraint in the prompt.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح. القيد يخبر النموذج بما لا تريده، وهو أحد الأركان الأربعة للطلب الجيد.', 'True. A constraint tells the model what you don''t want, and it''s one of the four parts of a good prompt.', 10),
  ('b4bcd7e2-a527-45e8-819b-020a59e4adca', 'b11b6fcd-647a-42cd-82a9-e33001596129', 3, 'multiple_choice', 'ما أركان الطلب الجيد الأربعة؟', 'What are the four parts of a good prompt?', null, ARRAY['السياق، المهمة، الشكل، القيود', 'السؤال، الجواب، المثال، الخلاصة', 'الاسم، العمر، الصف، المدرسة', 'المقدمة، العرض، الخاتمة، المصادر']::text[], ARRAY['Context, task, format, constraints', 'Question, answer, example, summary', 'Name, age, grade, school', 'Intro, body, conclusion, sources']::text[], 0, 'السياق (من أنت)، المهمة (ماذا تريد)، الشكل (كيف تريد الإجابة)، القيود (ما لا تريده).', 'Context (who you are), task (what you want), format (how the answer should look), constraints (what you don''t want).', 10),
  ('978af573-abe0-45a1-8c6a-40d2436bab14', 'b01b6e3a-ea66-4d44-8a7d-037e9a81db7e', 1, 'multiple_choice', 'أي سطر يطبع كلمة «مرحباً» بشكل صحيح في بايثون؟', 'Which line correctly prints the word "Hello" in Python?', null, ARRAY['print("مرحباً")', 'print(مرحباً)', 'console.log("مرحباً")', 'Print("مرحباً");']::text[], ARRAY['print("Hello")', 'print(Hello)', 'console.log("Hello")', 'Print("Hello");']::text[], 0, 'النص يحتاج علامتي تنصيص، وإلا ظنّت بايثون أنه اسم متغيّر (NameError). و console.log لـ JavaScript، و Print بحرف كبير اسم مختلف تماماً عن print.', 'Text needs quotes, otherwise Python thinks it''s a variable name (NameError). console.log is JavaScript, and Print with a capital P is a completely different name from print.', 10),
  ('988af706-31cc-4018-856b-988e2ca57771', 'b01b6e3a-ea66-4d44-8a7d-037e9a81db7e', 2, 'true_false', 'يجب أن ننهي كل سطر في بايثون بفاصلة منقوطة ( ; ).', 'Every line in Python must end with a semicolon ( ; ).', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 1, 'خطأ. بايثون تنهي الجملة بنهاية السطر. الفاصلة المنقوطة عادة قادمة من JavaScript — لن تسبّب خطأً، لكنها زائدة وغير مستحبّة.', 'False. Python ends a statement at the end of the line. The semicolon habit comes from JavaScript — it won''t error, but it''s redundant and frowned upon.', 10),
  ('998af899-b7b8-4a8f-8e32-b21651434328', 'b01b6e3a-ea66-4d44-8a7d-037e9a81db7e', 3, 'code_understanding', 'ماذا سيظهر في الطرفية عند تشغيل هذا الكود؟', 'What appears in the console when this code runs?', '# صفّي الحالي
print("الصف:", 7)', ARRAY['الصف: 7', '# صفّي الحالي ثم الصف: 7', 'الصف:,7', 'لن يظهر شيء لأن السطر الأول خطأ']::text[], ARRAY['Grade: 7', '# my current grade, then Grade: 7', 'Grade:,7', 'Nothing, because the first line is an error']::text[], 0, 'السطر الأول تعليق تتجاهله بايثون تماماً. والفاصلة داخل print لا تُطبع — بل تضع بايثون مكانها مسافة واحدة.', 'The first line is a comment and Python ignores it entirely. The comma inside print isn''t printed — Python puts a single space there instead.', 10),
  ('e464a72e-be71-4a48-8a15-8d66a2d5d176', 'af1b6ca7-7052-47bb-820b-6a4e41f6da46', 1, 'multiple_choice', 'ما نوع القيمة التي تُرجعها الدالة input() دائماً؟', 'What type does input() always return?', null, ARRAY['نص (str)', 'عدد صحيح (int)', 'تعتمد على ما كتبه المستخدم', 'عدد عشري (float)']::text[], ARRAY['Text (str)', 'A whole number (int)', 'It depends on what the user typed', 'A decimal (float)']::text[], 0, '‏input() تُرجع نصاً دائماً، حتى لو كتب المستخدم 12. لذلك نلفّها بـ int() قبل أي عملية حسابية، وإلا حصلنا على TypeError.', 'input() always returns text, even when the user typed 12. That''s why we wrap it in int() before any arithmetic, or we get a TypeError.', 10),
  ('e364a59b-445c-44bf-858c-7aedc27c19a5', 'af1b6ca7-7052-47bb-820b-6a4e41f6da46', 2, 'code_understanding', 'لو كتب المستخدم الرقم 5، فماذا يطبع هذا الكود؟', 'If the user types 5, what does this code print?', 'age = input("كم عمرك؟ ")
print(age + age)', ARRAY['55', '10', '5', '‏TypeError لأن الجمع مستحيل']::text[], ARRAY['55', '10', '5', 'A TypeError, because the addition is impossible']::text[], 0, '‏age تحمل النص "5" لا الرقم 5. وعلامة + بين نصّين تعني «الصق» لا «اجمع»، فينتج "55". لو أردت 10 لاحتجت int(input(...)).', 'age holds the text "5", not the number 5. A + between two strings means "join", not "add", so you get "55". To get 10 you''d need int(input(...)).', 10),
  ('e264a408-ca48-4f36-882c-1b3eacad633e', 'af1b6ca7-7052-47bb-820b-6a4e41f6da46', 3, 'true_false', 'السطر print("المجموع {total}") سيطبع قيمة المتغيّر total.', 'The line print("Total {total}") will print the value of the variable total.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 1, 'خطأ. ينقص حرف f قبل علامة التنصيص. بدونه ستُطبع الجملة حرفياً هكذا: المجموع {total}. الصحيح: print(f"المجموع {total}").', 'False. The f before the quote is missing. Without it the line prints literally as: Total {total}. The correct form is print(f"Total {total}").', 10),
  ('d94668cd-d101-4eef-8847-f622aa4807bc', 'ae1b6b14-f63e-4232-8825-6926a4596d46', 1, 'multiple_choice', 'كيف تعرف بايثون أن سطراً ما ينتمي إلى جملة if؟', 'How does Python know that a line belongs to an if statement?', null, ARRAY['بالمسافة البادئة التي تُزيح السطر إلى الداخل', 'بالأقواس المعقوفة { }', 'بالفاصلة المنقوطة في نهاية السطر', 'بكلمة end في نهاية الكتلة']::text[], ARRAY['By the indentation that pushes the line inwards', 'By curly braces { }', 'By a semicolon at the end of the line', 'By an end keyword closing the block']::text[], 0, 'المسافة البادئة في بايثون جزء من معنى البرنامج لا مجرد تنسيق. الأقواس المعقوفة { } تستخدمها JavaScript، أما بايثون فلا.', 'In Python, indentation is part of the program''s meaning, not just formatting. Curly braces { } are JavaScript''s way; Python doesn''t use them.', 10),
  ('d6466414-56ed-4966-87f5-4f28e2d33cd7', 'ae1b6b14-f63e-4232-8825-6926a4596d46', 2, 'code_understanding', 'ما الخطأ في هذا الكود؟', 'What''s wrong with this code?', 'score = 85
if score >= 60
    print("ناجح")', ARRAY['ينقص سطر if النقطتان :', 'المسافة البادئة زائدة ويجب حذفها', 'يجب استبدال >= بـ ==', 'لا يوجد خطأ']::text[], ARRAY['The if line is missing its colon :', 'The indentation is wrong and should be removed', '>= should be replaced with ==', 'There''s no error']::text[], 0, 'كل سطر يفتح كتلة ينتهي بنقطتين. النتيجة SyntaxError، والمسافة البادئة هنا صحيحة تماماً — المشكلة في السطر الذي قبلها.', 'Every line that opens a block ends with a colon. The result is a SyntaxError, and the indentation here is perfectly right — the problem is on the line above it.', 10),
  ('d74665a7-dcd9-43dd-8b9f-567ab41f9984', 'ae1b6b14-f63e-4232-8825-6926a4596d46', 3, 'true_false', 'في بايثون نكتب الحالة الوسطى بكلمة else if تماماً كما في JavaScript.', 'In Python we write the middle case as else if, exactly like in JavaScript.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 1, 'خطأ. بايثون تختصرها في كلمة واحدة: elif. كتابة else if تعطي SyntaxError.', 'False. Python shortens it to one word: elif. Writing else if gives a SyntaxError.', 10),
  ('066f9a08-e392-4396-81a0-27662ea01ad9', 'ad1b6981-7c29-4ca9-82ec-d5ad82945362', 1, 'code_understanding', 'كم رقماً يطبع هذا الكود، وما آخر رقم يظهر؟', 'How many numbers does this code print, and what is the last one?', 'for i in range(1, 5):
    print(i)', ARRAY['أربعة أرقام، وآخرها 4', 'خمسة أرقام، وآخرها 5', 'خمسة أرقام، وآخرها 4', 'أربعة أرقام، وآخرها 5']::text[], ARRAY['Four numbers, ending at 4', 'Five numbers, ending at 5', 'Five numbers, ending at 4', 'Four numbers, ending at 5']::text[], 0, '‏range لا تشمل رقم النهاية أبداً. ‏range(1, 5) تعطي 1، 2، 3، 4 — أي أربعة أرقام. لو أردت الوصول إلى 5 لكتبت range(1, 6).', 'range never includes its end value. range(1, 5) gives 1, 2, 3, 4 — four numbers. To reach 5 you''d write range(1, 6).', 10),
  ('096f9ec1-697d-4e0d-8012-40cc72ed7cce', 'ad1b6981-7c29-4ca9-82ec-d5ad82945362', 2, 'multiple_choice', 'متى نفضّل حلقة while على حلقة for؟', 'When do we prefer a while loop over a for loop?', null, ARRAY['عندما لا نعرف عدد التكرارات مسبقاً', 'عندما نريد الطباعة أسرع', 'عندما تكون الأرقام كبيرة', '‏while و for متطابقتان تماماً في كل الحالات']::text[], ARRAY['When we don''t know the number of repetitions in advance', 'When we want faster printing', 'When the numbers are large', 'while and for are identical in every situation']::text[], 0, '‏for للعدد المعروف مسبقاً (عشر مرات مثلاً)، و while للشرط المفتوح («ما دام اللاعب لم يخمّن الرقم»). السرعة ليست العامل الفاصل.', 'for is for a known count (ten times, say); while is for an open-ended condition ("as long as the player hasn''t guessed"). Speed isn''t the deciding factor.', 10),
  ('086f9d2e-ef69-4884-818f-9ca56f7d945b', 'ad1b6981-7c29-4ca9-82ec-d5ad82945362', 3, 'true_false', 'حلقة while التي لا يتغيّر شرطها أبداً ستدور إلى ما لا نهاية.', 'A while loop whose condition never changes will run forever.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح، وهذه «الحلقة اللانهائية». لذلك يجب أن يحتوي جسم الحلقة سطراً يقرّبها من نهايتها، مثل count -= 1.', 'True — that''s the infinite loop. This is why the loop body must contain a line that moves it towards its end, such as count -= 1.', 10),
  ('ec2b3d5f-f622-483d-8a09-b562e24dc59c', 'ac1b67ee-0215-4720-851f-10f32ae30ff0', 1, 'code_understanding', 'ماذا يطبع هذا الكود؟', 'What does this code print?', 'scores = [88, 92, 75, 60]
print(scores[1])', ARRAY['92', '88', '75', 'خطأ IndexError']::text[], ARRAY['92', '88', '75', 'An IndexError']::text[], 0, 'الفهرس يبدأ من الصفر، فـ scores[0] هي 88 و scores[1] هي 92. أكثر خطأ شائع هو الظنّ أن الفهرس 1 يعني العنصر الأول.', 'Indexes start at zero, so scores[0] is 88 and scores[1] is 92. The classic mistake is assuming index 1 means the first item.', 10),
  ('ed2b3ef2-7c0e-42b4-86ed-a93ba693991a', 'ac1b67ee-0215-4720-851f-10f32ae30ff0', 2, 'multiple_choice', 'أي سطر يحسب معدّل القائمة scores؟', 'Which line computes the average of the list scores?', null, ARRAY['sum(scores) / len(scores)', 'max(scores) / len(scores)', 'sum(scores) / scores', 'scores / len(scores)']::text[], ARRAY['sum(scores) / len(scores)', 'max(scores) / len(scores)', 'sum(scores) / scores', 'scores / len(scores)']::text[], 0, 'المعدّل هو المجموع مقسوماً على العدد: sum للمجموع و len للعدد. لا يمكن قسمة قائمة على رقم مباشرة — ذلك يعطي TypeError.', 'The average is the total divided by the count: sum for the total, len for the count. You can''t divide a list by a number directly — that''s a TypeError.', 10),
  ('ee2b4085-01fa-4d2b-8102-ea252f0255db', 'ac1b67ee-0215-4720-851f-10f32ae30ff0', 3, 'true_false', 'الدالة append تضيف عنصراً في نهاية القائمة وتغيّر القائمة نفسها.', 'append adds an item to the end of the list and changes the list itself.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح. ولهذا نكتب scores.append(83) وحدها على سطر. أما scores = scores.append(83) فتُتلف القائمة وتجعلها None.', 'True. That''s why we write scores.append(83) on its own. Writing scores = scores.append(83) destroys the list and leaves it as None.', 10),
  ('3954a0fa-08b2-4ce4-81e6-5c1e42079dde', 'ab1b665b-8801-4197-831a-07cc331cc7f2', 1, 'multiple_choice', 'بأي كلمة نعرّف دالة في بايثون؟', 'Which keyword defines a function in Python?', null, ARRAY['def', 'function', 'func', 'define']::text[], ARRAY['def', 'function', 'func', 'define']::text[], 0, 'بايثون تستخدم def، بينما JavaScript تستخدم function. وسطر def ينتهي بنقطتين تماماً كـ if و for.', 'Python uses def, while JavaScript uses function. And the def line ends with a colon, exactly like if and for.', 10),
  ('38549f67-8e9e-475b-8493-5a7c4c6f366c', 'ab1b665b-8801-4197-831a-07cc331cc7f2', 2, 'code_understanding', 'ما قيمة passed بعد انتهاء هذا الكود؟', 'What is the value of passed after this code finishes?', 'scores = [95, 40, 78, 55, 88]
passed = 0

for score in scores:
    if score >= 65:
        passed += 1

print(passed)', ARRAY['3', '2', '5', '1']::text[], ARRAY['3', '2', '5', '1']::text[], 0, 'العلامات التي بلغت 65 أو أكثر هي 95 و 78 و 88 — ثلاث علامات. ولاحظ أن passed أُنشئ خارج الحلقة، ولو أُنشئ بداخلها لعاد صفراً في كل دورة.', 'The scores at 65 or above are 95, 78, and 88 — three of them. Notice too that passed is created outside the loop; created inside, it would reset to zero on every pass.', 10),
  ('37549dd4-148a-41d2-83de-0c064bdf2fa6', 'ab1b665b-8801-4197-831a-07cc331cc7f2', 3, 'true_false', 'أي سطر يأتي بعد return داخل الدالة لن يُنفَّذ.', 'Any line after a return inside a function will never run.', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح. ‏return تُرجع القيمة وتُنهي الدالة فوراً. لهذا نضع الحالة الأعمّ في النهاية، ونتأكد أن كل مسار في الدالة يصل إلى return.', 'True. return hands back the value and ends the function immediately. That''s why the most general case goes last, and why every path through the function should reach a return.', 10),
  ('f81189de-f312-4e9a-8b03-a744eb23b878', '021e968a-91ad-427e-86c4-c7b0c93cba90', 1, 'multiple_choice', 'أي خاصية تغيّر لون النص؟', 'Which property changes the text colour?', null, ARRAY['color', 'background-color', 'font-size', 'text-align']::text[], ARRAY['color', 'background-color', 'font-size', 'text-align']::text[], 0, 'color للون النص، و background-color للون الخلفية. خلط الاثنين خطأ شائع.', 'color sets the text colour; background-color sets the background. Mixing them up is a common slip.', 10),
  ('f711884b-78fd-4911-8701-38ea6700f815', '021e968a-91ad-427e-86c4-c7b0c93cba90', 2, 'code_understanding', 'ماذا سيحدث للعنوان عند تطبيق هذا التنسيق؟', 'What happens to the heading with this style applied?', 'h1 {
  color: red;
  text-align: center;
}', ARRAY['سيصبح لون النص أحمر ويتوسّط الصفحة', 'ستصبح خلفيته حمراء ويتوسّط الصفحة', 'سيصبح لون النص أحمر ويبقى في اليمين', 'لن يحدث شيء']::text[], ARRAY['The text turns red and is centred', 'The background turns red and it is centred', 'The text turns red and stays on the right', 'Nothing happens']::text[], 0, 'color: red يلوّن النص نفسه، و text-align: center يتوسّطه أفقياً.', 'color: red colours the text itself, and text-align: center centres it horizontally.', 10),
  ('f61186b8-fee9-4388-88f8-4530f4fb4a40', '021e968a-91ad-427e-86c4-c7b0c93cba90', 3, 'true_false', 'يجب أن ننهي كل خاصية CSS بفاصلة منقوطة ( ; ).', 'Every CSS declaration should end with a semicolon ( ; ).', null, ARRAY['صح', 'خطأ']::text[], ARRAY['True', 'False']::text[], 0, 'صح. نسيان الفاصلة المنقوطة يجعل المتصفح يتجاهل الخاصية التالية.', 'True. A missing semicolon makes the browser ignore the declaration that follows.', 10)
on conflict (id) do update set
  prompt_ar = excluded.prompt_ar, prompt_en = excluded.prompt_en,
  options_ar = excluded.options_ar, options_en = excluded.options_en,
  correct_index = excluded.correct_index;

-- ── Profiles ───────────────────────────────────────────────────────────────
-- auth_user_id stays null here. A profile exists as soon as a teacher adds the
-- student to a class; credentials are attached later (see the last section).
-- Students carry a first name and a school ID, and nothing else — the
-- student_privacy CHECK in schema.sql will reject anything more.
insert into profiles (id, school_id, role, first_name, last_name, school_student_id, email, grade_level, avatar_emoji, points, streak_days, last_active_date) values
  ('4654a258-7a3c-4020-8c68-6278c0916278', '060ad0e3-e11d-494d-818e-81652e7280a3', 'admin', 'هالة', 'المصري', null, 'admin@demo.com', null, '👩‍💼', 0, 0, null),
  ('8e26b989-bb51-49c5-8577-704c4978834e', '060ad0e3-e11d-494d-818e-81652e7280a3', 'teacher', 'رامي', 'الخطيب', null, 'teacher@demo.com', null, '👨‍🏫', 0, 0, null),
  ('7fa2363a-15e0-46d0-8a42-70ea95827d0a', '060ad0e3-e11d-494d-818e-81652e7280a3', 'teacher', 'نداء', 'العبادي', null, 'nidaa@demo.com', null, '👩‍🏫', 0, 0, null),
  ('8135772c-1a49-471c-8648-3cfd09b7ebe4', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'ليان', null, 'S-1001', 'student@demo.com', 6, '🦊', 240, 3, '2026-07-19T09:07:18.496Z'),
  ('37f94044-3b27-4cba-8cde-fcfe7320fcfe', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'أحمد', null, 'S-1002', null, 6, '🐼', 115, 0, '2026-07-18T09:07:18.496Z'),
  ('38f941d7-c113-4731-8615-391afa0cc908', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'سارة', null, 'S-1003', null, 6, '🦁', 152, 0, '2026-07-19T09:07:18.496Z'),
  ('35f93d1e-46ff-41a8-8306-6cb67cf88ec6', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'عمر', null, 'S-1004', null, 6, '🐧', 302, 5, '2026-07-17T09:07:18.496Z'),
  ('36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'جنى', null, 'S-1005', null, 6, '🦉', 232, 5, '2026-07-19T09:07:18.496Z'),
  ('33f939f8-52d6-4696-812f-df6e86d0208e', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'يوسف', null, 'S-1006', null, 6, '🐨', 82, 5, '2026-07-15T09:07:18.496Z'),
  ('34f93b8b-d8c2-410d-813c-4757a0dbbec9', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'رغد', null, 'S-1007', null, 6, '🐯', 205, 1, '2026-07-18T09:07:18.496Z'),
  ('31f936d2-5eae-4b84-8f57-4d5690a7b256', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'زيد', null, 'S-1008', null, 6, '🦄', 322, 4, null),
  ('32f93865-e49a-45fb-8299-c826217937e6', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'مريم', null, 'S-1009', null, 7, '🐸', 288, 2, null),
  ('a3674eb7-dabd-4175-89da-3fc27e24c02c', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'كرم', null, 'S-1010', null, 7, '🐙', 46, 3, '2026-07-15T09:07:18.496Z'),
  ('a2674d24-60a9-4bec-83d3-189380310891', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'لين', null, 'S-1011', null, 7, '🦕', 244, 2, '2026-07-16T09:07:18.496Z'),
  ('a56751dd-e695-4663-83f2-57be8bfc5840', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'حمزة', null, 'S-1012', null, 7, '🐝', 253, 4, '2026-07-17T09:07:18.496Z'),
  ('a467504a-6c80-40da-8371-87f7010e8212', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'دانا', null, 'S-1013', null, 7, '🦊', 69, 1, '2026-07-19T09:07:18.496Z'),
  ('9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'علي', null, 'S-1014', null, 7, '🐼', 270, 3, '2026-07-18T09:07:18.496Z'),
  ('9e6746d8-7858-45c8-819c-0dcf016bfaca', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'تالا', null, 'S-1015', null, 7, '🦁', 104, 1, null),
  ('a1674b91-fe44-403f-8f23-7bae9fab7bd0', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'مالك', null, 'S-1016', null, 7, '🐧', 123, 2, '2026-07-15T09:07:18.496Z'),
  ('a06749fe-842f-4ab6-8448-b348249744b4', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'شهد', null, 'S-1017', null, 8, '🦉', 97, 5, '2026-07-18T09:07:18.496Z'),
  ('9b67421f-0a1b-452d-86e8-378cea583074', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'آدم', null, 'S-1018', null, 8, '🐨', 134, 0, '2026-07-19T09:07:18.496Z'),
  ('9a67408c-9007-4fa4-8a60-cf282a6ed030', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'ريما', null, 'S-1019', null, 8, '🐯', 316, 4, '2026-07-16T09:07:18.496Z'),
  ('9160769c-d757-44c6-8637-025a68b7eb62', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'قصي', null, 'S-1020', null, 8, '🦄', 131, 0, '2026-07-19T09:07:18.496Z'),
  ('9260782f-5d43-4f3d-830d-cb8eeefa3b76', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'نور', null, 'S-1021', null, 8, '🐸', 113, 3, '2026-07-17T09:07:18.496Z'),
  ('936079c2-e32f-49b4-804f-7076768f8376', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'سيف', null, 'S-1022', null, 8, '🐙', 102, 1, '2026-07-15T09:07:18.496Z'),
  ('94607b55-691a-442b-8285-5082fd7b4f80', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'هيا', null, 'S-1023', null, 8, '🦕', 285, 4, '2026-07-17T09:07:18.496Z'),
  ('8d607050-ef06-4ea2-8266-eef27c670ef2', '060ad0e3-e11d-494d-818e-81652e7280a3', 'student', 'بشار', null, 'S-1024', null, 8, '🐝', 85, 0, '2026-07-16T09:07:18.496Z')
on conflict (id) do update set first_name = excluded.first_name, points = excluded.points;

-- ── Classes ────────────────────────────────────────────────────────────────
insert into classes (id, school_id, teacher_id, name, grade_level, ai_hints_enabled) values
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '060ad0e3-e11d-494d-818e-81652e7280a3', '8e26b989-bb51-49c5-8577-704c4978834e', 'السادس - أ', 6, true),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', '060ad0e3-e11d-494d-818e-81652e7280a3', '8e26b989-bb51-49c5-8577-704c4978834e', 'السابع - ب', 7, true),
  ('4889e175-48d8-40f7-8051-f1829161f26c', '060ad0e3-e11d-494d-818e-81652e7280a3', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', 'الثامن - أ', 8, false)
on conflict (id) do update set name = excluded.name, ai_hints_enabled = excluded.ai_hints_enabled;

-- ── Class roster ───────────────────────────────────────────────────────────
insert into class_students (class_id, student_id) values
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '8135772c-1a49-471c-8648-3cfd09b7ebe4'),
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '37f94044-3b27-4cba-8cde-fcfe7320fcfe'),
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '38f941d7-c113-4731-8615-391afa0cc908'),
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '35f93d1e-46ff-41a8-8306-6cb67cf88ec6'),
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '36f93eb1-cceb-4c1f-85ed-dd5203e45ad0'),
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '33f939f8-52d6-4696-812f-df6e86d0208e'),
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '34f93b8b-d8c2-410d-813c-4757a0dbbec9'),
  ('4689de4f-3d00-4c09-8b89-a246838a5a58', '31f936d2-5eae-4b84-8f57-4d5690a7b256'),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', '32f93865-e49a-45fb-8299-c826217937e6'),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', 'a3674eb7-dabd-4175-89da-3fc27e24c02c'),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', 'a2674d24-60a9-4bec-83d3-189380310891'),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', 'a56751dd-e695-4663-83f2-57be8bfc5840'),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', 'a467504a-6c80-40da-8371-87f7010e8212'),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc'),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', '9e6746d8-7858-45c8-819c-0dcf016bfaca'),
  ('4789dfe2-c2ec-4680-87a9-a669e0a76266', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0'),
  ('4889e175-48d8-40f7-8051-f1829161f26c', 'a06749fe-842f-4ab6-8448-b348249744b4'),
  ('4889e175-48d8-40f7-8051-f1829161f26c', '9b67421f-0a1b-452d-86e8-378cea583074'),
  ('4889e175-48d8-40f7-8051-f1829161f26c', '9a67408c-9007-4fa4-8a60-cf282a6ed030'),
  ('4889e175-48d8-40f7-8051-f1829161f26c', '9160769c-d757-44c6-8637-025a68b7eb62'),
  ('4889e175-48d8-40f7-8051-f1829161f26c', '9260782f-5d43-4f3d-830d-cb8eeefa3b76'),
  ('4889e175-48d8-40f7-8051-f1829161f26c', '936079c2-e32f-49b4-804f-7076768f8376'),
  ('4889e175-48d8-40f7-8051-f1829161f26c', '94607b55-691a-442b-8285-5082fd7b4f80'),
  ('4889e175-48d8-40f7-8051-f1829161f26c', '8d607050-ef06-4ea2-8266-eef27c670ef2')
on conflict do nothing;

-- ── Assignments ────────────────────────────────────────────────────────────
insert into assignments (id, class_id, lesson_id, assigned_by, due_at) values
  ('0b82d993-1fc5-4b6b-8447-32f82b48c4fe', '4689de4f-3d00-4c09-8b89-a246838a5a58', '161bb300-636b-4e32-8570-3d3279874132', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-06-20T09:07:18.496Z'),
  ('0c82db26-a5b1-45e2-856c-c913cb234910', '4689de4f-3d00-4c09-8b89-a246838a5a58', '191bb7b9-e957-48a9-8fb3-10f002731062', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-06-27T09:07:18.496Z'),
  ('0d82dcb9-2b9d-4059-861f-5ce039205d12', '4689de4f-3d00-4c09-8b89-a246838a5a58', '181bb626-6f43-4320-8758-9506875ed946', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-07-04T09:07:18.496Z'),
  ('0e82de4c-b189-4ad0-840f-46b64c00c291', '4689de4f-3d00-4c09-8b89-a246838a5a58', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-07-11T09:07:18.496Z'),
  ('d99a894e-3256-4012-8143-316a40bf0e96', '4789dfe2-c2ec-4680-87a9-a669e0a76266', '161bb300-636b-4e32-8570-3d3279874132', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-06-15T09:07:18.496Z'),
  ('d89a87bb-b842-4a89-80d8-ad3290dcb244', '4789dfe2-c2ec-4680-87a9-a669e0a76266', '191bb7b9-e957-48a9-8fb3-10f002731062', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-06-21T09:07:18.496Z'),
  ('d79a8628-3e2d-4500-8164-88cd815c87b2', '4789dfe2-c2ec-4680-87a9-a669e0a76266', '181bb626-6f43-4320-8758-9506875ed946', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-06-27T09:07:18.496Z'),
  ('de9a912d-c419-4f77-8a83-2e5aa2b450a4', '4789dfe2-c2ec-4680-87a9-a669e0a76266', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-07-03T09:07:18.496Z'),
  ('dd9a8f9a-4a05-49ee-8686-0f98c27a0198', '4789dfe2-c2ec-4680-87a9-a669e0a76266', '1a1bb94c-7b1a-480e-8101-01429536715a', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-07-09T09:07:18.496Z'),
  ('dc9a8e07-cff1-4465-836b-da62ac8be26c', '4789dfe2-c2ec-4680-87a9-a669e0a76266', '1d1bbe05-0106-4285-8c1d-3c801e22408a', '8e26b989-bb51-49c5-8577-704c4978834e', '2026-07-15T09:07:18.496Z'),
  ('ce7c4aed-44e6-44b9-8756-561ac13631fa', '4889e175-48d8-40f7-8051-f1829161f26c', '181bb626-6f43-4320-8758-9506875ed946', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', '2026-06-22T09:07:18.496Z'),
  ('cb7c4634-cad2-4f30-81ae-d904964ee564', '4889e175-48d8-40f7-8051-f1829161f26c', '1a1bb94c-7b1a-480e-8101-01429536715a', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', '2026-06-27T09:07:18.496Z'),
  ('cc7c47c7-50be-49a7-8633-dd1a01d3ab16', '4889e175-48d8-40f7-8051-f1829161f26c', '1d1bbe05-0106-4285-8c1d-3c801e22408a', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', '2026-07-02T09:07:18.496Z'),
  ('c97c430e-d6aa-441e-8fd6-7710a026772c', '4889e175-48d8-40f7-8051-f1829161f26c', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', '2026-07-07T09:07:18.496Z'),
  ('ca7c44a1-5c95-4e95-8691-645cc2712433', '4889e175-48d8-40f7-8051-f1829161f26c', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', '2026-07-12T09:07:18.496Z'),
  ('c77c3fe8-e281-490c-85fd-f6e4a9fe08f4', '4889e175-48d8-40f7-8051-f1829161f26c', '1e1bbf98-92c9-41ea-8732-da18eb0e5a18', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', '2026-07-17T09:07:18.496Z'),
  ('c87c417b-686d-4383-85fe-e2d0830e9d4f', '4889e175-48d8-40f7-8051-f1829161f26c', 'fd9b1490-b34e-438e-8ed5-971eb0e9981e', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', '2026-07-22T09:07:18.496Z')
on conflict (class_id, lesson_id) do nothing;

-- ── Submissions ────────────────────────────────────────────────────────────
-- Realistic history so the teacher's 'common mistakes' panel and the admin's
-- progress numbers have something true to say on day one of a demo.
insert into submissions (id, student_id, lesson_id, exercise_id, code, status, failed_check_ids, score, attempts, updated_at) values
  ('c74076e1-c7a1-4023-80e1-c6c28ee22704', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 2, '2026-06-12T09:07:18.496Z'),
  ('c640754e-4d8d-4a9a-8743-2f02c13cdefe', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 2, '2026-06-14T09:07:18.496Z'),
  ('c54073bb-d379-4511-8639-36aa98b9b8cc', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 3, '2026-06-19T09:07:18.496Z'),
  ('c4407228-5965-4f88-862d-a82601da581b', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'passed', '{}'::text[], 30, 2, '2026-06-24T09:07:18.496Z'),
  ('ba22355a-da32-44ca-8010-119094545a24', '37f94044-3b27-4cba-8cde-fcfe7320fcfe', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 2, '2026-06-12T09:07:18.496Z'),
  ('bb2236ed-601d-4f41-824c-026541b40262', '37f94044-3b27-4cba-8cde-fcfe7320fcfe', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 1, '2026-06-16T09:07:18.496Z'),
  ('b92233c7-6bf5-442f-82d2-848182517b7f', '37f94044-3b27-4cba-8cde-fcfe7320fcfe', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'in_progress', ARRAY['c-4-1']::text[], 0, 3, '2026-06-23T09:07:18.496Z'),
  ('945b6fef-ecc2-4971-8899-f69e811e0960', '38f941d7-c113-4731-8615-391afa0cc908', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'in_progress', ARRAY['c-1-1', 'c-1-3']::text[], 0, 2, '2026-06-11T09:07:18.496Z'),
  ('965b7315-f89a-4e5f-8ec1-5d4a8ef5a174', '38f941d7-c113-4731-8615-391afa0cc908', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 2, '2026-06-18T09:07:18.496Z'),
  ('955b7182-7e85-48d6-8142-176ac13e16a5', '38f941d7-c113-4731-8615-391afa0cc908', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-22T09:07:18.496Z'),
  ('f728c400-ff53-4e18-887b-ca18f67bd218', '35f93d1e-46ff-41a8-8306-6cb67cf88ec6', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 2, '2026-06-12T09:07:18.496Z'),
  ('f828c593-853e-488f-8d16-1d1c7d679e22', '35f93d1e-46ff-41a8-8306-6cb67cf88ec6', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'in_progress', ARRAY['c-2-1', 'c-2-3']::text[], 0, 4, '2026-06-15T09:07:18.496Z'),
  ('f928c726-0b2a-4306-8dfd-9be004536a2c', '35f93d1e-46ff-41a8-8306-6cb67cf88ec6', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-18T09:07:18.496Z'),
  ('1af33c2d-11e3-42bf-8b10-be922cd6beec', '36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'in_progress', ARRAY['c-1-1', 'c-1-3']::text[], 0, 5, '2026-06-11T09:07:18.496Z'),
  ('19f33a9a-97cf-4d36-871c-38854b1c287d', '36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 3, '2026-06-15T09:07:18.496Z'),
  ('18f33907-1dbb-47ad-8548-2eaa36ae50b4', '36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 3, '2026-06-18T09:07:18.496Z'),
  ('6e736286-2473-4766-8a00-95e092e759ec', '33f939f8-52d6-4696-812f-df6e86d0208e', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 3, '2026-06-12T09:07:18.496Z'),
  ('6f736419-aa5f-41dd-83ad-35a3c19d325f', '33f939f8-52d6-4696-812f-df6e86d0208e', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'in_progress', ARRAY['c-2-1', 'c-2-3']::text[], 0, 5, '2026-06-14T09:07:18.496Z'),
  ('6c735f60-304b-4c54-8c38-d3349cbeebb4', '33f939f8-52d6-4696-812f-df6e86d0208e', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 2, '2026-06-18T09:07:18.496Z'),
  ('6d7360f3-b637-46cb-824b-bc9c823aab7b', '33f939f8-52d6-4696-812f-df6e86d0208e', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'in_progress', ARRAY['c-4-1']::text[], 0, 4, '2026-06-24T09:07:18.496Z'),
  ('e94b69bb-3704-4c0d-821b-0fa4a204fd5c', '34f93b8b-d8c2-410d-813c-4757a0dbbec9', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 2, '2026-06-11T09:07:18.496Z'),
  ('e84b6828-bcf0-4684-84bb-5eaca53b9eac', '34f93b8b-d8c2-410d-813c-4757a0dbbec9', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 2, '2026-06-16T09:07:18.496Z'),
  ('cbc9d56c-4994-40b4-87da-2ca28155eb62', '31f936d2-5eae-4b84-8f57-4d5690a7b256', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 2, '2026-06-10T09:07:18.496Z'),
  ('ccc9d6ff-cf80-4b2b-8349-7dd49c4a822a', '31f936d2-5eae-4b84-8f57-4d5690a7b256', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 2, '2026-06-16T09:07:18.496Z'),
  ('cdc9d892-556c-45a2-8675-a52d023364e3', '31f936d2-5eae-4b84-8f57-4d5690a7b256', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 2, '2026-06-20T09:07:18.496Z'),
  ('cf446959-5c25-455b-86c9-ec3fe2b69beb', '32f93865-e49a-45fb-8299-c826217937e6', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 3, '2026-06-12T09:07:18.496Z'),
  ('cc4464a0-ede8-44c0-81ac-d060ba2d1960', '32f93865-e49a-45fb-8299-c826217937e6', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-24T09:07:18.496Z'),
  ('d3446fa5-73d4-4f37-85f6-fef6e4718eed', '32f93865-e49a-45fb-8299-c826217937e6', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 3, '2026-06-27T09:07:18.496Z'),
  ('c22627d2-6eb5-4a02-8536-c123030dbf1d', 'a3674eb7-dabd-4175-89da-3fc27e24c02c', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'in_progress', ARRAY['c-1-1']::text[], 0, 2, '2026-06-12T09:07:18.496Z'),
  ('c3262965-f4a1-4479-8787-bd1cb7c7bdde', 'a3674eb7-dabd-4175-89da-3fc27e24c02c', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 2, '2026-06-16T09:07:18.496Z'),
  ('c02624ac-7a8d-4ef0-8455-485a43ab3839', 'a3674eb7-dabd-4175-89da-3fc27e24c02c', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 2, '2026-06-19T09:07:18.496Z'),
  ('c126263f-0079-4967-83ea-0f0a8c19f4fa', 'a3674eb7-dabd-4175-89da-3fc27e24c02c', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'in_progress', ARRAY['c-4-1']::text[], 0, 3, '2026-06-22T09:07:18.496Z'),
  ('53fbf5b8-13dd-4838-8026-3d8067d9bdf0', 'a2674d24-60a9-4bec-83d3-189380310891', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'in_progress', ARRAY['c-1-1']::text[], 0, 4, '2026-06-10T09:07:18.496Z'),
  ('54fbf74b-99c9-42af-832c-d9a1ceec589f', 'a2674d24-60a9-4bec-83d3-189380310891', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 2, '2026-06-15T09:07:18.496Z'),
  ('55fbf8de-1fb5-4d26-8a4e-a5f875b15604', 'a2674d24-60a9-4bec-83d3-189380310891', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 3, '2026-06-18T09:07:18.496Z'),
  ('56fbfa71-a5a1-479d-8ca5-2214fc9d220e', 'a2674d24-60a9-4bec-83d3-189380310891', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'passed', '{}'::text[], 30, 2, '2026-06-23T09:07:18.496Z'),
  ('f1cc7267-266e-4cdf-8285-db148183aaf4', 'a56751dd-e695-4663-83f2-57be8bfc5840', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'in_progress', ARRAY['c-1-1', 'c-1-3']::text[], 0, 2, '2026-06-10T09:07:18.496Z'),
  ('f0cc70d4-ac5a-4756-8c96-77829d26782a', 'a56751dd-e695-4663-83f2-57be8bfc5840', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'in_progress', ARRAY['c-2-1', 'c-2-3']::text[], 0, 3, '2026-06-16T09:07:18.496Z'),
  ('f3cc758d-3245-41cd-83e7-65bc02612475', 'a56751dd-e695-4663-83f2-57be8bfc5840', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-19T09:07:18.496Z'),
  ('edcc6c1b-3e1d-46bb-82c2-ef5602be9d2d', 'a56751dd-e695-4663-83f2-57be8bfc5840', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'in_progress', ARRAY['c-5-1']::text[], 0, 3, '2026-06-26T09:07:18.496Z'),
  ('7606e892-38fe-4186-8ef8-5914af059a18', 'a467504a-6c80-40da-8371-87f7010e8212', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 3, '2026-06-11T09:07:18.496Z'),
  ('7706ea25-beea-4bfd-8361-36e2835f1662', 'a467504a-6c80-40da-8371-87f7010e8212', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 2, '2026-06-14T09:07:18.496Z'),
  ('7406e56c-44d6-4674-80d0-a318b8dd2be0', 'a467504a-6c80-40da-8371-87f7010e8212', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-19T09:07:18.496Z'),
  ('7506e6ff-cac2-40eb-8403-b09ec3fc8f7e', 'a467504a-6c80-40da-8371-87f7010e8212', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'passed', '{}'::text[], 30, 3, '2026-06-23T09:07:18.496Z'),
  ('7206e246-50ad-4b62-82ab-3924c2b4bda8', 'a467504a-6c80-40da-8371-87f7010e8212', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'in_progress', ARRAY['c-5-1', 'c-5-4']::text[], 0, 4, '2026-06-28T09:07:18.496Z'),
  ('83252a19-4b8f-462d-8375-5f3ccceb4504', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'in_progress', ARRAY['c-1-1']::text[], 0, 2, '2026-06-12T09:07:18.496Z'),
  ('82252886-d17a-40a4-835f-d82253a0192a', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 3, '2026-06-16T09:07:18.496Z'),
  ('812526f3-5766-4b1b-829b-c6218d88be20', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'in_progress', ARRAY['c-3-1', 'c-3-5']::text[], 0, 5, '2026-06-20T09:07:18.496Z'),
  ('80252560-dd52-4592-8d77-a0f25d77aaf2', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-24T09:07:18.496Z'),
  ('87253065-633e-4009-81be-49f94ea63806', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 3, '2026-06-27T09:07:18.496Z'),
  ('a8ebef84-5e1f-4ad4-890b-8ab0070b8a58', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'passed', '{}'::text[], 20, 2, '2026-06-10T09:07:18.496Z'),
  ('a9ebf117-e40b-454b-8de0-945c8df75662', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 2, '2026-06-16T09:07:18.496Z'),
  ('abebf43d-efe2-4a39-8409-0e049bceee76', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '1b1bbadf-f52e-4d97-811c-aa8b8104aa87', 'b1e93557-6d27-4a09-8233-120a21f111f6', '<style>
  /* اكتب قواعد التنسيق هنا */

</style>

<h1>نادي البرمجة</h1>
<p>نلتقي كل يوم ثلاثاء بعد الدوام.</p>
<ul>
  <li>نتعلّم HTML</li>
  <li>نتعلّم CSS</li>
  <li>نبني مشاريع</li>
</ul>
', 'in_progress', ARRAY['c-4-1', 'c-4-4']::text[], 0, 4, '2026-06-24T09:07:18.496Z'),
  ('a4ebe938-75ce-44b0-82ed-ad2781abaade', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 3, '2026-06-27T09:07:18.496Z'),
  ('a61d9f93-70b0-4f7b-8295-26f1816cdaf0', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '161bb300-636b-4e32-8570-3d3279874132', 'ace92d78-db64-4aa4-878d-a7dc884db81c', '<h1>...</h1>

<!-- اكتب قائمتك المرتّبة هنا -->
', 'in_progress', ARRAY['c-1-1', 'c-1-3']::text[], 0, 2, '2026-06-12T09:07:18.496Z'),
  ('a51d9e00-f69b-49f2-8386-47f29bb977f2', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '191bb7b9-e957-48a9-8fb3-10f002731062', 'afe93231-6150-451b-8314-698d61139874', '<h1>...</h1>
<p>...</p>

<ol>
  <li>...</li>
</ol>
', 'passed', '{}'::text[], 20, 3, '2026-06-16T09:07:18.496Z'),
  ('a81da2b9-7c87-4469-82b6-5f93024a5472', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 3, '2026-06-18T09:07:18.496Z'),
  ('aa1da5df-885f-4957-8242-9c88327cdf36', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 1, '2026-06-28T09:07:18.496Z'),
  ('a91da44c-0e4b-43ce-858a-9587eb768a81', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'b3e9387d-78ff-4ef7-834e-9b9762ce8b77', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', 'in_progress', ARRAY['c-6-1', 'c-6-5']::text[], 0, 3, '2026-07-02T09:07:18.496Z'),
  ('caa7307e-8340-4422-89e7-b45c4de7b4a0', 'a06749fe-842f-4ab6-8448-b348249744b4', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-11T09:07:18.496Z'),
  ('cba73211-092c-4e99-83d7-48378d4d380a', 'a06749fe-842f-4ab6-8448-b348249744b4', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 1, '2026-06-14T09:07:18.496Z'),
  ('c8a72d58-8f18-4910-87bf-344857bf4668', 'a06749fe-842f-4ab6-8448-b348249744b4', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'b3e9387d-78ff-4ef7-834e-9b9762ce8b77', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', 'passed', '{}'::text[], 35, 3, '2026-06-18T09:07:18.496Z'),
  ('c9a72eeb-1503-4387-8235-b3294deab127', 'a06749fe-842f-4ab6-8448-b348249744b4', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', 'b2e936ea-feeb-496e-8c02-7f84b1d48058', 'let number = 7;

// اكتب حلقتك هنا
for (  ) {

}
', 'in_progress', ARRAY['c-7-1', 'c-7-5']::text[], 0, 5, '2026-06-24T09:07:18.496Z'),
  ('d7c57205-95d0-48c9-8215-8acc6d966ace', '9b67421f-0a1b-452d-86e8-378cea583074', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 3, '2026-06-11T09:07:18.496Z'),
  ('d6c57072-1bbc-4340-8328-64ccef28233b', '9b67421f-0a1b-452d-86e8-378cea583074', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 3, '2026-06-14T09:07:18.496Z'),
  ('d5c56edf-a1a8-4db7-846d-e368776dfc96', '9b67421f-0a1b-452d-86e8-378cea583074', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'b3e9387d-78ff-4ef7-834e-9b9762ce8b77', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', 'in_progress', ARRAY['c-6-1']::text[], 0, 3, '2026-06-18T09:07:18.496Z'),
  ('d3c56bb9-ad80-42a5-8e45-491c81458e5e', '9b67421f-0a1b-452d-86e8-378cea583074', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 'a5e92273-84d7-43e5-813e-31962ac03658', '// 1. الرقم السري
let secret =

// 2. الدالة
function checkGuess(guess) {

}

// 3. جرّب اللعبة
', 'passed', '{}'::text[], 50, 3, '2026-06-27T09:07:18.496Z'),
  ('ab0984c0-a861-4d70-8368-e9b0536af230', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-11T09:07:18.496Z'),
  ('ac098653-2e4d-47e7-87db-b4e4cda56be3', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 1, '2026-06-14T09:07:18.496Z'),
  ('af098b0c-c010-474c-8f19-1c406f1a2258', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 'a5e92273-84d7-43e5-813e-31962ac03658', '// 1. الرقم السري
let secret =

// 2. الدالة
function checkGuess(guess) {

}

// 3. جرّب اللعبة
', 'passed', '{}'::text[], 50, 1, '2026-06-28T09:07:18.496Z'),
  ('483c30af-baf1-4217-8d32-2d48032e12c6', '9160769c-d757-44c6-8637-025a68b7eb62', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-12T09:07:18.496Z'),
  ('473c2f1c-40dd-4c8e-87e1-83928819dbaa', '9160769c-d757-44c6-8637-025a68b7eb62', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 2, '2026-06-14T09:07:18.496Z'),
  ('4a3c33d5-c6c9-4705-8730-abb301105aad', '9160769c-d757-44c6-8637-025a68b7eb62', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'b3e9387d-78ff-4ef7-834e-9b9762ce8b77', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', 'passed', '{}'::text[], 35, 2, '2026-06-20T09:07:18.496Z'),
  ('493c3242-4cb5-417c-8589-733e95f173be', '9160769c-d757-44c6-8637-025a68b7eb62', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', 'b2e936ea-feeb-496e-8c02-7f84b1d48058', 'let number = 7;

// اكتب حلقتك هنا
for (  ) {

}
', 'in_progress', ARRAY['c-7-1']::text[], 0, 5, '2026-06-24T09:07:18.496Z'),
  ('443c2a63-d2a1-4bf3-8696-2de7016dd365', '9160769c-d757-44c6-8637-025a68b7eb62', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 'a5e92273-84d7-43e5-813e-31962ac03658', '// 1. الرقم السري
let secret =

// 2. الدالة
function checkGuess(guess) {

}

// 3. جرّب اللعبة
', 'passed', '{}'::text[], 50, 1, '2026-06-28T09:07:18.496Z'),
  ('732eb4eb-895c-47d9-858d-8ccefc8b7cc4', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 3, '2026-06-11T09:07:18.496Z'),
  ('722eb358-0f48-4250-8d66-2108817745a8', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 2, '2026-06-16T09:07:18.496Z'),
  ('752eb811-9534-4cc7-81fe-51b2a0a6314d', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'b3e9387d-78ff-4ef7-834e-9b9762ce8b77', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', 'in_progress', ARRAY['c-6-1', 'c-6-5']::text[], 0, 2, '2026-06-20T09:07:18.496Z'),
  ('742eb67e-1b20-473e-8f0e-91408f4eddbc', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '1c1bbc72-86f2-4cfc-8651-60f72a30e096', 'b2e936ea-feeb-496e-8c02-7f84b1d48058', 'let number = 7;

// اكتب حلقتك هنا
for (  ) {

}
', 'in_progress', ARRAY['c-7-1', 'c-7-5']::text[], 0, 3, '2026-06-22T09:07:18.496Z'),
  ('772ebb37-a10b-41b5-829d-ab57e183aace', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 'a5e92273-84d7-43e5-813e-31962ac03658', '// 1. الرقم السري
let secret =

// 2. الدالة
function checkGuess(guess) {

}

// 3. جرّب اللعبة
', 'passed', '{}'::text[], 50, 2, '2026-06-26T09:07:18.496Z'),
  ('d6eb1e9c-9bed-4c80-8d06-221c72d85b1c', '936079c2-e32f-49b4-804f-7076768f8376', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'in_progress', ARRAY['c-3-1', 'c-3-5']::text[], 0, 3, '2026-06-11T09:07:18.496Z'),
  ('d7eb202f-21d9-46f7-89cd-d928f9c42726', '936079c2-e32f-49b4-804f-7076768f8376', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 2, '2026-06-14T09:07:18.496Z'),
  ('d8eb21c2-a7c4-416e-8f2f-f0ac80aff330', '936079c2-e32f-49b4-804f-7076768f8376', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'b3e9387d-78ff-4ef7-834e-9b9762ce8b77', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', 'passed', '{}'::text[], 35, 3, '2026-06-18T09:07:18.496Z'),
  ('d2eb1850-b39c-465c-8177-7e0c86877eac', '936079c2-e32f-49b4-804f-7076768f8376', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 'a5e92273-84d7-43e5-813e-31962ac03658', '// 1. الرقم السري
let secret =

// 2. الدالة
function checkGuess(guess) {

}

// 3. جرّب اللعبة
', 'in_progress', ARRAY['c-8-1', 'c-8-5']::text[], 0, 4, '2026-06-26T09:07:18.496Z'),
  ('a613bbdd-ae7d-4127-886e-0afa54916d04', '94607b55-691a-442b-8285-5082fd7b4f80', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 3, '2026-06-12T09:07:18.496Z'),
  ('a513ba4a-3469-4b9e-86e8-53e2cd97d35e', '94607b55-691a-442b-8285-5082fd7b4f80', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 1, '2026-06-14T09:07:18.496Z'),
  ('a413b8b7-ba55-4615-8e46-fea25e68fecc', '94607b55-691a-442b-8285-5082fd7b4f80', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'b3e9387d-78ff-4ef7-834e-9b9762ce8b77', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', 'in_progress', ARRAY['c-6-1']::text[], 0, 2, '2026-06-20T09:07:18.496Z'),
  ('a213b591-c62c-4b03-843f-6e9268409094', '94607b55-691a-442b-8285-5082fd7b4f80', '1f1bc12b-0cde-4773-83c5-d6582bf9d89e', 'a5e92273-84d7-43e5-813e-31962ac03658', '// 1. الرقم السري
let secret =

// 2. الدالة
function checkGuess(guess) {

}

// 3. جرّب اللعبة
', 'passed', '{}'::text[], 50, 3, '2026-06-26T09:07:18.496Z'),
  ('a013b26b-d204-4ff1-8217-dd9a7218225c', '94607b55-691a-442b-8285-5082fd7b4f80', 'fd9b1490-b34e-438e-8ed5-971eb0e9981e', '7b124858-e5e3-408c-8610-e672c60f618e', '<h1>طلبي الممتاز</h1>

<ul>
  <li>السياق: ...</li>
  <li>المهمة: ...</li>
  <li>الشكل: ...</li>
  <li>القيود: ...</li>
</ul>

<p>الطلب الكامل: ...</p>
', 'passed', '{}'::text[], 30, 1, '2026-07-04T09:07:18.496Z'),
  ('f8f61176-c10e-45ce-89f8-34b8ba043744', '8d607050-ef06-4ea2-8266-eef27c670ef2', '181bb626-6f43-4320-8758-9506875ed946', 'aee9309e-e73c-4f92-89d5-2f0c96255030', '<h1>...</h1>
<p>...</p>

<h2>...</h2>
<ul>
  <li>...</li>
</ul>
', 'passed', '{}'::text[], 30, 1, '2026-06-12T09:07:18.496Z'),
  ('f9f61309-46f9-4045-840f-01cb440f0034', '8d607050-ef06-4ea2-8266-eef27c670ef2', '1a1bb94c-7b1a-480e-8101-01429536715a', 'b0e933c4-f313-4480-83fa-8744a3fce844', '// أنشئ متغيّراتك هنا
let name = "";


// اطبعها هنا
', 'passed', '{}'::text[], 30, 3, '2026-06-14T09:07:18.496Z'),
  ('f6f60e50-cce5-4abc-8a13-b4ecc3dbc90c', '8d607050-ef06-4ea2-8266-eef27c670ef2', '1d1bbe05-0106-4285-8c1d-3c801e22408a', 'b3e9387d-78ff-4ef7-834e-9b9762ce8b77', 'let score = 82;

// اكتب الشروط هنا
if (  ) {

}
', 'passed', '{}'::text[], 35, 3, '2026-06-20T09:07:18.496Z')
on conflict (student_id, lesson_id) do nothing;

-- ── Quiz attempts ──────────────────────────────────────────────────────────
insert into quiz_attempts (id, quiz_id, student_id, answers, score, max_score, submitted_at) values
  ('6843328f-91ae-4b73-8612-7604f9f1ee02', '173b252f-f2db-49ab-81a1-f137c0a16eed', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '{}'::jsonb, 20, 30, '2026-06-12T09:07:18.496Z'),
  ('674330fc-179a-45ea-80d9-b5167eddb6e6', '183b26c2-78c7-4422-80fc-b2e09102bae4', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '{}'::jsonb, 20, 30, '2026-06-16T09:07:18.496Z'),
  ('6a4335b5-9d86-4061-883a-9a2c07c98616', '193b2855-feb3-4e99-8187-7893417ee86e', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '{}'::jsonb, 30, 30, '2026-06-20T09:07:18.496Z'),
  ('69433422-2372-4ad8-8a31-2efa8cb54efa', '123b1d50-849f-4910-8695-bcbc096da466', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '{}'::jsonb, 20, 30, '2026-06-24T09:07:18.496Z'),
  ('4c1151b3-2a2a-4a91-863b-ab22763c4c44', '183b26c2-78c7-4422-80fc-b2e09102bae4', '37f94044-3b27-4cba-8cde-fcfe7320fcfe', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('4d115346-b016-4508-82f8-69b2fd28184e', '193b2855-feb3-4e99-8187-7893417ee86e', '37f94044-3b27-4cba-8cde-fcfe7320fcfe', '{}'::jsonb, 20, 30, '2026-06-20T09:07:18.496Z'),
  ('4e1154d9-3602-4f7f-8813-dba68413e458', '123b1d50-849f-4910-8695-bcbc096da466', '37f94044-3b27-4cba-8cde-fcfe7320fcfe', '{}'::jsonb, 30, 30, '2026-06-24T09:07:18.496Z'),
  ('99eb0501-b6cf-44c1-8f24-a1c050baa9c2', '173b252f-f2db-49ab-81a1-f137c0a16eed', '38f941d7-c113-4731-8615-391afa0cc908', '{}'::jsonb, 30, 30, '2026-06-12T09:07:18.496Z'),
  ('96eb0048-4893-4426-8218-7fb92df7e046', '123b1d50-849f-4910-8695-bcbc096da466', '38f941d7-c113-4731-8615-391afa0cc908', '{}'::jsonb, 30, 30, '2026-06-24T09:07:18.496Z'),
  ('8cccc37a-c960-4968-85ac-da12562cdce2', '173b252f-f2db-49ab-81a1-f137c0a16eed', '35f93d1e-46ff-41a8-8306-6cb67cf88ec6', '{}'::jsonb, 30, 30, '2026-06-12T09:07:18.496Z'),
  ('8dccc50d-4f4b-43df-83d7-8d92edd18a8e', '183b26c2-78c7-4422-80fc-b2e09102bae4', '35f93d1e-46ff-41a8-8306-6cb67cf88ec6', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('8accc054-d537-4e56-8ffb-6e0260046eaa', '193b2855-feb3-4e99-8187-7893417ee86e', '35f93d1e-46ff-41a8-8306-6cb67cf88ec6', '{}'::jsonb, 20, 30, '2026-06-20T09:07:18.496Z'),
  ('bbf5f7db-dbf0-4e0f-8005-79d497e685ea', '173b252f-f2db-49ab-81a1-f137c0a16eed', '36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', '{}'::jsonb, 20, 30, '2026-06-12T09:07:18.496Z'),
  ('baf5f648-61dc-4886-824d-651321cd24ec', '183b26c2-78c7-4422-80fc-b2e09102bae4', '36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', '{}'::jsonb, 20, 30, '2026-06-16T09:07:18.496Z'),
  ('bcf5f96e-6db3-4d74-82eb-9ebe62aa9e6e', '123b1d50-849f-4910-8695-bcbc096da466', '36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', '{}'::jsonb, 20, 30, '2026-06-24T09:07:18.496Z'),
  ('a0b1999f-746c-4d2d-82b2-2ab4e151e66c', '183b26c2-78c7-4422-80fc-b2e09102bae4', '33f939f8-52d6-4696-812f-df6e86d0208e', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('a2b19cc5-8044-421b-82f5-fede22f5fee0', '123b1d50-849f-4910-8695-bcbc096da466', '33f939f8-52d6-4696-812f-df6e86d0208e', '{}'::jsonb, 30, 30, '2026-06-24T09:07:18.496Z'),
  ('eedafecd-0111-475d-8103-47670efec762', '173b252f-f2db-49ab-81a1-f137c0a16eed', '34f93b8b-d8c2-410d-813c-4757a0dbbec9', '{}'::jsonb, 30, 30, '2026-06-12T09:07:18.496Z'),
  ('ebdafa14-92d4-46c2-890e-2cd67eafd0d6', '123b1d50-849f-4910-8695-bcbc096da466', '34f93b8b-d8c2-410d-813c-4757a0dbbec9', '{}'::jsonb, 20, 30, '2026-06-24T09:07:18.496Z'),
  ('3f1ded80-1f79-40f2-8064-6d725e976e72', '193b2855-feb3-4e99-8187-7893417ee86e', '31f936d2-5eae-4b84-8f57-4d5690a7b256', '{}'::jsonb, 20, 30, '2026-06-20T09:07:18.496Z'),
  ('401def13-a565-4b69-81a8-75b86e5833a7', '123b1d50-849f-4910-8695-bcbc096da466', '31f936d2-5eae-4b84-8f57-4d5690a7b256', '{}'::jsonb, 30, 30, '2026-06-24T09:07:18.496Z'),
  ('8f9707b4-ac1e-4b22-8389-2c963bb532d6', '183b26c2-78c7-4422-80fc-b2e09102bae4', '32f93865-e49a-45fb-8299-c826217937e6', '{}'::jsonb, 20, 30, '2026-06-16T09:07:18.496Z'),
  ('91970ada-b7f5-4010-8662-caca498ccaea', '123b1d50-849f-4910-8695-bcbc096da466', '32f93865-e49a-45fb-8299-c826217937e6', '{}'::jsonb, 20, 30, '2026-06-24T09:07:18.496Z'),
  ('8c9702fb-3de1-4a87-84e8-97784ca788d8', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', '32f93865-e49a-45fb-8299-c826217937e6', '{}'::jsonb, 20, 30, '2026-06-28T09:07:18.496Z'),
  ('8b970168-c3cd-44fe-885a-55964f645666', '143b2076-9076-4dfe-87bb-26278a4b1de7', '32f93865-e49a-45fb-8299-c826217937e6', '{}'::jsonb, 10, 30, '2026-07-02T09:07:18.496Z'),
  ('7502f92b-beae-4fc9-8345-3991e33b198f', '183b26c2-78c7-4422-80fc-b2e09102bae4', 'a3674eb7-dabd-4175-89da-3fc27e24c02c', '{}'::jsonb, 20, 30, '2026-06-16T09:07:18.496Z'),
  ('7602fabe-449a-4a40-8298-90feba9d64fe', '193b2855-feb3-4e99-8187-7893417ee86e', 'a3674eb7-dabd-4175-89da-3fc27e24c02c', '{}'::jsonb, 30, 30, '2026-06-20T09:07:18.496Z'),
  ('92bc6b6d-c336-44df-818a-9fb255f3604c', '183b26c2-78c7-4422-80fc-b2e09102bae4', 'a2674d24-60a9-4bec-83d3-189380310891', '{}'::jsonb, 20, 30, '2026-06-16T09:07:18.496Z'),
  ('8dbc638e-54fa-4444-826b-9c836e2b6b7d', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', 'a2674d24-60a9-4bec-83d3-189380310891', '{}'::jsonb, 30, 30, '2026-06-28T09:07:18.496Z'),
  ('9ddaa9ce-d5c7-4986-881d-c04873a21354', '183b26c2-78c7-4422-80fc-b2e09102bae4', 'a56751dd-e695-4663-83f2-57be8bfc5840', '{}'::jsonb, 20, 30, '2026-06-16T09:07:18.496Z'),
  ('cec2f880-626c-43b6-8535-114ca312f0c3', '173b252f-f2db-49ab-81a1-f137c0a16eed', 'a467504a-6c80-40da-8371-87f7010e8212', '{}'::jsonb, 30, 30, '2026-06-12T09:07:18.496Z'),
  ('cfc2fa13-e857-4e2d-8795-243eb81ad840', '183b26c2-78c7-4422-80fc-b2e09102bae4', 'a467504a-6c80-40da-8371-87f7010e8212', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('d0c2fba6-6e43-48a4-8417-eacfe3f06a44', '193b2855-feb3-4e99-8187-7893417ee86e', 'a467504a-6c80-40da-8371-87f7010e8212', '{}'::jsonb, 20, 30, '2026-06-20T09:07:18.496Z'),
  ('d2c2fecc-7a1b-4d92-8572-63ca24cde3c5', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', 'a467504a-6c80-40da-8371-87f7010e8212', '{}'::jsonb, 30, 30, '2026-06-28T09:07:18.496Z'),
  ('6bf5a46f-74fc-485d-8f09-2c32e0f22ccc', '173b252f-f2db-49ab-81a1-f137c0a16eed', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '{}'::jsonb, 20, 30, '2026-06-12T09:07:18.496Z'),
  ('6af5a2dc-fae8-42d4-86fe-20ff865ddf5b', '183b26c2-78c7-4422-80fc-b2e09102bae4', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('67f59e23-8cab-4239-814a-1d3e6f4a1505', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '{}'::jsonb, 20, 30, '2026-06-28T09:07:18.496Z'),
  ('460d9706-878c-4d04-83e7-e95fecd9a940', '173b252f-f2db-49ab-81a1-f137c0a16eed', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '{}'::jsonb, 30, 30, '2026-06-12T09:07:18.496Z'),
  ('470d9899-0d78-477b-8a75-5fe254866014', '183b26c2-78c7-4422-80fc-b2e09102bae4', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '{}'::jsonb, 10, 30, '2026-06-16T09:07:18.496Z'),
  ('440d93e0-9364-41f2-8289-6fdeed77225d', '193b2855-feb3-4e99-8187-7893417ee86e', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '{}'::jsonb, 20, 30, '2026-06-20T09:07:18.496Z'),
  ('450d9573-1950-4c69-8c5d-c91a5e5df1dc', '123b1d50-849f-4910-8695-bcbc096da466', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '{}'::jsonb, 20, 30, '2026-06-24T09:07:18.496Z'),
  ('f18d6f1a-2009-4c22-82e7-bacc81196ab3', '183b26c2-78c7-4422-80fc-b2e09102bae4', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '{}'::jsonb, 20, 30, '2026-06-16T09:07:18.496Z'),
  ('ee8d6a61-b1cc-4b87-8f41-f1e6a05a05e8', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '{}'::jsonb, 20, 30, '2026-06-28T09:07:18.496Z'),
  ('a36409ec-acad-4652-8fc9-efbe5011f03e', '193b2855-feb3-4e99-8187-7893417ee86e', 'a06749fe-842f-4ab6-8448-b348249744b4', '{}'::jsonb, 20, 30, '2026-06-12T09:07:18.496Z'),
  ('a4640b7f-3299-40c9-8690-2444ad6fdbc4', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', 'a06749fe-842f-4ab6-8448-b348249744b4', '{}'::jsonb, 20, 30, '2026-06-16T09:07:18.496Z'),
  ('9f6403a0-c45d-402e-8b39-138e63c113ce', '1e3b3034-9c4e-42ec-87d8-a9d28ba89832', 'a06749fe-842f-4ab6-8448-b348249744b4', '{}'::jsonb, 20, 30, '2026-06-28T09:07:18.496Z'),
  ('a0640533-4a48-4aa5-815d-3206aeaacdfd', '1f3b31c7-223a-4d63-8d01-2ca441754f2a', 'a06749fe-842f-4ab6-8448-b348249744b4', '{}'::jsonb, 30, 30, '2026-07-02T09:07:18.496Z'),
  ('a16406c6-d034-451c-8150-a3da7198abe2', 'b11b6fcd-647a-42cd-82a9-e33001596129', 'a06749fe-842f-4ab6-8448-b348249744b4', '{}'::jsonb, 30, 30, '2026-07-06T09:07:18.496Z'),
  ('c0e59e3b-bf3e-4af9-8fdb-c4c28023f934', '193b2855-feb3-4e99-8187-7893417ee86e', '9b67421f-0a1b-452d-86e8-378cea583074', '{}'::jsonb, 10, 30, '2026-06-12T09:07:18.496Z'),
  ('bfe59ca8-452a-4570-8530-4628050fc218', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', '9b67421f-0a1b-452d-86e8-378cea583074', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('c2e5a161-cb15-4fe7-89f0-4e868dfb9148', '143b2076-9076-4dfe-87bb-26278a4b1de7', '9b67421f-0a1b-452d-86e8-378cea583074', '{}'::jsonb, 30, 30, '2026-06-20T09:07:18.496Z'),
  ('c1e59fce-5101-4a5e-86f1-bda7012e75a2', '153b2209-1662-4875-8359-aa7c2b9daa7e', '9b67421f-0a1b-452d-86e8-378cea583074', '{}'::jsonb, 30, 30, '2026-06-24T09:07:18.496Z'),
  ('c6e5a7ad-e2c5-49c3-8420-be6ea9aac170', 'b11b6fcd-647a-42cd-82a9-e33001596129', '9b67421f-0a1b-452d-86e8-378cea583074', '{}'::jsonb, 20, 30, '2026-07-06T09:07:18.496Z'),
  ('99c05c52-d1ce-4fa0-880e-93f26b8f2bf2', '193b2855-feb3-4e99-8187-7893417ee86e', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '{}'::jsonb, 30, 30, '2026-06-12T09:07:18.496Z'),
  ('9ac05de5-57ba-4a17-8328-5380ef27af7f', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('97c0592c-dda6-448e-8a66-3da27566bdba', '143b2076-9076-4dfe-87bb-26278a4b1de7', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '{}'::jsonb, 10, 30, '2026-06-20T09:07:18.496Z'),
  ('95c05606-e97d-497c-8cbd-af7a7f3e4f82', '1e3b3034-9c4e-42ec-87d8-a9d28ba89832', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '{}'::jsonb, 30, 30, '2026-06-28T09:07:18.496Z'),
  ('96c05799-6f69-43f3-8656-6b96062a1b8c', '1f3b31c7-223a-4d63-8d01-2ca441754f2a', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '{}'::jsonb, 30, 30, '2026-07-02T09:07:18.496Z'),
  ('a5de9c46-6a4b-4ebe-8306-a6d081029ab0', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', '9160769c-d757-44c6-8637-025a68b7eb62', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('a4de9ab3-f036-4935-84e8-4386951573e8', '143b2076-9076-4dfe-87bb-26278a4b1de7', '9160769c-d757-44c6-8637-025a68b7eb62', '{}'::jsonb, 30, 30, '2026-06-20T09:07:18.496Z'),
  ('a3de9920-7622-43ac-82a0-3c5741a013cc', '153b2209-1662-4875-8359-aa7c2b9daa7e', '9160769c-d757-44c6-8637-025a68b7eb62', '{}'::jsonb, 10, 30, '2026-06-24T09:07:18.496Z'),
  ('a8dea0ff-07e6-4311-850c-75c12b0c4a41', 'b11b6fcd-647a-42cd-82a9-e33001596129', '9160769c-d757-44c6-8637-025a68b7eb62', '{}'::jsonb, 30, 30, '2026-07-06T09:07:18.496Z'),
  ('2f9ff749-b2ca-4a09-862a-a22c0e26a215', '193b2855-feb3-4e99-8187-7893417ee86e', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '{}'::jsonb, 20, 30, '2026-06-12T09:07:18.496Z'),
  ('2d9ff423-bea1-4ef7-86cc-1b52cec41b31', '143b2076-9076-4dfe-87bb-26278a4b1de7', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '{}'::jsonb, 30, 30, '2026-06-20T09:07:18.496Z'),
  ('2c9ff290-448d-496e-8812-7bfe712d7bfe', '153b2209-1662-4875-8359-aa7c2b9daa7e', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '{}'::jsonb, 20, 30, '2026-06-24T09:07:18.496Z'),
  ('339ffd95-ca79-43e5-8619-5190fe19517a', '1e3b3034-9c4e-42ec-87d8-a9d28ba89832', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '{}'::jsonb, 30, 30, '2026-06-28T09:07:18.496Z'),
  ('a3205002-c55a-4eb0-867a-ceb2687aeeb2', '193b2855-feb3-4e99-8187-7893417ee86e', '936079c2-e32f-49b4-804f-7076768f8376', '{}'::jsonb, 20, 30, '2026-06-12T09:07:18.496Z'),
  ('a4205195-4b46-4927-8109-9c74eef66bab', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', '936079c2-e32f-49b4-804f-7076768f8376', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('a1204cdc-d132-439e-8012-7f427252807a', '143b2076-9076-4dfe-87bb-26278a4b1de7', '936079c2-e32f-49b4-804f-7076768f8376', '{}'::jsonb, 10, 30, '2026-06-20T09:07:18.496Z'),
  ('a2204e6f-571d-4e15-8ac2-4f86f93e4c84', '153b2209-1662-4875-8359-aa7c2b9daa7e', '936079c2-e32f-49b4-804f-7076768f8376', '{}'::jsonb, 30, 30, '2026-06-24T09:07:18.496Z'),
  ('a0204b49-62f5-4303-83d2-a27b60315de4', '1f3b31c7-223a-4d63-8d01-2ca441754f2a', '936079c2-e32f-49b4-804f-7076768f8376', '{}'::jsonb, 30, 30, '2026-07-02T09:07:18.496Z'),
  ('9d204690-e8e1-4d7a-85c1-1bea8601a40a', 'b11b6fcd-647a-42cd-82a9-e33001596129', '936079c2-e32f-49b4-804f-7076768f8376', '{}'::jsonb, 30, 30, '2026-07-06T09:07:18.496Z'),
  ('1da8a557-d7eb-4357-835b-c4a00f593b8a', '193b2855-feb3-4e99-8187-7893417ee86e', '94607b55-691a-442b-8285-5082fd7b4f80', '{}'::jsonb, 30, 30, '2026-06-12T09:07:18.496Z'),
  ('1ca8a3c4-5dd6-4dce-817e-7e0a7a7f8192', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', '94607b55-691a-442b-8285-5082fd7b4f80', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('0076c2e8-ea7b-47fe-815f-2baeaeaf24ae', '193b2855-feb3-4e99-8187-7893417ee86e', '8d607050-ef06-4ea2-8266-eef27c670ef2', '{}'::jsonb, 30, 30, '2026-06-12T09:07:18.496Z'),
  ('0176c47b-7067-4275-8111-960e71de16f0', '133b1ee3-0a8a-4387-89b1-ed641dc6126a', '8d607050-ef06-4ea2-8266-eef27c670ef2', '{}'::jsonb, 30, 30, '2026-06-16T09:07:18.496Z'),
  ('0276c60e-f653-4cec-8bda-251ef8c9e2fa', '143b2076-9076-4dfe-87bb-26278a4b1de7', '8d607050-ef06-4ea2-8266-eef27c670ef2', '{}'::jsonb, 30, 30, '2026-06-20T09:07:18.496Z'),
  ('0476c934-022a-41da-865c-78ee06a17b0e', '1e3b3034-9c4e-42ec-87d8-a9d28ba89832', '8d607050-ef06-4ea2-8266-eef27c670ef2', '{}'::jsonb, 10, 30, '2026-06-28T09:07:18.496Z'),
  ('0576cac7-8816-4c51-8729-f496a8d8d471', '1f3b31c7-223a-4d63-8d01-2ca441754f2a', '8d607050-ef06-4ea2-8266-eef27c670ef2', '{}'::jsonb, 10, 30, '2026-07-02T09:07:18.496Z'),
  ('0676cc5a-0e02-46c8-8874-8a9214791322', 'b11b6fcd-647a-42cd-82a9-e33001596129', '8d607050-ef06-4ea2-8266-eef27c670ef2', '{}'::jsonb, 10, 30, '2026-07-06T09:07:18.496Z')
on conflict (id) do nothing;

-- ── Competitions ───────────────────────────────────────────────────────────
insert into competitions (id, school_id, created_by, title_ar, title_en, description_ar, description_en, language, starter_code, checks, starts_at, ends_at, base_points, status) values
  ('f29e3a74-fa29-420e-88b7-d87aecc81c82', '060ad0e3-e11d-494d-818e-81652e7280a3', '8e26b989-bb51-49c5-8577-704c4978834e', 'تحدي البطاقة الأجمل', 'The Prettiest Card Challenge', 'صمّم بطاقة تعريف بمدرستك باستخدام HTML و CSS. البطاقة يجب أن تحتوي عنواناً، فقرة، ولوناً للخلفية.

الأسرع في التسليم يحصل على نقاط أعلى — لكن الحل يجب أن يجتاز كل الشروط أولاً!', 'Design a card for your school using HTML and CSS. It must have a heading, a paragraph, and a background colour.

Submitting sooner earns more points — but your solution has to pass every requirement first!', 'html', '<style>
  /* نسّق بطاقتك هنا */

</style>

<h1>...</h1>
<p>...</p>
', '[{"id":"cc-1-1","kind":"regex","pattern":"<h1>\\s*[^\\s.<][\\s\\S]*?</h1>","label_ar":"عنوان <h1> غير فارغ","label_en":"A non-empty <h1>","hint_ar":"أضف عنواناً للبطاقة بين <h1> و </h1>.","hint_en":"Add a card title between <h1> and </h1>."},{"id":"cc-1-2","kind":"regex","pattern":"<p>\\s*[^\\s.<][\\s\\S]*?</p>","label_ar":"فقرة <p> غير فارغة","label_en":"A non-empty <p>","hint_ar":"أضف فقرة تعرّف بمدرستك.","hint_en":"Add a paragraph describing your school."},{"id":"cc-1-3","kind":"regex","pattern":"background(-color)?\\s*:\\s*\\S+","label_ar":"لون خلفية","label_en":"A background colour","hint_ar":"استخدم background-color داخل وسم <style>.","hint_en":"Use background-color inside the <style> tag."},{"id":"cc-1-4","kind":"regex","pattern":"color\\s*:\\s*\\S+","label_ar":"لون نص","label_en":"A text colour","hint_ar":"لوّن النص باستخدام الخاصية color.","hint_en":"Colour the text using the color property."}]'::jsonb, '2026-07-18T09:07:18.496Z', '2026-07-23T09:07:18.496Z', 100, 'active'),
  ('f59e3f2d-8015-4c85-858b-93a875b3ebb2', '060ad0e3-e11d-494d-818e-81652e7280a3', '7fa2363a-15e0-46d0-8a42-70ea95827d0a', 'سباق الحلقات', 'The Loop Race', 'اكتب برنامجاً يطبع الأرقام الزوجية من 2 إلى 20 باستخدام حلقة for.

تلميح: الرقم الزوجي هو الذي باقي قسمته على 2 يساوي صفراً.', 'Write a program that prints the even numbers from 2 to 20 using a for loop.

Hint: an even number is one whose remainder when divided by 2 is zero.', 'javascript', '// اطبع الأرقام الزوجية من 2 إلى 20

', '[{"id":"cc-2-1","kind":"regex","pattern":"for\\s*\\([^)]*;[^)]*;[^)]*\\)","label_ar":"حلقة for كاملة","label_en":"A complete for loop","hint_ar":"الحلقة تحتاج ثلاثة أجزاء: البداية، الشرط، والتقدّم.","hint_en":"The loop needs three parts: start, condition, and step."},{"id":"cc-2-2","kind":"contains","pattern":"console.log","label_ar":"طباعة داخل الحلقة","label_en":"Prints inside the loop","hint_ar":"استخدم console.log لطباعة كل رقم.","hint_en":"Use console.log to print each number."},{"id":"cc-2-3","kind":"regex","pattern":"(%\\s*2|\\+=\\s*2|i\\s*\\*\\s*2)","label_ar":"منطق يختار الأرقام الزوجية","label_en":"Logic that selects even numbers","hint_ar":"إما أن تزيد العدّاد بمقدار 2، أو تستخدم % 2 === 0 لفحص الزوجية.","hint_en":"Either step the counter by 2, or test evenness with % 2 === 0."}]'::jsonb, '2026-07-22T09:07:18.496Z', '2026-07-29T09:07:18.496Z', 120, 'upcoming'),
  ('f49e3d9a-0601-46fc-8d60-b49afa9fb496', '060ad0e3-e11d-494d-818e-81652e7280a3', '8e26b989-bb51-49c5-8577-704c4978834e', 'مسابقة أول صفحة ويب', 'First Web Page Contest', 'مسابقة الشهر الماضي: أنشئ صفحة تعريف بنفسك.', 'Last month''s contest: build a page introducing yourself.', 'html', '<h1>...</h1>
', '[{"id":"cc-3-1","kind":"regex","pattern":"<h1>\\s*[^\\s.<][\\s\\S]*?</h1>","label_ar":"عنوان <h1>","label_en":"An <h1> heading","hint_ar":"أضف عنواناً.","hint_en":"Add a heading."}]'::jsonb, '2026-06-30T09:07:18.496Z', '2026-07-07T09:07:18.496Z', 80, 'ended')
on conflict (id) do update set ends_at = excluded.ends_at, status = excluded.status;

-- ── Competition entries ────────────────────────────────────────────────────
insert into competition_entries (id, competition_id, student_id, code, points, passed, submitted_at, joined_at) values
  ('4fc15faf-0078-457b-8fb9-ead4503a152a', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '<h1>مدرستي</h1>', 0, false, '2026-07-18T17:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('4ec15e1c-8664-4ff2-8375-ade12d525de0', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '37f94044-3b27-4cba-8cde-fcfe7320fcfe', '<h1>مدرستي</h1>', 87, true, '2026-07-18T22:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('51c162d5-0c50-4a69-8d91-28bc5e11ad3e', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '38f941d7-c113-4731-8615-391afa0cc908', '<h1>مدرستي</h1>', 92, true, '2026-07-18T17:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('4bc15963-1827-4f57-83e6-863463e938ba', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', '<h1>مدرستي</h1>', 0, false, '2026-07-18T15:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('4cc15af6-a9eb-4ebc-81ad-59bb6f6ac99b', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '31f936d2-5eae-4b84-8f57-4d5690a7b256', '<h1>مدرستي</h1>', 74, true, '2026-07-19T11:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('56c16ab4-b5c2-43aa-81cf-c46e20c843e5', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', 'a3674eb7-dabd-4175-89da-3fc27e24c02c', '<h1>مدرستي</h1>', 0, false, '2026-07-19T00:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('26673f44-0f08-43ce-896f-5c8a356fa312', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', 'a2674d24-60a9-4bec-83d3-189380310891', '<h1>مدرستي</h1>', 80, true, '2026-07-19T05:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('276740d7-94f4-4e45-84c6-c916ebc5b6f1', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', 'a56751dd-e695-4663-83f2-57be8bfc5840', '<h1>مدرستي</h1>', 71, true, '2026-07-19T14:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('2867426a-1adf-48bc-82b8-bad643473b26', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', 'a467504a-6c80-40da-8371-87f7010e8212', '<h1>مدرستي</h1>', 0, false, '2026-07-19T13:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('296743fd-a0cb-4333-8765-37f32ca33073', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '<h1>مدرستي</h1>', 95, true, '2026-07-18T14:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('226738f8-26b7-4daa-84d0-b552491ec6a2', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '9e6746d8-7858-45c8-819c-0dcf016bfaca', '<h1>مدرستي</h1>', 0, false, '2026-07-19T09:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('23673a8b-aca3-4821-8703-b9d56d00a92a', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '<h1>مدرستي</h1>', 74, true, '2026-07-19T11:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('1e6732ac-3e66-4786-8001-852a5ccdea32', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '<h1>مدرستي</h1>', 69, true, '2026-07-19T16:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('1f67343f-c452-41fd-824c-a4a3ee3b9b63', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '9160769c-d757-44c6-8637-025a68b7eb62', '<h1>مدرستي</h1>', 99, true, '2026-07-18T10:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('986eae7f-0ba2-471f-86c3-336a0a411159', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '9260782f-5d43-4f3d-830d-cb8eeefa3b76', '<h1>مدرستي</h1>', 92, true, '2026-07-18T17:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('976eacec-918e-4196-86e0-9d7a28fcde82', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '936079c2-e32f-49b4-804f-7076768f8376', '<h1>مدرستي</h1>', 65, true, '2026-07-19T20:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('996eb012-9d65-4684-840b-769636d47696', 'f29e3a74-fa29-420e-88b7-d87aecc81c82', '8d607050-ef06-4ea2-8266-eef27c670ef2', '<h1>مدرستي</h1>', 86, true, '2026-07-18T23:07:18.496Z', '2026-07-18T09:07:18.496Z'),
  ('82a666a1-2599-4ec9-858c-00798a840056', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', '32f93865-e49a-45fb-8299-c826217937e6', '<h1>صفحتي</h1>', 79, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('81a6650e-ab85-4940-8a23-0c4e2d2bce4e', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', 'a3674eb7-dabd-4175-89da-3fc27e24c02c', '<h1>صفحتي</h1>', 57, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('80a6637b-3171-43b7-84e2-8af34b217973', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', 'a2674d24-60a9-4bec-83d3-189380310891', '<h1>صفحتي</h1>', 52, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('7fa661e8-b75c-4e2e-8370-5603a3703601', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', 'a56751dd-e695-4663-83f2-57be8bfc5840', '<h1>صفحتي</h1>', 77, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('86a66ced-3d48-48a5-8441-15bb8c3ef359', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', 'a467504a-6c80-40da-8371-87f7010e8212', '<h1>صفحتي</h1>', 56, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('85a66b5a-c334-431c-8692-f84648dafe76', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', '9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', '<h1>صفحتي</h1>', 72, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('83a66834-cf0c-480a-8caa-403e52b2903e', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', 'a1674b91-fe44-403f-8f23-7bae9fab7bd0', '<h1>صفحتي</h1>', 52, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('7aa65a09-54f7-4281-8e51-a888cf9e4c8a', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', 'a06749fe-842f-4ab6-8448-b348249744b4', '<h1>صفحتي</h1>', 79, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('56f1609a-fa06-4310-8530-8fc7650f7c3a', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', '9a67408c-9007-4fa4-8a60-cf282a6ed030', '<h1>صفحتي</h1>', 70, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('57f1622d-7ff2-4d87-8803-4faad7e38fb4', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', '9160769c-d757-44c6-8637-025a68b7eb62', '<h1>صفحتي</h1>', 68, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('55f15f07-8bc9-4275-821c-7628ee1bb217', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', '936079c2-e32f-49b4-804f-7076768f8376', '<h1>صفحتي</h1>', 78, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('52f15a4e-11b5-4cec-8344-d6a264a6e73a', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', '94607b55-691a-442b-8285-5082fd7b4f80', '<h1>صفحتي</h1>', 72, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z'),
  ('53f15be1-97a1-4763-83ba-ff37eeb92b34', 'f49e3d9a-0601-46fc-8d60-b49afa9fb496', '8d607050-ef06-4ea2-8266-eef27c670ef2', '<h1>صفحتي</h1>', 74, true, '2026-07-05T09:07:18.496Z', '2026-07-01T09:07:18.496Z')
on conflict (competition_id, student_id) do nothing;

-- ── Earned badges ──────────────────────────────────────────────────────────
insert into student_badges (student_id, badge_code, earned_at) values
  ('8135772c-1a49-471c-8648-3cfd09b7ebe4', 'html_starter', '2026-06-19T09:07:18.496Z'),
  ('8135772c-1a49-471c-8648-3cfd09b7ebe4', 'css_designer', '2026-06-24T09:07:18.496Z'),
  ('38f941d7-c113-4731-8615-391afa0cc908', 'html_starter', '2026-06-18T09:07:18.496Z'),
  ('38f941d7-c113-4731-8615-391afa0cc908', 'css_designer', '2026-06-22T09:07:18.496Z'),
  ('35f93d1e-46ff-41a8-8306-6cb67cf88ec6', 'html_starter', '2026-06-18T09:07:18.496Z'),
  ('36f93eb1-cceb-4c1f-85ed-dd5203e45ad0', 'html_starter', '2026-06-18T09:07:18.496Z'),
  ('33f939f8-52d6-4696-812f-df6e86d0208e', 'html_starter', '2026-06-18T09:07:18.496Z'),
  ('31f936d2-5eae-4b84-8f57-4d5690a7b256', 'html_starter', '2026-06-20T09:07:18.496Z'),
  ('32f93865-e49a-45fb-8299-c826217937e6', 'css_designer', '2026-06-24T09:07:18.496Z'),
  ('32f93865-e49a-45fb-8299-c826217937e6', 'js_beginner', '2026-06-27T09:07:18.496Z'),
  ('a3674eb7-dabd-4175-89da-3fc27e24c02c', 'html_starter', '2026-06-19T09:07:18.496Z'),
  ('a2674d24-60a9-4bec-83d3-189380310891', 'html_starter', '2026-06-18T09:07:18.496Z'),
  ('a2674d24-60a9-4bec-83d3-189380310891', 'css_designer', '2026-06-23T09:07:18.496Z'),
  ('a56751dd-e695-4663-83f2-57be8bfc5840', 'html_starter', '2026-06-19T09:07:18.496Z'),
  ('a467504a-6c80-40da-8371-87f7010e8212', 'html_starter', '2026-06-19T09:07:18.496Z'),
  ('a467504a-6c80-40da-8371-87f7010e8212', 'css_designer', '2026-06-23T09:07:18.496Z'),
  ('9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', 'css_designer', '2026-06-24T09:07:18.496Z'),
  ('9f67486b-f26c-4b51-8d0b-d33a91d3e3bc', 'js_beginner', '2026-06-27T09:07:18.496Z'),
  ('9e6746d8-7858-45c8-819c-0dcf016bfaca', 'js_beginner', '2026-06-27T09:07:18.496Z'),
  ('a1674b91-fe44-403f-8f23-7bae9fab7bd0', 'html_starter', '2026-06-18T09:07:18.496Z'),
  ('a1674b91-fe44-403f-8f23-7bae9fab7bd0', 'js_beginner', '2026-06-28T09:07:18.496Z'),
  ('a06749fe-842f-4ab6-8448-b348249744b4', 'html_starter', '2026-06-11T09:07:18.496Z'),
  ('a06749fe-842f-4ab6-8448-b348249744b4', 'js_beginner', '2026-06-14T09:07:18.496Z'),
  ('9b67421f-0a1b-452d-86e8-378cea583074', 'html_starter', '2026-06-11T09:07:18.496Z'),
  ('9b67421f-0a1b-452d-86e8-378cea583074', 'js_beginner', '2026-06-14T09:07:18.496Z'),
  ('9b67421f-0a1b-452d-86e8-378cea583074', 'problem_solver', '2026-06-27T09:07:18.496Z'),
  ('9a67408c-9007-4fa4-8a60-cf282a6ed030', 'html_starter', '2026-06-11T09:07:18.496Z'),
  ('9a67408c-9007-4fa4-8a60-cf282a6ed030', 'js_beginner', '2026-06-14T09:07:18.496Z'),
  ('9a67408c-9007-4fa4-8a60-cf282a6ed030', 'problem_solver', '2026-06-28T09:07:18.496Z'),
  ('9160769c-d757-44c6-8637-025a68b7eb62', 'html_starter', '2026-06-12T09:07:18.496Z'),
  ('9160769c-d757-44c6-8637-025a68b7eb62', 'js_beginner', '2026-06-14T09:07:18.496Z'),
  ('9160769c-d757-44c6-8637-025a68b7eb62', 'problem_solver', '2026-06-28T09:07:18.496Z'),
  ('9260782f-5d43-4f3d-830d-cb8eeefa3b76', 'html_starter', '2026-06-11T09:07:18.496Z'),
  ('9260782f-5d43-4f3d-830d-cb8eeefa3b76', 'js_beginner', '2026-06-16T09:07:18.496Z'),
  ('9260782f-5d43-4f3d-830d-cb8eeefa3b76', 'problem_solver', '2026-06-26T09:07:18.496Z'),
  ('936079c2-e32f-49b4-804f-7076768f8376', 'js_beginner', '2026-06-14T09:07:18.496Z'),
  ('94607b55-691a-442b-8285-5082fd7b4f80', 'html_starter', '2026-06-12T09:07:18.496Z'),
  ('94607b55-691a-442b-8285-5082fd7b4f80', 'js_beginner', '2026-06-14T09:07:18.496Z'),
  ('94607b55-691a-442b-8285-5082fd7b4f80', 'problem_solver', '2026-06-26T09:07:18.496Z'),
  ('94607b55-691a-442b-8285-5082fd7b4f80', 'ai_explorer', '2026-07-04T09:07:18.496Z'),
  ('8d607050-ef06-4ea2-8266-eef27c670ef2', 'html_starter', '2026-06-12T09:07:18.496Z'),
  ('8d607050-ef06-4ea2-8266-eef27c670ef2', 'js_beginner', '2026-06-14T09:07:18.496Z')
on conflict do nothing;

-- ── Announcements ──────────────────────────────────────────────────────────
insert into announcements (id, school_id, class_id, author_id, title, body, created_at) values
  ('372066d9-f66d-4789-83eb-22eb02d8e1e6', '060ad0e3-e11d-494d-818e-81652e7280a3', null, '4654a258-7a3c-4020-8c68-6278c0916278', 'انطلاق مسابقة البطاقة الأجمل 🏆', 'بدأت مسابقة هذا الأسبوع! صمّموا بطاقة تعريف بالمدرسة باستخدام HTML و CSS. آخر موعد للتسليم بعد ثلاثة أيام — بالتوفيق للجميع.', '2026-07-18T09:07:18.496Z'),
  ('34206220-7c59-4200-8879-e020b079e420', '060ad0e3-e11d-494d-818e-81652e7280a3', '4689de4f-3d00-4c09-8b89-a246838a5a58', '8e26b989-bb51-49c5-8577-704c4978834e', 'مراجعة درس CSS يوم الأربعاء', 'لاحظت أن عدداً منكم واجه صعوبة في الفاصلة المنقوطة وخاصية background-color. سنراجع الدرس معاً في حصة الأربعاء — أنهوا التمرين قبلها لو سمحتم.', '2026-07-19T09:07:18.496Z'),
  ('352063b3-0245-4c77-8765-2fc43765b02a', '060ad0e3-e11d-494d-818e-81652e7280a3', null, '4654a258-7a3c-4020-8c68-6278c0916278', 'معرض مشاريع نهاية الفصل', 'سيعرض طلاب البرمجة مشاريعهم أمام أولياء الأمور في نهاية الفصل. أفضل ثلاثة مشاريع ستحصل على شهادات تقدير.', '2026-07-14T09:07:18.496Z')
on conflict (id) do update set title = excluded.title, body = excluded.body;

-- ── AI logs ────────────────────────────────────────────────────────────────
-- Every AI interaction is on the record for the teacher. Seeded so the review
-- surface isn't empty when you show it to a principal.
insert into ai_logs (id, school_id, user_id, class_id, feature, prompt, response, created_at) values
  ('5db57477-b7bd-4569-815f-70ee21572f9e', '060ad0e3-e11d-494d-818e-81652e7280a3', '8135772c-1a49-471c-8648-3cfd09b7ebe4', '4689de4f-3d00-4c09-8b89-a246838a5a58', 'hint', 'تمرين: ابنِ صفحة التعريف الخاصة بك — طلب تلميح رقم 1', 'ابدأ بالعنوان: <h1>اسمي ...</h1>. استخدم اسمك الأول فقط.', '2026-07-17T09:07:18.496Z'),
  ('5eb5760a-3da9-4fe0-831c-39ea9c5ec5ea', '060ad0e3-e11d-494d-818e-81652e7280a3', '38f941d7-c113-4731-8615-391afa0cc908', '4689de4f-3d00-4c09-8b89-a246838a5a58', 'hint', 'تمرين: نسّق صفحتك — طلب تلميح رقم 2', 'داخل الأقواس المعقوفة ضع الخصائص. مثال: h1 { color: #2546eb; text-align: center; }', '2026-07-18T09:07:18.496Z'),
  ('5fb5779d-c395-4a57-863d-f9236234a91f', '060ad0e3-e11d-494d-818e-81652e7280a3', '33f939f8-52d6-4696-812f-df6e86d0208e', '4689de4f-3d00-4c09-8b89-a246838a5a58', 'code_explanation', 'اشرح لي هذا الكود: for (let i = 1; i <= 5; i++) { console.log(i); }', 'هذه حلقة تكرار. تبدأ من 1 وتستمر ما دام i أصغر من أو يساوي 5، وفي كل دورة تزيد i بمقدار واحد وتطبع قيمته.', '2026-07-19T09:07:18.496Z'),
  ('58b56c98-4980-44ce-8135-8856a2365166', '060ad0e3-e11d-494d-818e-81652e7280a3', '8e26b989-bb51-49c5-8577-704c4978834e', null, 'quiz_generator', 'ولّد اختباراً من درس: CSS — تنسيق الصفحة', 'تم توليد 3 أسئلة (اختيار من متعدد، صح/خطأ، فهم كود).', '2026-07-19T09:07:18.496Z'),
  ('59b56e2b-cf6c-4f45-8692-63e9229221d7', '060ad0e3-e11d-494d-818e-81652e7280a3', '8e26b989-bb51-49c5-8577-704c4978834e', null, 'lesson_simplifier', 'بسّط درس: JavaScript — الحلقات', 'نسخة مبسّطة بلغة أسهل، مع أمثلة من الحياة اليومية.', '2026-07-16T09:07:18.496Z')
on conflict (id) do nothing;

-- ============================================================================
-- Link the demo logins to their profiles.
--
-- Create the three users in Authentication → Users first. This block then
-- matches them by email and fills in profiles.auth_user_id, which is what every
-- RLS policy resolves through. Re-running it is harmless.
--
-- The student profile's own `email` column stays NULL (the student_privacy
-- CHECK forbids it) — the address lives in auth.users, not in the student's
-- school record. That distinction is the point.
-- ============================================================================

update profiles p set auth_user_id = u.id
from auth.users u
where u.email = 'admin@demo.com' and p.id = '4654a258-7a3c-4020-8c68-6278c0916278';

update profiles p set auth_user_id = u.id
from auth.users u
where u.email = 'teacher@demo.com' and p.id = '8e26b989-bb51-49c5-8577-704c4978834e';

update profiles p set auth_user_id = u.id
from auth.users u
where u.email = 'student@demo.com' and p.id = '8135772c-1a49-471c-8648-3cfd09b7ebe4';

commit;

-- Sanity check — expected: 1 school, 10 lessons, 10 exercises, 30 questions,
-- 27 profiles, 3 classes, 3 competitions.
-- select
--   (select count(*) from schools)        as schools,
--   (select count(*) from lessons)        as lessons,
--   (select count(*) from exercises)      as exercises,
--   (select count(*) from quiz_questions) as questions,
--   (select count(*) from profiles)       as profiles,
--   (select count(*) from classes)        as classes,
--   (select count(*) from competitions)   as competitions;