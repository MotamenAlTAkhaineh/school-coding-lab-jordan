import type { Lesson, Quiz } from "@/types";

/**
 * The Python track — six lessons that pick up where the JavaScript lessons stop
 * (positions 11–16) and take a student from their first `print` to a small data
 * project. Authored Arabic-first, same as the core library.
 *
 * Python-specific teaching debt is paid explicitly here rather than left to the
 * error message: indentation, the colon that opens a block, `input()` handing
 * back text, and `range()` stopping one short. Each of those is both a content
 * beat and an automated check, because they are the four things that actually
 * stall a beginner.
 *
 * Note on checks: nothing is executed. Every check is a text assertion over the
 * student's own source, exactly like the HTML/JS exercises.
 */
export const PYTHON_LESSONS: Lesson[] = [
  // ── 11 ─────────────────────────────────────────────────────────────────────
  {
    id: "lsn-11",
    slug: "python-first-program",
    title_ar: "بايثون: أول برنامج",
    title_en: "Python: Your First Program",
    description_ar: "بايثون لغة تُقرأ كأنها جملة إنجليزية. نكتب أول أمر print ونتعرّف على النصوص.",
    description_en: "Python reads almost like an English sentence. Write your first print and meet strings.",
    difficulty: "beginner",
    grade_level: 7,
    estimated_minutes: 40,
    position: 11,
    icon: "🐍",
    quiz_id: "qz-11",
    steps: [
      {
        id: "st-11-1",
        lesson_id: "lsn-11",
        position: 1,
        type: "content",
        title_ar: "لماذا بايثون؟",
        title_en: "Why Python?",
        body_ar:
          "بايثون لغة برمجة صُمّمت لتكون قريبة من لغة البشر. تعليمة الطباعة فيها تُكتب هكذا:\n\nprint(\"مرحباً\")\n\nهذا كل شيء. لا فاصلة منقوطة في النهاية، ولا أقواس معقوفة { }.\n\nلهذا السبب تُستخدم بايثون في تحليل البيانات، وفي الذكاء الاصطناعي، وفي مواقع الإنترنت. وهي أول لغة تُدرّس في أغلب جامعات العالم اليوم.\n\nإن كنت أنهيت دروس JavaScript، ستلاحظ أن الأفكار نفسها: متغيّرات، شروط، حلقات. ما يتغيّر هو شكل الكتابة فقط.",
        body_en:
          "Python is a programming language designed to sit close to human language. Printing looks like this:\n\nprint(\"Hello\")\n\nThat's the whole line. No semicolon at the end, no curly braces { }.\n\nThat readability is why Python runs data analysis, artificial intelligence, and a large share of the web. It is also the first language taught in most universities today.\n\nIf you finished the JavaScript lessons you'll recognise every idea here: variables, conditions, loops. Only the spelling changes.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-11-2",
        lesson_id: "lsn-11",
        position: 2,
        type: "content",
        title_ar: "النص (String) وعلامات التنصيص",
        title_en: "Strings and quotation marks",
        body_ar:
          "أي حروف نريد طباعتها كما هي، نضعها بين علامتي تنصيص. بايثون تقبل الاثنتين:\n\nprint(\"مرحباً\")\nprint('مرحباً')\n\nالمهم أن تفتح وتغلق بنفس النوع. لو كتبت \"مرحباً' فسيظهر خطأ اسمه SyntaxError.\n\nوإذا نسيت علامتي التنصيص تماماً:\n\nprint(مرحباً)\n\nستظن بايثون أن «مرحباً» اسم متغيّر لا نص، وستشتكي بـ NameError. تذكّر القاعدة: نص = بين تنصيص.\n\nيمكنك طباعة أكثر من قيمة في سطر واحد بفصلها بفاصلة، وبايثون تضع مسافة بينها تلقائياً:\n\nprint(\"صفّي هو\", 7)",
        body_en:
          "Anything we want printed literally goes inside quotation marks. Python accepts either kind:\n\nprint(\"Hello\")\nprint('Hello')\n\nWhat matters is opening and closing with the same one. Write \"Hello' and you get a SyntaxError.\n\nAnd if you drop the quotes entirely:\n\nprint(Hello)\n\nPython assumes Hello is the name of a variable, not text, and raises a NameError. Remember the rule: text lives inside quotes.\n\nYou can print several values on one line by separating them with a comma — Python inserts a space between them for you:\n\nprint(\"My grade is\", 7)",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-11-3",
        lesson_id: "lsn-11",
        position: 3,
        type: "example",
        title_ar: "مثال: بطاقة تعريف مطبوعة",
        title_en: "Example: a printed profile card",
        body_ar:
          "لاحظ السطر الذي يبدأ بعلامة #: هذا تعليق، بايثون تتجاهله تماماً. نكتبه لنشرح لأنفسنا ولزملائنا ماذا يفعل الكود.\n\nولاحظ أيضاً السطر الأخير: قيمتان داخل print مفصولتان بفاصلة.",
        body_en:
          "Notice the line starting with #: that's a comment, and Python ignores it completely. We write comments to explain the code to ourselves and to our classmates.\n\nAlso notice the last line: two values inside one print, separated by a comma.",
        example_code: `# بطاقة تعريف بسيطة
print("=============================")
print("الاسم: ليان")
print("المدرسة: مدرسة الأمير حسن")
print("=============================")

# سطر فارغ يفصل بين الأقسام
print()

# قيمتان في أمر طباعة واحد
print("عدد النقاط:", 120)`,
        example_language: "python",
      },
      {
        id: "st-11-4",
        lesson_id: "lsn-11",
        position: 4,
        type: "exercise",
        title_ar: "دورك الآن",
        title_en: "Your turn",
        body_ar:
          "انتقل إلى التمرين واكتب بطاقتك أنت. استخدم اسمك الأول فقط — لا تكتب اسم عائلتك ولا عنوانك ولا رقم هاتفك، تماماً كما تعلّمنا في درس الاستخدام الآمن.",
        body_en:
          "Move on to the exercise and write your own card. Use your first name only — no family name, address, or phone number, exactly as we learned in the safe-use lesson.",
        example_code: null,
        example_language: null,
      },
    ],
    exercise: {
      id: "ex-11",
      lesson_id: "lsn-11",
      language: "python",
      title_ar: "بطاقتك بلغة بايثون",
      title_en: "Your card in Python",
      instructions_ar:
        "اكتب برنامجاً يطبع بطاقة تعريف بك.\n\nالمطلوب:\n1. أربعة أوامر print على الأقل.\n2. كل نص بين علامتي تنصيص (لا تتركها فارغة!).\n3. أمر print واحد على الأقل فيه قيمتان مفصولتان بفاصلة، مثل: print(\"صفّي:\", 7)\n4. تعليق واحد على الأقل يبدأ بعلامة #.\n\nاستخدم اسمك الأول فقط.",
      instructions_en:
        "Write a program that prints a profile card for you.\n\nRequirements:\n1. At least four print statements.\n2. Every piece of text inside quotation marks (and not empty!).\n3. At least one print holding two values separated by a comma, e.g. print(\"Grade:\", 7)\n4. At least one comment starting with #.\n\nFirst name only.",
      starter_code: `# بطاقتي الشخصية
print("=============================")

# 1) اطبع اسمك الأول


# 2) اطبع صفّك أو مدرستك


# 3) اطبع هوايتك المفضّلة


# 4) اطبع سطراً فيه قيمتان مفصولتان بفاصلة

`,
      checks: [
        {
          id: "c-11-1",
          kind: "regex",
          // Four separate print calls. The starter ships with exactly one, so a
          // student who ran it untouched is not credited.
          pattern: "(print\\s*\\([\\s\\S]*?\\)[\\s\\S]*?){4,}",
          label_ar: "أربعة أوامر print على الأقل",
          label_en: "At least four print statements",
          hint_ar: "عدّ أوامرك: تحتاج أربعة أسطر print، كل واحد على سطر مستقل.",
          hint_en: "Count your statements: you need four print lines, each on its own line.",
        },
        {
          id: "c-11-2",
          kind: "regex",
          pattern: "print\\s*\\(\\s*[\"'][^\"']+[\"']",
          label_ar: "نص غير فارغ بين علامتي تنصيص",
          label_en: "A non-empty string in quotes",
          hint_ar: "النص يجب أن يكون بين علامتي تنصيص من نفس النوع: print(\"ليان\") — وليس print(ليان).",
          hint_en: "Text must sit inside matching quotes: print(\"Layan\") — not print(Layan).",
        },
        {
          id: "c-11-3",
          kind: "regex",
          pattern: "print\\s*\\([^)\\n]+,[^)\\n]+\\)",
          label_ar: "أمر print فيه قيمتان مفصولتان بفاصلة",
          label_en: "A print holding two comma-separated values",
          hint_ar: "افصل القيمتين بفاصلة داخل نفس الأقواس: print(\"صفّي:\", 7)",
          hint_en: "Separate the two values with a comma inside the same parentheses: print(\"Grade:\", 7)",
        },
        {
          id: "c-11-4",
          kind: "regex",
          pattern: "#[ \\t]*\\S+",
          label_ar: "تعليق يبدأ بعلامة #",
          label_en: "A comment starting with #",
          hint_ar: "التعليق سطر يبدأ بـ # ولا تنفّذه بايثون، مثل: # هذه بطاقتي",
          hint_en: "A comment is a line starting with # that Python never runs, e.g. # this is my card",
        },
      ],
      hints_ar: [
        "كل سطر طباعة له نفس الشكل: الكلمة print، ثم قوس، ثم نصّك بين تنصيص، ثم قوس إغلاق.",
        "انتبه لعلامتي التنصيص: افتح وأغلق بنفس النوع. \"ليان\" صحيحة، أما \"ليان' فخطأ.",
        "للسطر الأخير، ضع الفاصلة بين القيمتين داخل نفس الأقواس: print(\"النقاط:\", 120)",
      ],
      hints_en: [
        "Every print line has the same shape: the word print, an opening bracket, your quoted text, a closing bracket.",
        "Watch the quotes: open and close with the same kind. \"Layan\" is fine, \"Layan' is not.",
        "For the last line, put the comma between the two values inside the same brackets: print(\"Points:\", 120)",
      ],
      points: 25,
    },
  },

  // ── 12 ─────────────────────────────────────────────────────────────────────
  {
    id: "lsn-12",
    slug: "python-variables-numbers",
    title_ar: "بايثون: المتغيّرات والأرقام",
    title_en: "Python: Variables and Numbers",
    description_ar: "نخزّن القيم في متغيّرات، نحسب بها، ونكتشف لماذا يجب تحويل مُدخلات المستخدم إلى أرقام.",
    description_en: "Store values in variables, do arithmetic with them, and learn why user input must be converted to a number.",
    difficulty: "beginner",
    grade_level: 7,
    estimated_minutes: 45,
    position: 12,
    icon: "🔢",
    quiz_id: "qz-12",
    steps: [
      {
        id: "st-12-1",
        lesson_id: "lsn-12",
        position: 1,
        type: "content",
        title_ar: "المتغيّر في بايثون",
        title_en: "Variables in Python",
        body_ar:
          "المتغيّر صندوق له اسم. في بايثون لا نكتب let ولا const ولا var — نكتب الاسم وعلامة يساوي والقيمة، وانتهى:\n\nname = \"ليان\"\nage = 12\nheight = 1.52\n\nبايثون تعرف النوع وحدها:\n\n• str: نص، بين تنصيص.\n• int: عدد صحيح، بلا كسور.\n• float: عدد عشري، فيه فاصلة عشرية (نكتبها نقطة).\n• bool: صح أو خطأ، ويُكتبان True و False — بحرف كبير في أوّلهما، وهذا مهم.\n\nقواعد التسمية: بلا مسافات، ولا تبدأ برقم، والأحرف الكبيرة والصغيرة تفرق — score غير Score.",
        body_en:
          "A variable is a named box. In Python there is no let, const, or var — you write the name, an equals sign, and the value:\n\nname = \"Layan\"\nage = 12\nheight = 1.52\n\nPython works out the type itself:\n\n• str: text, inside quotes.\n• int: a whole number.\n• float: a decimal number (written with a dot).\n• bool: true or false, spelled True and False — capital first letter, and that matters.\n\nNaming rules: no spaces, never start with a digit, and case matters — score is not Score.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-12-2",
        lesson_id: "lsn-12",
        position: 2,
        type: "content",
        title_ar: "الحساب، و f-string",
        title_en: "Arithmetic, and the f-string",
        body_ar:
          "العمليات: + جمع، - طرح، * ضرب، / قسمة، // قسمة صحيحة (بلا كسر)، % الباقي، ** أُسّ.\n\nمثال: 7 // 2 تساوي 3، أما 7 % 2 فتساوي 1.\n\nلطباعة جملة فيها متغيّر، أسهل طريقة في بايثون هي f-string: نضع حرف f قبل علامة التنصيص، ونضع اسم المتغيّر بين قوسين معقوفين { }:\n\nname = \"ليان\"\nscore = 95\nprint(f\"حصلت {name} على {score} علامة\")\n\nلا تنسَ حرف f! بدونه ستُطبع الأقواس المعقوفة كما هي.",
        body_en:
          "The operators: + add, - subtract, * multiply, / divide, // integer division, % remainder, ** power.\n\nFor example 7 // 2 is 3, while 7 % 2 is 1.\n\nTo print a sentence containing a variable, the easiest way in Python is an f-string: put an f before the quote and the variable name inside curly braces { }:\n\nname = \"Layan\"\nscore = 95\nprint(f\"{name} scored {score} marks\")\n\nDon't forget the f! Without it the braces are printed literally.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-12-3",
        lesson_id: "lsn-12",
        position: 3,
        type: "content",
        title_ar: "‏input() تعطيك نصاً دائماً",
        title_en: "input() always hands you text",
        body_ar:
          "الدالة input() تسأل المستخدم وتنتظر ما يكتبه. لكن انتبه جيداً: مهما كتب المستخدم، فإن input() تُرجع نصاً (str) وليس رقماً.\n\nage = input(\"كم عمرك؟ \")\nprint(age + 1)   # ← خطأ!\n\nالرسالة التي ستراها: TypeError. لماذا؟ لأن بايثون تحاول جمع نص مع رقم، وهذا مستحيل. لو كتب المستخدم 12، فما تحمله age هو \"12\" — نص فيه رقمان، لا الرقم اثنا عشر.\n\nالحل: نحوّل بأنفسنا باستخدام int() للعدد الصحيح، أو float() للعشري:\n\nage = int(input(\"كم عمرك؟ \"))\nprint(age + 1)   # ← يعمل\n\nاقرأها من الداخل إلى الخارج: أولاً input() تجمع النص، ثم int() تحوّله إلى رقم.",
        body_en:
          "The input() function asks the user something and waits for them to type. But be careful: whatever they type, input() hands back text (str), never a number.\n\nage = input(\"How old are you? \")\nprint(age + 1)   # ← error!\n\nThe message you'd see is a TypeError. Why? Because Python is trying to add text to a number, which is impossible. If the user typed 12, what age holds is \"12\" — two characters, not the number twelve.\n\nThe fix is to convert it yourself with int() for whole numbers, or float() for decimals:\n\nage = int(input(\"How old are you? \"))\nprint(age + 1)   # ← works\n\nRead it from the inside out: input() collects the text first, then int() turns it into a number.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-12-4",
        lesson_id: "lsn-12",
        position: 4,
        type: "example",
        title_ar: "مثال: حاسبة معدّل بسيطة",
        title_en: "Example: a simple average calculator",
        body_ar:
          "لاحظ ثلاثة أشياء: التحويل بـ int حول كل input، عملية القسمة، و f-string في الطباعة. ولاحظ round التي تقرّب العدد العشري إلى منزلتين.",
        body_en:
          "Notice three things: the int conversion wrapped around each input, the division, and the f-string in the print. Also notice round, which trims the decimal to two places.",
        example_code: `# حاسبة معدّل ثلاث مواد
name = "ليان"

math = int(input("علامة الرياضيات: "))
arabic = int(input("علامة اللغة العربية: "))
science = int(input("علامة العلوم: "))

total = math + arabic + science
average = total / 3

print(f"الطالبة: {name}")
print(f"المجموع: {total}")
print(f"المعدّل: {round(average, 2)}")`,
        example_language: "python",
      },
    ],
    exercise: {
      id: "ex-12",
      lesson_id: "lsn-12",
      language: "python",
      title_ar: "حاسبة مصروفك الأسبوعي",
      title_en: "Your weekly pocket-money calculator",
      instructions_ar:
        "اكتب برنامجاً يحسب مصروفك الأسبوعي والشهري.\n\nالمطلوب:\n1. متغيّر نصّي فيه اسمك الأول.\n2. قراءة المصروف اليومي من المستخدم مع تحويله إلى رقم باستخدام int() أو float().\n3. عملية حسابية واحدة على الأقل (ضرب أو جمع) لحساب المجموع.\n4. طباعة النتيجة باستخدام f-string.\n\nتذكّر: input() تعطيك نصاً — بدون int() لن تستطيع الضرب!",
      instructions_en:
        "Write a program that works out your weekly and monthly pocket money.\n\nRequirements:\n1. A string variable holding your first name.\n2. Read the daily amount from the user and convert it with int() or float().\n3. At least one calculation (multiplication or addition) for the total.\n4. Print the result using an f-string.\n\nRemember: input() gives you text — without int() you can't multiply it!",
      starter_code: `# 1) اسمك
name = ""

# 2) اقرأ المصروف اليومي وحوّله إلى رقم
daily =

# 3) احسب المصروف الأسبوعي والشهري


# 4) اطبع النتيجة باستخدام f-string

`,
      checks: [
        {
          id: "c-12-1",
          kind: "regex",
          // The starter has `name = ""`, so an empty string must not pass.
          pattern: "name\\s*=\\s*[\"'][^\"']+[\"']",
          label_ar: "متغيّر name فيه نص غير فارغ",
          label_en: "A name variable holding a non-empty string",
          hint_ar: "املأ المتغيّر الجاهز: name = \"ليان\" — علامتا التنصيص الفارغتان لا تكفيان.",
          hint_en: "Fill in the ready-made variable: name = \"Layan\" — empty quotes aren't enough.",
        },
        {
          id: "c-12-2",
          kind: "regex",
          pattern: "(int|float)\\s*\\(\\s*input\\s*\\(",
          label_ar: "تحويل مُدخل المستخدم برقم باستخدام int() أو float()",
          label_en: "User input converted with int() or float()",
          hint_ar: "‏input() تُرجع نصاً دائماً. لُفّها بالتحويل: daily = int(input(\"مصروفك اليومي: \"))",
          hint_en: "input() always returns text. Wrap it in a conversion: daily = int(input(\"Daily amount: \"))",
        },
        {
          id: "c-12-3",
          kind: "regex",
          pattern: "=\\s*[^=\\n]*\\w\\s*[*+]\\s*\\w",
          label_ar: "عملية حسابية تُخزَّن في متغيّر",
          label_en: "A calculation stored in a variable",
          hint_ar: "احسب واحفظ النتيجة في متغيّر: weekly = daily * 7",
          hint_en: "Do the maths and keep the result in a variable: weekly = daily * 7",
        },
        {
          id: "c-12-4",
          kind: "regex",
          pattern: "f[\"'][^\"']*\\{[^}\\n]+\\}",
          label_ar: "طباعة باستخدام f-string",
          label_en: "Output using an f-string",
          hint_ar: "لا تنسَ حرف f قبل التنصيص: print(f\"المجموع {weekly}\") — بدونه ستُطبع الأقواس نفسها.",
          hint_en: "Don't forget the f before the quote: print(f\"Total {weekly}\") — without it the braces print literally.",
        },
      ],
      hints_ar: [
        "ابدأ بالاسم فقط، وشغّل البرنامج للتأكد أنه يعمل قبل أن تكمل.",
        "اقرأ السطر من الداخل للخارج: input() تجمع النص، ثم int() تحوّله. لذلك يكون الشكل: int(input(\"...\"))",
        "المصروف الأسبوعي = اليومي × 7، والشهري = اليومي × 30. خزّن كلاً منهما في متغيّر باسم واضح.",
      ],
      hints_en: [
        "Start with just the name and run it, to check things work before you continue.",
        "Read the line inside out: input() collects the text, then int() converts it. Hence the shape int(input(\"...\")).",
        "Weekly = daily x 7, monthly = daily x 30. Store each in a clearly named variable.",
      ],
      points: 30,
    },
  },

  // ── 13 ─────────────────────────────────────────────────────────────────────
  {
    id: "lsn-13",
    slug: "python-conditions",
    title_ar: "بايثون: الشروط",
    title_en: "Python: Conditions",
    description_ar: "‏if و elif و else — ومعها أهم درسين في بايثون: النقطتان : والمسافة البادئة.",
    description_en: "if, elif, and else — plus the two things Python cares about most: the colon and the indentation.",
    difficulty: "beginner",
    grade_level: 8,
    estimated_minutes: 50,
    position: 13,
    icon: "🔀",
    quiz_id: "qz-13",
    steps: [
      {
        id: "st-13-1",
        lesson_id: "lsn-13",
        position: 1,
        type: "content",
        title_ar: "المسافة البادئة ليست زينة",
        title_en: "Indentation is not decoration",
        body_ar:
          "هذا أهم اختلاف بين بايثون وبقية اللغات، وأكثر خطأ يقع فيه المبتدئون.\n\nفي JavaScript نحدّد الكتلة بالأقواس المعقوفة { }. أما بايثون فتحدّدها بالمسافة البادئة: الأسطر التي تُزاح إلى الداخل هي التي تنتمي للشرط.\n\nif score >= 50:\n    print(\"ناجح\")\nprint(\"انتهى البرنامج\")\n\nالسطر الأول المُزاح يُطبع فقط عند تحقق الشرط. أما السطر الأخير فهو خارج الشرط ويُطبع دائماً، لأنه رجع إلى الحافة.\n\nالقاعدة العملية: أربع مسافات لكل مستوى. اضغط زر Tab أو أربع مسافات — لكن لا تخلط بينهما في الملف نفسه، وإلا ظهر لك IndentationError.\n\nالمسافة البادئة في بايثون ليست تجميلاً — إنها جزء من معنى البرنامج.",
        body_en:
          "This is the biggest difference between Python and other languages, and the mistake beginners hit most.\n\nIn JavaScript a block is marked by curly braces { }. Python marks it with indentation instead: the lines pushed inwards are the ones that belong to the condition.\n\nif score >= 50:\n    print(\"Pass\")\nprint(\"Program finished\")\n\nThe indented line only prints when the condition holds. The last line sits outside the condition and always prints, because it came back to the margin.\n\nThe practical rule: four spaces per level. Use Tab or four spaces — but never mix the two in one file, or you'll meet an IndentationError.\n\nIndentation in Python isn't cosmetic — it is part of what the program means.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-13-2",
        lesson_id: "lsn-13",
        position: 2,
        type: "content",
        title_ar: "النقطتان : تفتحان الكتلة",
        title_en: "The colon opens the block",
        body_ar:
          "كل سطر يفتح كتلة جديدة في بايثون ينتهي بنقطتين رأسيتين : — بلا استثناء.\n\nif age >= 13:\nelif age >= 6:\nelse:\n\nنسيان النقطتين يعطي SyntaxError، ورسالة الخطأ ستشير إلى السطر التالي لا إلى سطرك — وهذا ما يربك المبتدئ. لذلك إن رأيت SyntaxError، فانظر إلى السطر الذي قبله وتأكد من النقطتين.\n\nعوامل المقارنة: > أكبر، < أصغر، >= أكبر أو يساوي، <= أصغر أو يساوي، == يساوي، != لا يساوي.\n\nانتبه: == للمقارنة (علامتان)، و = للإسناد (علامة واحدة). كتابة if score = 90 خطأ صريح في بايثون.\n\nولربط شرطين نستخدم كلمات إنجليزية مقروءة بدل الرموز: and و or و not.",
        body_en:
          "Every line that opens a new block in Python ends with a colon : — no exceptions.\n\nif age >= 13:\nelif age >= 6:\nelse:\n\nA missing colon gives a SyntaxError, and the message points at the following line rather than yours — which is exactly what confuses beginners. So when you see a SyntaxError, look at the line above and check its colon.\n\nComparison operators: > greater, < less, >= greater or equal, <= less or equal, == equal, != not equal.\n\nWatch out: == compares (two signs), = assigns (one sign). Writing if score = 90 is an outright error in Python.\n\nAnd to join two conditions we use readable English words instead of symbols: and, or, not.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-13-3",
        lesson_id: "lsn-13",
        position: 3,
        type: "example",
        title_ar: "مثال: تصنيف التذكرة حسب العمر",
        title_en: "Example: ticket price by age",
        body_ar:
          "تتبّع الكود بعينك: بايثون تفحص الشروط من الأعلى إلى الأسفل، وتتوقف عند أول شرط صحيح وتتجاهل الباقي. لذلك ترتيب elif مهم جداً.\n\nلاحظ أيضاً أن كل سطر تحت النقطتين مُزاح أربع مسافات، وأن السطر الأخير رجع إلى الحافة لأنه خارج الشرط.",
        body_en:
          "Trace it with your eye: Python checks conditions top to bottom, stops at the first true one, and skips the rest. That's why the order of the elif branches matters so much.\n\nNotice too that every line under a colon is indented by four spaces, and that the final line returns to the margin because it sits outside the condition.",
        example_code: `age = int(input("كم عمرك؟ "))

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
print(f"السعر: {price} دينار")`,
        example_language: "python",
      },
      {
        id: "st-13-4",
        lesson_id: "lsn-13",
        position: 4,
        type: "quiz",
        title_ar: "قبل الاختبار",
        title_en: "Before the quiz",
        body_ar:
          "راجع بسرعة: ما الذي ينهي سطر if؟ وكم مسافة نُزيح السطر الذي تحته؟ وما الفرق بين = و == ؟ إن أجبت عن الثلاثة بثقة، انتقل إلى الاختبار.",
        body_en:
          "Quick review: what ends an if line? How far do we indent the line beneath it? And what's the difference between = and ==? If you can answer all three confidently, go ahead to the quiz.",
        example_code: null,
        example_language: null,
      },
    ],
    exercise: {
      id: "ex-13",
      lesson_id: "lsn-13",
      language: "python",
      title_ar: "مصنّف التقديرات",
      title_en: "The grade-band classifier",
      instructions_ar:
        "اكتب برنامجاً يقرأ علامة الطالب ويطبع تقديره.\n\nالمطلوب:\n1. قراءة العلامة من المستخدم وتحويلها برقم باستخدام int().\n2. جملة if فيها مقارنة، تنتهي بنقطتين :\n3. جملة elif واحدة على الأقل، وجملة else في النهاية.\n4. كل سطر تحت الشرط مُزاح بمسافة بادئة (أربع مسافات).\n\nالتقديرات المقترحة: 90 فأكثر ممتاز، 80 جيد جداً، 65 جيد، وما دون ذلك يحتاج مراجعة.\n\nرتّب شروطك من الأعلى إلى الأدنى — لو بدأت بـ 65 فسينطبق على الجميع تقريباً!",
      instructions_en:
        "Write a program that reads a student's score and prints their band.\n\nRequirements:\n1. Read the score from the user and convert it with int().\n2. An if statement with a comparison, ending in a colon :\n3. At least one elif, and a closing else.\n4. Every line under a condition indented (four spaces).\n\nSuggested bands: 90+ excellent, 80 very good, 65 good, below that needs review.\n\nOrder your conditions high to low — start at 65 and almost everything matches it!",
      starter_code: `# مصنّف التقديرات
score = int(input("أدخل العلامة: "))

# اكتب شروطك هنا — لا تنسَ النقطتين والمسافة البادئة


print("انتهى التصنيف")
`,
      checks: [
        {
          id: "c-13-1",
          kind: "regex",
          pattern: "if\\s+[^\\n:]*[<>=!]=?[^\\n:]*:",
          label_ar: "جملة if فيها مقارنة وتنتهي بنقطتين :",
          label_en: "An if with a comparison, ending in a colon",
          hint_ar: "كل سطر if ينتهي بنقطتين رأسيتين: if score >= 90:  — نسيانها يعطي SyntaxError.",
          hint_en: "Every if line ends with a colon: if score >= 90:  — leaving it out gives a SyntaxError.",
        },
        {
          id: "c-13-2",
          kind: "regex",
          pattern: "elif\\s+[^\\n:]+:",
          label_ar: "جملة elif واحدة على الأقل",
          label_en: "At least one elif",
          hint_ar: "الحالة الوسطى تُكتب elif وليس else if: elif score >= 80:",
          hint_en: "The middle case is written elif, not else if: elif score >= 80:",
        },
        {
          id: "c-13-3",
          kind: "regex",
          pattern: "else\\s*:",
          label_ar: "جملة else في النهاية",
          label_en: "A closing else",
          hint_ar: "‏else لا تأخذ شرطاً، لكنها تأخذ النقطتين: else:",
          hint_en: "else takes no condition, but it still takes the colon: else:",
        },
        {
          id: "c-13-4",
          kind: "regex",
          // A colon at end of line followed by an indented line: this is the
          // structural shape of a Python block, and the check that catches the
          // single most common beginner error.
          pattern: ":[ \\t]*\\r?\\n[ \\t]+\\S",
          label_ar: "مسافة بادئة تحت كل شرط",
          label_en: "An indented line under a condition",
          hint_ar: "انتبه للمسافة البادئة: السطر الذي بعد النقطتين يجب أن يُزاح أربع مسافات إلى الداخل.",
          hint_en: "Mind the indentation: the line after the colon must be pushed in by four spaces.",
        },
        {
          id: "c-13-5",
          kind: "contains",
          pattern: "print",
          label_ar: "طباعة التقدير",
          label_en: "Prints the band",
          hint_ar: "ضع أمر print داخل كل حالة ليظهر التقدير: print(\"ممتاز\")",
          hint_en: "Put a print inside each branch so the band shows: print(\"Excellent\")",
        },
      ],
      hints_ar: [
        "ابدأ بحالة واحدة فقط: اكتب if score >= 90: ثم في السطر التالي أزح المؤشّر أربع مسافات واكتب الطباعة.",
        "أضف الحالات الوسطى بـ elif — انتبه، في بايثون تُكتب elif ككلمة واحدة، لا else if.",
        "‏else هي الحالة الأخيرة وتلتقط كل ما لم تلتقطه الشروط السابقة. لا تضع لها شرطاً، لكن لا تنسَ نقطتيها.",
      ],
      hints_en: [
        "Start with a single case: write if score >= 90: then on the next line push in four spaces and write the print.",
        "Add the middle cases with elif — note it's one word in Python, not else if.",
        "else is the final case and catches everything the earlier conditions missed. Give it no condition, but don't drop its colon.",
      ],
      points: 35,
    },
  },

  // ── 14 ─────────────────────────────────────────────────────────────────────
  {
    id: "lsn-14",
    slug: "python-loops",
    title_ar: "بايثون: الحلقات",
    title_en: "Python: Loops",
    description_ar: "‏for و while و range — وسرّ الرقم الناقص الذي يحيّر كل مبتدئ.",
    description_en: "for, while, and range — including the missing-number puzzle that catches every beginner.",
    difficulty: "intermediate",
    grade_level: 8,
    estimated_minutes: 55,
    position: 14,
    icon: "🔁",
    quiz_id: "qz-14",
    steps: [
      {
        id: "st-14-1",
        lesson_id: "lsn-14",
        position: 1,
        type: "content",
        title_ar: "حلقة for و دالة range",
        title_en: "The for loop and range",
        body_ar:
          "حلقة for في بايثون أبسط بكثير منها في JavaScript. لا يوجد عدّاد نزيده بأنفسنا، بل نقول ببساطة: «لكل عنصر في هذه المجموعة، افعل كذا».\n\nfor i in range(5):\n    print(i)\n\nالنتيجة: 0 و 1 و 2 و 3 و 4.\n\nلاحظ أمرين مهمّين:\n\n1. ‏range تبدأ من الصفر تلقائياً.\n2. ‏range لا تشمل رقم النهاية أبداً. ‏range(5) تعني «من 0 إلى ما قبل 5». لهذا طبعنا خمسة أرقام لكن الرقم 5 نفسه لم يظهر.\n\nهذه أشهر نقطة ارتباك في بايثون. لو أردت الأرقام من 1 إلى 10 فعلاً، اكتب range(1, 11) — أي ابدأ من 1 وتوقّف قبل 11.\n\nويمكن إضافة خطوة ثالثة: range(0, 20, 5) تعطي 0، 5، 10، 15.",
        body_en:
          "Python's for loop is far simpler than JavaScript's. There is no counter you advance yourself; you simply say \"for each item in this collection, do this\".\n\nfor i in range(5):\n    print(i)\n\nThe result: 0, 1, 2, 3, 4.\n\nTwo important details:\n\n1. range starts at zero automatically.\n2. range never includes its end number. range(5) means \"from 0 up to but not including 5\". That's why five numbers printed but 5 itself never appeared.\n\nThis is the single most confusing point in Python. If you genuinely want 1 to 10, write range(1, 11) — start at 1, stop before 11.\n\nYou can add a third value for the step: range(0, 20, 5) gives 0, 5, 10, 15.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-14-2",
        lesson_id: "lsn-14",
        position: 2,
        type: "content",
        title_ar: "حلقة while",
        title_en: "The while loop",
        body_ar:
          "نستخدم for عندما نعرف عدد التكرارات مسبقاً، و while عندما لا نعرف — «كرّر ما دام هذا الشرط صحيحاً».\n\ncount = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint(\"انطلق!\")\n\nالسطر count = count - 1 هو الأهم. لو حذفته لبقي count يساوي 3 إلى الأبد، وستدور الحلقة بلا توقف. نسمّي هذا «الحلقة اللانهائية»، وهي أشهر خطأ في while.\n\nالقاعدة الذهبية: كل حلقة while يجب أن تحتوي سطراً يقرّبها من نهايتها.\n\nويمكن اختصار السطر بكتابة count -= 1، وهي تعني نفس الشيء تماماً.\n\nولاحظ أن كلا النوعين — for و while — ينتهي سطرهما بنقطتين، وما تحتهما مُزاح. نفس القاعدتين اللتين تعلّمناهما في درس الشروط.",
        body_en:
          "Use for when you know the number of repetitions in advance, and while when you don't — \"repeat as long as this condition holds\".\n\ncount = 3\nwhile count > 0:\n    print(count)\n    count = count - 1\nprint(\"Go!\")\n\nThe line count = count - 1 is the crucial one. Delete it and count stays at 3 forever, so the loop never stops. We call that an infinite loop, and it's the classic while mistake.\n\nThe golden rule: every while loop must contain a line that moves it closer to ending.\n\nYou can shorten that line to count -= 1, which means exactly the same thing.\n\nAnd notice that both kinds — for and while — end their line with a colon and indent what follows. The same two rules from the conditions lesson.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-14-3",
        lesson_id: "lsn-14",
        position: 3,
        type: "example",
        title_ar: "مثال: جدول ضرب وعدّ تنازلي",
        title_en: "Example: a times table and a countdown",
        body_ar:
          "برنامجان صغيران في واحد. ركّز على range(1, 11): كتبنا 11 لأننا نريد الرقم 10 أن يظهر، و range تتوقف قبل نهايتها دائماً.",
        body_en:
          "Two small programs in one. Focus on range(1, 11): we wrote 11 because we want 10 to appear, and range always stops before its end value.",
        example_code: `number = 7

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

print("انتهى العدّ!")`,
        example_language: "python",
      },
      {
        id: "st-14-4",
        lesson_id: "lsn-14",
        position: 4,
        type: "exercise",
        title_ar: "دورك الآن",
        title_en: "Your turn",
        body_ar:
          "في التمرين ستكتب الحلقتين معاً. قبل أن تبدأ، أجب في ذهنك: إن أردت الأرقام من 1 إلى 10، ماذا تكتب داخل range؟",
        body_en:
          "In the exercise you'll write both loops. Before you start, answer this in your head: if you want the numbers 1 to 10, what goes inside range?",
        example_code: null,
        example_language: null,
      },
    ],
    exercise: {
      id: "ex-14",
      lesson_id: "lsn-14",
      language: "python",
      title_ar: "جدول الضرب والعدّ التنازلي",
      title_en: "Times table and countdown",
      instructions_ar:
        "اكتب برنامجاً فيه حلقتان.\n\nالمطلوب:\n1. حلقة for تستخدم range لطباعة جدول ضرب رقم من اختيارك من 1 إلى 10.\n2. عملية ضرب * داخل الحلقة، وطباعة النتيجة.\n3. المسافة البادئة صحيحة تحت كل حلقة.\n4. حلقة while تعدّ تنازلياً من 5 إلى 1، مع سطر ينقص العدّاد حتى لا تصبح لانهائية.\n\nانتبه: range(1, 10) تتوقف عند 9! فكّر جيداً في الرقم الثاني.",
      instructions_en:
        "Write a program containing two loops.\n\nRequirements:\n1. A for loop using range to print the times table of a number of your choice, 1 to 10.\n2. A multiplication * inside the loop, and a print of the result.\n3. Correct indentation under each loop.\n4. A while loop counting down from 5 to 1, with a line that decreases the counter so it isn't infinite.\n\nCareful: range(1, 10) stops at 9! Think hard about that second number.",
      starter_code: `number = 7

# 1) حلقة for مع range لطباعة جدول الضرب
for

# 2) حلقة while للعدّ التنازلي من 5
count = 5

`,
      checks: [
        {
          id: "c-14-1",
          kind: "regex",
          pattern: "for\\s+\\w+\\s+in\\s+range\\s*\\([^)\\n]*\\)\\s*:",
          label_ar: "حلقة for تستخدم range وتنتهي بنقطتين",
          label_en: "A for loop using range and ending in a colon",
          hint_ar: "الشكل الكامل: for i in range(1, 11):  — لا تنسَ كلمة in ولا النقطتين.",
          hint_en: "The full shape: for i in range(1, 11):  — don't drop the word in or the colon.",
        },
        {
          id: "c-14-2",
          kind: "regex",
          // 11 (or more) as the range end: proof the student understood that
          // range excludes its upper bound when asked for 1..10.
          pattern: "range\\s*\\(\\s*1\\s*,\\s*1[1-9]\\s*\\)",
          label_ar: "‏range تصل فعلاً إلى الرقم 10",
          label_en: "The range actually reaches 10",
          hint_ar: "‏range لا تشمل رقم النهاية. للوصول إلى 10 اكتب range(1, 11) وليس range(1, 10).",
          hint_en: "range excludes its end value. To reach 10 write range(1, 11), not range(1, 10).",
        },
        {
          id: "c-14-3",
          kind: "regex",
          pattern: ":[ \\t]*\\r?\\n[ \\t]+\\S",
          label_ar: "مسافة بادئة تحت الحلقة",
          label_en: "An indented line under the loop",
          hint_ar: "انتبه للمسافة البادئة: ما تريد تكراره يجب أن يُزاح أربع مسافات تحت سطر for.",
          hint_en: "Mind the indentation: whatever repeats must be pushed in four spaces under the for line.",
        },
        {
          id: "c-14-4",
          kind: "regex",
          pattern: "while\\s+[^\\n:]+:",
          label_ar: "حلقة while بشرط ونقطتين",
          label_en: "A while loop with a condition and a colon",
          hint_ar: "‏while تحتاج شرطاً يصبح خاطئاً يوماً ما: while count > 0:",
          hint_en: "while needs a condition that eventually turns false: while count > 0:",
        },
        {
          id: "c-14-5",
          kind: "regex",
          pattern: "(-=\\s*\\d+|=\\s*\\w+\\s*-\\s*\\d+)",
          label_ar: "سطر ينقص العدّاد داخل while",
          label_en: "A line that decreases the counter inside while",
          hint_ar: "بدون إنقاص العدّاد ستدور الحلقة إلى الأبد. أضف: count -= 1",
          hint_en: "Without decreasing the counter the loop runs forever. Add: count -= 1",
        },
      ],
      hints_ar: [
        "ابدأ بحلقة for فارغة تطبع العدّاد فقط: for i in range(1, 11): ثم تحتها print(i). شغّلها وتأكد أنك ترى عشرة أرقام.",
        "بعد أن تنجح، استبدل الطباعة بجملة الضرب: print(f\"{number} × {i} = {number * i}\")",
        "في حلقة while، اسأل نفسك بعد كل سطر: هل اقترب count من الصفر؟ إن لم يقترب، فالحلقة لن تتوقف.",
      ],
      hints_en: [
        "Start with an empty for loop that just prints the counter: for i in range(1, 11): then print(i) beneath it. Run it and check you see ten numbers.",
        "Once that works, swap the print for the multiplication: print(f\"{number} x {i} = {number * i}\")",
        "In the while loop, ask yourself after every line: did count get closer to zero? If not, the loop will never stop.",
      ],
      points: 40,
    },
  },

  // ── 15 ─────────────────────────────────────────────────────────────────────
  {
    id: "lsn-15",
    slug: "python-lists",
    title_ar: "بايثون: القوائم والبيانات",
    title_en: "Python: Lists and Data",
    description_ar: "متغيّر واحد يحمل عشرين قيمة. القائمة هي أول أداة حقيقية للتعامل مع البيانات.",
    description_en: "One variable holding twenty values. The list is your first real data-handling tool.",
    difficulty: "intermediate",
    grade_level: 9,
    estimated_minutes: 55,
    position: 15,
    icon: "📊",
    quiz_id: "qz-15",
    steps: [
      {
        id: "st-15-1",
        lesson_id: "lsn-15",
        position: 1,
        type: "content",
        title_ar: "ما هي القائمة؟",
        title_en: "What is a list?",
        body_ar:
          "تخيّل أنك تريد تخزين علامات ثلاثين طالباً. هل ستنشئ ثلاثين متغيّراً؟\n\nالقائمة (list) صندوق واحد يحمل عدة قيم مرتّبة، ونكتبها بين قوسين مربّعين:\n\nscores = [88, 92, 75, 60]\nnames = [\"ليان\", \"عمر\", \"سلمى\"]\n\nللوصول إلى عنصر نستخدم رقم موقعه، ويُسمى «الفهرس» (index):\n\nprint(scores[0])   # 88\nprint(scores[2])   # 75\n\nانتبه جيداً: الفهرس يبدأ من الصفر لا من الواحد. العنصر الأول هو scores[0]، والرابع هو scores[3].\n\nولمعرفة عدد العناصر نستخدم len:\n\nprint(len(scores))   # 4\n\nلاحظ العلاقة: آخر عنصر في القائمة فهرسه دائماً len - 1. لو كتبت scores[4] في قائمة فيها أربعة عناصر، ستحصل على IndexError.",
        body_en:
          "Imagine storing the scores of thirty students. Would you create thirty variables?\n\nA list is one box holding several ordered values, written inside square brackets:\n\nscores = [88, 92, 75, 60]\nnames = [\"Layan\", \"Omar\", \"Salma\"]\n\nTo reach an item we use its position number, called the index:\n\nprint(scores[0])   # 88\nprint(scores[2])   # 75\n\nLook carefully: the index starts at zero, not one. The first item is scores[0], the fourth is scores[3].\n\nTo count the items we use len:\n\nprint(len(scores))   # 4\n\nNotice the relationship: the last item's index is always len - 1. Write scores[4] on a four-item list and you get an IndexError.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-15-2",
        lesson_id: "lsn-15",
        position: 2,
        type: "content",
        title_ar: "التعديل على القائمة، والمرور عليها",
        title_en: "Changing a list, and walking through it",
        body_ar:
          "القائمة قابلة للتغيير بعد إنشائها:\n\n• scores.append(70) تضيف عنصراً في النهاية.\n• scores.remove(60) تحذف أول عنصر قيمته 60.\n• scores[0] = 90 تستبدل العنصر الأول.\n\nوأجمل ما في بايثون أننا نمرّ على القائمة مباشرة، بلا عدّاد ولا فهارس:\n\nfor score in scores:\n    print(score)\n\nاقرأها كجملة: «لكل علامة في العلامات، اطبع العلامة». المتغيّر score اسم من اختيارنا، يأخذ قيمة عنصر مختلف في كل دورة.\n\nوهناك دوال جاهزة توفّر عليك كتابة حلقة كاملة:\n\n• sum(scores) مجموع الأرقام.\n• max(scores) أكبر قيمة، و min(scores) أصغرها.\n• len(scores) عدد العناصر.\n\nالمعدّل إذن سطر واحد: sum(scores) / len(scores)",
        body_en:
          "A list can be changed after it's created:\n\n• scores.append(70) adds an item at the end.\n• scores.remove(60) deletes the first item equal to 60.\n• scores[0] = 90 replaces the first item.\n\nAnd the loveliest thing in Python: we walk a list directly, with no counter and no indexes:\n\nfor score in scores:\n    print(score)\n\nRead it as a sentence: \"for each score in scores, print the score\". The name score is ours to choose; it takes a different item's value on each pass.\n\nSome built-in functions save you a whole loop:\n\n• sum(scores) — the total.\n• max(scores) and min(scores) — the largest and smallest.\n• len(scores) — how many.\n\nSo the average is a single line: sum(scores) / len(scores)",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-15-3",
        lesson_id: "lsn-15",
        position: 3,
        type: "example",
        title_ar: "مثال: علامات حصّة الرياضيات",
        title_en: "Example: the maths lesson's scores",
        body_ar:
          "لاحظ كيف حسبنا المعدّل بسطر واحد بفضل sum و len، وكيف مررنا على القائمة بحلقة for بلا فهارس إطلاقاً.",
        body_en:
          "Notice how one line computes the average thanks to sum and len, and how the for loop walks the list without touching indexes at all.",
        example_code: `scores = [88, 92, 75, 60, 95]

# إضافة علامة طالب تأخّر في التسليم
scores.append(83)

print("عدد الطلاب:", len(scores))
print("أعلى علامة:", max(scores))
print("أدنى علامة:", min(scores))
print("المعدّل:", round(sum(scores) / len(scores), 2))

print("\\nالعلامات كلها:")
for score in scores:
    if score >= 90:
        print(score, "← ممتاز")
    else:
        print(score)`,
        example_language: "python",
      },
      {
        id: "st-15-4",
        lesson_id: "lsn-15",
        position: 4,
        type: "quiz",
        title_ar: "قبل الاختبار",
        title_en: "Before the quiz",
        body_ar:
          "سؤالان سريعان: ما فهرس العنصر الأول في القائمة؟ وإذا كانت len(scores) تساوي 5، فما فهرس آخر عنصر؟",
        body_en:
          "Two quick questions: what is the index of the first item in a list? And if len(scores) is 5, what is the index of the last item?",
        example_code: null,
        example_language: null,
      },
    ],
    exercise: {
      id: "ex-15",
      lesson_id: "lsn-15",
      language: "python",
      title_ar: "قائمة علامات صفّك",
      title_en: "Your class's score list",
      instructions_ar:
        "اكتب برنامجاً يتعامل مع قائمة علامات.\n\nالمطلوب:\n1. قائمة باسم scores فيها خمسة أرقام على الأقل بين قوسين مربّعين.\n2. استخدام append لإضافة علامة جديدة.\n3. حلقة for تمرّ على القائمة وتطبع كل علامة (بمسافة بادئة صحيحة).\n4. حساب المعدّل باستخدام sum و len وطباعته.\n\nجرّب أيضاً max و min إن أردت.",
      instructions_en:
        "Write a program that works with a list of scores.\n\nRequirements:\n1. A list called scores holding at least five numbers in square brackets.\n2. Use append to add one more score.\n3. A for loop that walks the list and prints each score (correctly indented).\n4. Compute the average with sum and len, and print it.\n\nTry max and min too if you like.",
      starter_code: `# 1) قائمة العلامات
scores = []

# 2) أضف علامة جديدة باستخدام append


# 3) مرّ على القائمة واطبع كل علامة


# 4) احسب المعدّل واطبعه

`,
      checks: [
        {
          id: "c-15-1",
          kind: "regex",
          // Five numbers inside the brackets — the starter's empty [] must fail.
          pattern: "scores\\s*=\\s*\\[\\s*\\d+\\s*(,\\s*\\d+\\s*){4,}\\]",
          label_ar: "قائمة scores فيها خمسة أرقام على الأقل",
          label_en: "A scores list with at least five numbers",
          hint_ar: "القائمة تُكتب بين قوسين مربّعين والأرقام بينها فواصل: scores = [88, 92, 75, 60, 95]",
          hint_en: "A list goes in square brackets with commas between: scores = [88, 92, 75, 60, 95]",
        },
        {
          id: "c-15-2",
          kind: "regex",
          pattern: "\\w+\\.append\\s*\\(\\s*\\d+\\s*\\)",
          label_ar: "إضافة عنصر باستخدام append",
          label_en: "An item added with append",
          hint_ar: "‏append تُكتب بعد اسم القائمة ونقطة: scores.append(83)",
          hint_en: "append comes after the list name and a dot: scores.append(83)",
        },
        {
          id: "c-15-3",
          kind: "regex",
          pattern: "for\\s+\\w+\\s+in\\s+scores\\s*:[ \\t]*\\r?\\n[ \\t]+\\S",
          label_ar: "حلقة for تمرّ على القائمة، وتحتها مسافة بادئة",
          label_en: "A for loop over the list with an indented body",
          hint_ar: "في بايثون نمرّ على القائمة مباشرة: for score in scores:  ثم أزح السطر التالي أربع مسافات.",
          hint_en: "In Python we walk the list directly: for score in scores:  then indent the next line four spaces.",
        },
        {
          id: "c-15-4",
          kind: "regex",
          pattern: "sum\\s*\\(\\s*\\w+\\s*\\)\\s*/\\s*len\\s*\\(",
          label_ar: "حساب المعدّل باستخدام sum و len",
          label_en: "The average computed with sum and len",
          hint_ar: "المعدّل = المجموع ÷ العدد: sum(scores) / len(scores)",
          hint_en: "Average = total divided by count: sum(scores) / len(scores)",
        },
      ],
      hints_ar: [
        "املأ القائمة أولاً واطبعها كاملة بأمر print(scores) للتأكد أنها صحيحة قبل أن تكمل.",
        "‏append تُغيّر القائمة نفسها ولا تُرجع قائمة جديدة. اكتب scores.append(83) على سطر مستقل — لا تكتب scores = scores.append(83).",
        "لتقريب المعدّل إلى منزلتين استخدم round: print(round(sum(scores) / len(scores), 2))",
      ],
      hints_en: [
        "Fill the list first and print it whole with print(scores) to check it before moving on.",
        "append changes the list in place and returns nothing. Write scores.append(83) on its own line — never scores = scores.append(83).",
        "To round the average to two places use round: print(round(sum(scores) / len(scores), 2))",
      ],
      points: 40,
    },
  },

  // ── 16 ─────────────────────────────────────────────────────────────────────
  {
    id: "lsn-16",
    slug: "python-grade-analyzer-project",
    title_ar: "مشروع: محلّل درجات الصف",
    title_en: "Project: The Class Grade Analyzer",
    description_ar: "المشروع الختامي للمسار: قوائم ودوال وشروط وحلقات تجتمع في أداة يستطيع معلّمك استخدامها فعلاً.",
    description_en: "The track's capstone: lists, functions, conditions, and loops combine into a tool your teacher could genuinely use.",
    difficulty: "intermediate",
    grade_level: 9,
    estimated_minutes: 70,
    position: 16,
    icon: "🏅",
    quiz_id: "qz-16",
    steps: [
      {
        id: "st-16-1",
        lesson_id: "lsn-16",
        position: 1,
        type: "content",
        title_ar: "الدالة في بايثون",
        title_en: "Functions in Python",
        body_ar:
          "الدالة قطعة كود لها اسم، نكتبها مرة ونستدعيها كلما احتجناها. في بايثون نعرّفها بكلمة def:\n\ndef band(score):\n    if score >= 90:\n        return \"ممتاز\"\n    return \"جيد\"\n\nثلاث ملاحظات:\n\n1. سطر def ينتهي بنقطتين، وجسم الدالة كله مُزاح — نفس القاعدة التي رافقتنا منذ درس الشروط.\n2. ‏score بين القوسين اسم نستخدمه داخل الدالة فقط، ويُسمّى «المُعامل».\n3. ‏return تُرجع القيمة وتُنهي الدالة فوراً. أي سطر بعدها لا يُنفَّذ.\n\nوالاستدعاء بسيط:\n\nprint(band(95))\n\nلماذا نستخدم الدوال؟ لأن الكود المكرّر عدوّ المبرمج. لو أردت تغيير حدود التقديرات لاحقاً، ستغيّرها في مكان واحد لا في عشرين.",
        body_en:
          "A function is a named piece of code: write it once, call it whenever you need it. In Python we define it with def:\n\ndef band(score):\n    if score >= 90:\n        return \"Excellent\"\n    return \"Good\"\n\nThree things to note:\n\n1. The def line ends with a colon and the whole body is indented — the same rule we've had since the conditions lesson.\n2. score inside the parentheses is a name used only within the function; it's called the parameter.\n3. return hands back a value and ends the function immediately. Any line after it never runs.\n\nCalling it is simple:\n\nprint(band(95))\n\nWhy bother with functions? Because repeated code is a programmer's enemy. If you later change the grade boundaries, you change them in one place instead of twenty.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-16-2",
        lesson_id: "lsn-16",
        position: 2,
        type: "content",
        title_ar: "تفكيك المشروع",
        title_en: "Decomposing the project",
        body_ar:
          "قبل أن نكتب سطراً واحداً، نفكّك المشكلة — تماماً كما تعلّمنا في الدرس الأول من المسار كلّه.\n\nمحلّل الدرجات يجب أن:\n\n1. يحفظ أسماء الطلاب وعلاماتهم.\n2. يمرّ على كل طالب ويحسب تقديره.\n3. يعدّ كم طالباً نجح وكم رسب.\n4. يحسب معدّل الصف وأعلى علامة وأدنى علامة.\n5. يطبع تقريراً مرتّباً.\n\nخمس مهام صغيرة، كل واحدة تعرف كيف تحلّها وحدها. هذا هو معنى المشروع: لا شيء جديد، فقط تركيب ما تعرفه بترتيب ذكي.\n\nنصيحة عملية: اكتب مهمة واحدة، شغّل البرنامج، تأكد أنها تعمل، ثم انتقل للتالية. لا تكتب الخمسة دفعة واحدة ثم تبحث عن الخطأ فيها كلها.",
        body_en:
          "Before writing a single line, we decompose the problem — exactly as we learned in the very first lesson of the whole track.\n\nThe grade analyzer must:\n\n1. Hold the students' names and scores.\n2. Walk through each student and work out their band.\n3. Count how many passed and how many failed.\n4. Compute the class average, the highest score, and the lowest.\n5. Print a tidy report.\n\nFive small tasks, each of which you already know how to solve. That is what a project is: nothing new, just what you know assembled in a smart order.\n\nPractical advice: write one task, run it, confirm it works, then move to the next. Don't write all five and then hunt for the bug across the lot.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-16-3",
        lesson_id: "lsn-16",
        position: 3,
        type: "example",
        title_ar: "مثال: هيكل المحلّل",
        title_en: "Example: the analyzer's skeleton",
        body_ar:
          "اقرأ الكود مرتين. في المرة الأولى انظر إلى الشكل العام فقط: دالة، ثم بيانات، ثم حلقة، ثم تقرير. في المرة الثانية تتبّع قيمة passed وهي تكبر داخل الحلقة.\n\nولاحظ zip: دالة جاهزة تمشي على قائمتين معاً، فتعطيك اسم الطالب وعلامته في نفس الدورة.",
        body_en:
          "Read it twice. On the first pass look only at the overall shape: a function, then the data, then a loop, then the report. On the second pass, trace the value of passed as it grows inside the loop.\n\nAlso notice zip: a built-in that walks two lists together, handing you a student's name and score on the same pass.",
        example_code: `def band(score):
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
print("أعلى علامة:", max(scores))`,
        example_language: "python",
      },
      {
        id: "st-16-4",
        lesson_id: "lsn-16",
        position: 4,
        type: "exercise",
        title_ar: "دورك: ابنِ المحلّل",
        title_en: "Your turn: build the analyzer",
        body_ar:
          "لا تنسخ المثال. ابنِ نسختك أنت، وأضف إليها شيئاً من عندك: ربما رسالة تهنئة لصاحب أعلى علامة، أو نجمة ⭐ بجانب كل من تجاوز 90.",
        body_en:
          "Don't copy the example. Build your own version and add something of your own: perhaps a congratulations line for the top scorer, or a star next to everyone above 90.",
        example_code: null,
        example_language: null,
      },
      {
        id: "st-16-5",
        lesson_id: "lsn-16",
        position: 5,
        type: "quiz",
        title_ar: "ختام المسار",
        title_en: "End of the track",
        body_ar:
          "أنهيت مسار بايثون كاملاً: الطباعة، المتغيّرات، الشروط، الحلقات، القوائم، والدوال. الاختبار الأخير يجمع من كل درس سؤالاً.",
        body_en:
          "You've finished the whole Python track: printing, variables, conditions, loops, lists, and functions. This last quiz takes one question from each lesson.",
        example_code: null,
        example_language: null,
      },
    ],
    exercise: {
      id: "ex-16",
      lesson_id: "lsn-16",
      language: "python",
      title_ar: "محلّل درجات الصف",
      title_en: "The class grade analyzer",
      instructions_ar:
        "ابنِ محلّل الدرجات كاملاً.\n\nالمطلوب:\n1. دالة معرّفة بـ def تستقبل علامة وتُرجع تقديرها (بنقطتين ومسافة بادئة صحيحة).\n2. كلمة return داخل الدالة.\n3. قائمة scores فيها أربعة أرقام على الأقل.\n4. حلقة for تمرّ على الطلاب وتطبع سطراً لكل واحد.\n5. حساب المعدّل باستخدام sum و len.\n\nأضف لمستك الخاصة: عدّاد للناجحين، أو رسالة لصاحب أعلى علامة.",
      instructions_en:
        "Build the full grade analyzer.\n\nRequirements:\n1. A function defined with def that takes a score and returns its band (with the colon and correct indentation).\n2. A return inside the function.\n3. A scores list with at least four numbers.\n4. A for loop that walks the students and prints a line for each.\n5. The average computed with sum and len.\n\nAdd your own touch: a pass counter, or a message for the top scorer.",
      starter_code: `# 1) دالة التقدير
def band(score):
    # اكتب شروطك هنا وأرجِع التقدير المناسب


# 2) بيانات الصف
names = []
scores = []

# 3) اطبع تقريراً لكل طالب


# 4) اطبع إحصاءات الصف: العدد، المعدّل، أعلى علامة

`,
      checks: [
        {
          id: "c-16-1",
          kind: "regex",
          pattern: "def\\s+\\w+\\s*\\([^)\\n]*\\)\\s*:[ \\t]*\\r?\\n[ \\t]+\\S",
          label_ar: "دالة معرّفة بـ def، بنقطتين وجسم مُزاح",
          label_en: "A def function with a colon and an indented body",
          hint_ar: "سطر def ينتهي بنقطتين، وكل ما بداخل الدالة يُزاح أربع مسافات: def band(score):",
          hint_en: "The def line ends with a colon and everything inside is indented four spaces: def band(score):",
        },
        {
          id: "c-16-2",
          kind: "regex",
          pattern: "return\\s+[\"'\\w]",
          label_ar: "كلمة return تُرجع قيمة",
          label_en: "A return that hands back a value",
          hint_ar: "الدالة يجب أن تُرجع التقدير: return \"ممتاز\" — بدون return ستُرجع None.",
          hint_en: "The function must return the band: return \"Excellent\" — without a return it hands back None.",
        },
        {
          id: "c-16-3",
          kind: "regex",
          // The starter ships `scores = []`, so an empty list must not pass.
          pattern: "scores\\s*=\\s*\\[\\s*\\d+\\s*(,\\s*\\d+\\s*){3,}\\]",
          label_ar: "قائمة scores فيها أربعة أرقام على الأقل",
          label_en: "A scores list with at least four numbers",
          hint_ar: "املأ القائمة الجاهزة بأرقام حقيقية: scores = [95, 78, 88, 54]",
          hint_en: "Fill the ready-made list with real numbers: scores = [95, 78, 88, 54]",
        },
        {
          id: "c-16-4",
          kind: "regex",
          pattern: "for\\s+[\\w,\\s]+\\s+in\\s+[^\\n:]+:[ \\t]*\\r?\\n[ \\t]+\\S",
          label_ar: "حلقة for على بيانات الطلاب، بجسم مُزاح",
          label_en: "A for loop over the student data with an indented body",
          hint_ar: "مرّ على العلامات: for score in scores:  أو على الاثنتين معاً: for name, score in zip(names, scores):",
          hint_en: "Walk the scores: for score in scores:  or both at once: for name, score in zip(names, scores):",
        },
        {
          id: "c-16-5",
          kind: "regex",
          pattern: "sum\\s*\\(\\s*\\w+\\s*\\)\\s*/\\s*len\\s*\\(",
          label_ar: "حساب معدّل الصف",
          label_en: "The class average is computed",
          hint_ar: "معدّل الصف: sum(scores) / len(scores) — ويمكن تقريبه بـ round.",
          hint_en: "The class average: sum(scores) / len(scores) — wrap it in round if you like.",
        },
      ],
      hints_ar: [
        "ابدأ بالدالة وحدها. اكتبها، ثم جرّبها بسطر واحد: print(band(95)). لا تكمل قبل أن تعطيك التقدير الصحيح.",
        "بعد أن تنجح الدالة، املأ القائمتين names و scores بنفس العدد من العناصر — وإلا فستمشي zip حتى أقصرهما فقط.",
        "لعدّ الناجحين، أنشئ متغيّراً passed = 0 قبل الحلقة، وزده بـ passed += 1 داخل الحلقة عند تحقق الشرط. المتغيّر يجب أن يُنشأ خارج الحلقة، وإلا صُفّر في كل دورة.",
      ],
      hints_en: [
        "Start with the function alone. Write it, then test it with one line: print(band(95)). Don't continue until it gives the right band.",
        "Once the function works, fill names and scores with the same number of items — otherwise zip stops at the shorter one.",
        "To count passes, create passed = 0 before the loop and add passed += 1 inside it when the condition holds. The variable must live outside the loop, or it resets every pass.",
      ],
      points: 60,
    },
  },
];

/**
 * The Python track quizzes. Same three-question shape as the core library, and
 * the same rule: every explanation says why the wrong answer is tempting, not
 * just which answer is right.
 */
export const PYTHON_QUIZZES: Quiz[] = [
  {
    id: "qz-11",
    lesson_id: "lsn-11",
    class_id: null,
    title_ar: "اختبار: بايثون — أول برنامج",
    title_en: "Quiz: Python — Your First Program",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-11-1",
        quiz_id: "qz-11",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "أي سطر يطبع كلمة «مرحباً» بشكل صحيح في بايثون؟",
        prompt_en: "Which line correctly prints the word \"Hello\" in Python?",
        code_snippet: null,
        options_ar: [
          "print(\"مرحباً\")",
          "print(مرحباً)",
          "console.log(\"مرحباً\")",
          "Print(\"مرحباً\");",
        ],
        options_en: [
          "print(\"Hello\")",
          "print(Hello)",
          "console.log(\"Hello\")",
          "Print(\"Hello\");",
        ],
        correct_index: 0,
        explanation_ar: "النص يحتاج علامتي تنصيص، وإلا ظنّت بايثون أنه اسم متغيّر (NameError). و console.log لـ JavaScript، و Print بحرف كبير اسم مختلف تماماً عن print.",
        explanation_en: "Text needs quotes, otherwise Python thinks it's a variable name (NameError). console.log is JavaScript, and Print with a capital P is a completely different name from print.",
        points: 10,
      },
      {
        id: "q-11-2",
        quiz_id: "qz-11",
        position: 2,
        type: "true_false",
        prompt_ar: "يجب أن ننهي كل سطر في بايثون بفاصلة منقوطة ( ; ).",
        prompt_en: "Every line in Python must end with a semicolon ( ; ).",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 1,
        explanation_ar: "خطأ. بايثون تنهي الجملة بنهاية السطر. الفاصلة المنقوطة عادة قادمة من JavaScript — لن تسبّب خطأً، لكنها زائدة وغير مستحبّة.",
        explanation_en: "False. Python ends a statement at the end of the line. The semicolon habit comes from JavaScript — it won't error, but it's redundant and frowned upon.",
        points: 10,
      },
      {
        id: "q-11-3",
        quiz_id: "qz-11",
        position: 3,
        type: "code_understanding",
        prompt_ar: "ماذا سيظهر في الطرفية عند تشغيل هذا الكود؟",
        prompt_en: "What appears in the console when this code runs?",
        code_snippet: `# صفّي الحالي
print("الصف:", 7)`,
        options_ar: [
          "الصف: 7",
          "# صفّي الحالي ثم الصف: 7",
          "الصف:,7",
          "لن يظهر شيء لأن السطر الأول خطأ",
        ],
        options_en: [
          "Grade: 7",
          "# my current grade, then Grade: 7",
          "Grade:,7",
          "Nothing, because the first line is an error",
        ],
        correct_index: 0,
        explanation_ar: "السطر الأول تعليق تتجاهله بايثون تماماً. والفاصلة داخل print لا تُطبع — بل تضع بايثون مكانها مسافة واحدة.",
        explanation_en: "The first line is a comment and Python ignores it entirely. The comma inside print isn't printed — Python puts a single space there instead.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-12",
    lesson_id: "lsn-12",
    class_id: null,
    title_ar: "اختبار: بايثون — المتغيّرات والأرقام",
    title_en: "Quiz: Python — Variables and Numbers",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-12-1",
        quiz_id: "qz-12",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "ما نوع القيمة التي تُرجعها الدالة input() دائماً؟",
        prompt_en: "What type does input() always return?",
        code_snippet: null,
        options_ar: [
          "نص (str)",
          "عدد صحيح (int)",
          "تعتمد على ما كتبه المستخدم",
          "عدد عشري (float)",
        ],
        options_en: [
          "Text (str)",
          "A whole number (int)",
          "It depends on what the user typed",
          "A decimal (float)",
        ],
        correct_index: 0,
        explanation_ar: "‏input() تُرجع نصاً دائماً، حتى لو كتب المستخدم 12. لذلك نلفّها بـ int() قبل أي عملية حسابية، وإلا حصلنا على TypeError.",
        explanation_en: "input() always returns text, even when the user typed 12. That's why we wrap it in int() before any arithmetic, or we get a TypeError.",
        points: 10,
      },
      {
        id: "q-12-2",
        quiz_id: "qz-12",
        position: 2,
        type: "code_understanding",
        prompt_ar: "لو كتب المستخدم الرقم 5، فماذا يطبع هذا الكود؟",
        prompt_en: "If the user types 5, what does this code print?",
        code_snippet: `age = input("كم عمرك؟ ")
print(age + age)`,
        options_ar: [
          "55",
          "10",
          "5",
          "‏TypeError لأن الجمع مستحيل",
        ],
        options_en: [
          "55",
          "10",
          "5",
          "A TypeError, because the addition is impossible",
        ],
        correct_index: 0,
        explanation_ar: "‏age تحمل النص \"5\" لا الرقم 5. وعلامة + بين نصّين تعني «الصق» لا «اجمع»، فينتج \"55\". لو أردت 10 لاحتجت int(input(...)).",
        explanation_en: "age holds the text \"5\", not the number 5. A + between two strings means \"join\", not \"add\", so you get \"55\". To get 10 you'd need int(input(...)).",
        points: 10,
      },
      {
        id: "q-12-3",
        quiz_id: "qz-12",
        position: 3,
        type: "true_false",
        prompt_ar: "السطر print(\"المجموع {total}\") سيطبع قيمة المتغيّر total.",
        prompt_en: "The line print(\"Total {total}\") will print the value of the variable total.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 1,
        explanation_ar: "خطأ. ينقص حرف f قبل علامة التنصيص. بدونه ستُطبع الجملة حرفياً هكذا: المجموع {total}. الصحيح: print(f\"المجموع {total}\").",
        explanation_en: "False. The f before the quote is missing. Without it the line prints literally as: Total {total}. The correct form is print(f\"Total {total}\").",
        points: 10,
      },
    ],
  },
  {
    id: "qz-13",
    lesson_id: "lsn-13",
    class_id: null,
    title_ar: "اختبار: بايثون — الشروط",
    title_en: "Quiz: Python — Conditions",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-13-1",
        quiz_id: "qz-13",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "كيف تعرف بايثون أن سطراً ما ينتمي إلى جملة if؟",
        prompt_en: "How does Python know that a line belongs to an if statement?",
        code_snippet: null,
        options_ar: [
          "بالمسافة البادئة التي تُزيح السطر إلى الداخل",
          "بالأقواس المعقوفة { }",
          "بالفاصلة المنقوطة في نهاية السطر",
          "بكلمة end في نهاية الكتلة",
        ],
        options_en: [
          "By the indentation that pushes the line inwards",
          "By curly braces { }",
          "By a semicolon at the end of the line",
          "By an end keyword closing the block",
        ],
        correct_index: 0,
        explanation_ar: "المسافة البادئة في بايثون جزء من معنى البرنامج لا مجرد تنسيق. الأقواس المعقوفة { } تستخدمها JavaScript، أما بايثون فلا.",
        explanation_en: "In Python, indentation is part of the program's meaning, not just formatting. Curly braces { } are JavaScript's way; Python doesn't use them.",
        points: 10,
      },
      {
        id: "q-13-2",
        quiz_id: "qz-13",
        position: 2,
        type: "code_understanding",
        prompt_ar: "ما الخطأ في هذا الكود؟",
        prompt_en: "What's wrong with this code?",
        code_snippet: `score = 85
if score >= 60
    print("ناجح")`,
        options_ar: [
          "ينقص سطر if النقطتان :",
          "المسافة البادئة زائدة ويجب حذفها",
          "يجب استبدال >= بـ ==",
          "لا يوجد خطأ",
        ],
        options_en: [
          "The if line is missing its colon :",
          "The indentation is wrong and should be removed",
          ">= should be replaced with ==",
          "There's no error",
        ],
        correct_index: 0,
        explanation_ar: "كل سطر يفتح كتلة ينتهي بنقطتين. النتيجة SyntaxError، والمسافة البادئة هنا صحيحة تماماً — المشكلة في السطر الذي قبلها.",
        explanation_en: "Every line that opens a block ends with a colon. The result is a SyntaxError, and the indentation here is perfectly right — the problem is on the line above it.",
        points: 10,
      },
      {
        id: "q-13-3",
        quiz_id: "qz-13",
        position: 3,
        type: "true_false",
        prompt_ar: "في بايثون نكتب الحالة الوسطى بكلمة else if تماماً كما في JavaScript.",
        prompt_en: "In Python we write the middle case as else if, exactly like in JavaScript.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 1,
        explanation_ar: "خطأ. بايثون تختصرها في كلمة واحدة: elif. كتابة else if تعطي SyntaxError.",
        explanation_en: "False. Python shortens it to one word: elif. Writing else if gives a SyntaxError.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-14",
    lesson_id: "lsn-14",
    class_id: null,
    title_ar: "اختبار: بايثون — الحلقات",
    title_en: "Quiz: Python — Loops",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-14-1",
        quiz_id: "qz-14",
        position: 1,
        type: "code_understanding",
        prompt_ar: "كم رقماً يطبع هذا الكود، وما آخر رقم يظهر؟",
        prompt_en: "How many numbers does this code print, and what is the last one?",
        code_snippet: `for i in range(1, 5):
    print(i)`,
        options_ar: [
          "أربعة أرقام، وآخرها 4",
          "خمسة أرقام، وآخرها 5",
          "خمسة أرقام، وآخرها 4",
          "أربعة أرقام، وآخرها 5",
        ],
        options_en: [
          "Four numbers, ending at 4",
          "Five numbers, ending at 5",
          "Five numbers, ending at 4",
          "Four numbers, ending at 5",
        ],
        correct_index: 0,
        explanation_ar: "‏range لا تشمل رقم النهاية أبداً. ‏range(1, 5) تعطي 1، 2، 3، 4 — أي أربعة أرقام. لو أردت الوصول إلى 5 لكتبت range(1, 6).",
        explanation_en: "range never includes its end value. range(1, 5) gives 1, 2, 3, 4 — four numbers. To reach 5 you'd write range(1, 6).",
        points: 10,
      },
      {
        id: "q-14-2",
        quiz_id: "qz-14",
        position: 2,
        type: "multiple_choice",
        prompt_ar: "متى نفضّل حلقة while على حلقة for؟",
        prompt_en: "When do we prefer a while loop over a for loop?",
        code_snippet: null,
        options_ar: [
          "عندما لا نعرف عدد التكرارات مسبقاً",
          "عندما نريد الطباعة أسرع",
          "عندما تكون الأرقام كبيرة",
          "‏while و for متطابقتان تماماً في كل الحالات",
        ],
        options_en: [
          "When we don't know the number of repetitions in advance",
          "When we want faster printing",
          "When the numbers are large",
          "while and for are identical in every situation",
        ],
        correct_index: 0,
        explanation_ar: "‏for للعدد المعروف مسبقاً (عشر مرات مثلاً)، و while للشرط المفتوح («ما دام اللاعب لم يخمّن الرقم»). السرعة ليست العامل الفاصل.",
        explanation_en: "for is for a known count (ten times, say); while is for an open-ended condition (\"as long as the player hasn't guessed\"). Speed isn't the deciding factor.",
        points: 10,
      },
      {
        id: "q-14-3",
        quiz_id: "qz-14",
        position: 3,
        type: "true_false",
        prompt_ar: "حلقة while التي لا يتغيّر شرطها أبداً ستدور إلى ما لا نهاية.",
        prompt_en: "A while loop whose condition never changes will run forever.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 0,
        explanation_ar: "صح، وهذه «الحلقة اللانهائية». لذلك يجب أن يحتوي جسم الحلقة سطراً يقرّبها من نهايتها، مثل count -= 1.",
        explanation_en: "True — that's the infinite loop. This is why the loop body must contain a line that moves it towards its end, such as count -= 1.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-15",
    lesson_id: "lsn-15",
    class_id: null,
    title_ar: "اختبار: بايثون — القوائم والبيانات",
    title_en: "Quiz: Python — Lists and Data",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-15-1",
        quiz_id: "qz-15",
        position: 1,
        type: "code_understanding",
        prompt_ar: "ماذا يطبع هذا الكود؟",
        prompt_en: "What does this code print?",
        code_snippet: `scores = [88, 92, 75, 60]
print(scores[1])`,
        options_ar: ["92", "88", "75", "خطأ IndexError"],
        options_en: ["92", "88", "75", "An IndexError"],
        correct_index: 0,
        explanation_ar: "الفهرس يبدأ من الصفر، فـ scores[0] هي 88 و scores[1] هي 92. أكثر خطأ شائع هو الظنّ أن الفهرس 1 يعني العنصر الأول.",
        explanation_en: "Indexes start at zero, so scores[0] is 88 and scores[1] is 92. The classic mistake is assuming index 1 means the first item.",
        points: 10,
      },
      {
        id: "q-15-2",
        quiz_id: "qz-15",
        position: 2,
        type: "multiple_choice",
        prompt_ar: "أي سطر يحسب معدّل القائمة scores؟",
        prompt_en: "Which line computes the average of the list scores?",
        code_snippet: null,
        options_ar: [
          "sum(scores) / len(scores)",
          "max(scores) / len(scores)",
          "sum(scores) / scores",
          "scores / len(scores)",
        ],
        options_en: [
          "sum(scores) / len(scores)",
          "max(scores) / len(scores)",
          "sum(scores) / scores",
          "scores / len(scores)",
        ],
        correct_index: 0,
        explanation_ar: "المعدّل هو المجموع مقسوماً على العدد: sum للمجموع و len للعدد. لا يمكن قسمة قائمة على رقم مباشرة — ذلك يعطي TypeError.",
        explanation_en: "The average is the total divided by the count: sum for the total, len for the count. You can't divide a list by a number directly — that's a TypeError.",
        points: 10,
      },
      {
        id: "q-15-3",
        quiz_id: "qz-15",
        position: 3,
        type: "true_false",
        prompt_ar: "الدالة append تضيف عنصراً في نهاية القائمة وتغيّر القائمة نفسها.",
        prompt_en: "append adds an item to the end of the list and changes the list itself.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 0,
        explanation_ar: "صح. ولهذا نكتب scores.append(83) وحدها على سطر. أما scores = scores.append(83) فتُتلف القائمة وتجعلها None.",
        explanation_en: "True. That's why we write scores.append(83) on its own. Writing scores = scores.append(83) destroys the list and leaves it as None.",
        points: 10,
      },
    ],
  },
  {
    id: "qz-16",
    lesson_id: "lsn-16",
    class_id: null,
    title_ar: "اختبار: مشروع محلّل الدرجات",
    title_en: "Quiz: The Grade Analyzer Project",
    due_at: null,
    created_by: "usr-teacher",
    questions: [
      {
        id: "q-16-1",
        quiz_id: "qz-16",
        position: 1,
        type: "multiple_choice",
        prompt_ar: "بأي كلمة نعرّف دالة في بايثون؟",
        prompt_en: "Which keyword defines a function in Python?",
        code_snippet: null,
        options_ar: ["def", "function", "func", "define"],
        options_en: ["def", "function", "func", "define"],
        correct_index: 0,
        explanation_ar: "بايثون تستخدم def، بينما JavaScript تستخدم function. وسطر def ينتهي بنقطتين تماماً كـ if و for.",
        explanation_en: "Python uses def, while JavaScript uses function. And the def line ends with a colon, exactly like if and for.",
        points: 10,
      },
      {
        id: "q-16-2",
        quiz_id: "qz-16",
        position: 2,
        type: "code_understanding",
        prompt_ar: "ما قيمة passed بعد انتهاء هذا الكود؟",
        prompt_en: "What is the value of passed after this code finishes?",
        code_snippet: `scores = [95, 40, 78, 55, 88]
passed = 0

for score in scores:
    if score >= 65:
        passed += 1

print(passed)`,
        options_ar: ["3", "2", "5", "1"],
        options_en: ["3", "2", "5", "1"],
        correct_index: 0,
        explanation_ar: "العلامات التي بلغت 65 أو أكثر هي 95 و 78 و 88 — ثلاث علامات. ولاحظ أن passed أُنشئ خارج الحلقة، ولو أُنشئ بداخلها لعاد صفراً في كل دورة.",
        explanation_en: "The scores at 65 or above are 95, 78, and 88 — three of them. Notice too that passed is created outside the loop; created inside, it would reset to zero on every pass.",
        points: 10,
      },
      {
        id: "q-16-3",
        quiz_id: "qz-16",
        position: 3,
        type: "true_false",
        prompt_ar: "أي سطر يأتي بعد return داخل الدالة لن يُنفَّذ.",
        prompt_en: "Any line after a return inside a function will never run.",
        code_snippet: null,
        options_ar: ["صح", "خطأ"],
        options_en: ["True", "False"],
        correct_index: 0,
        explanation_ar: "صح. ‏return تُرجع القيمة وتُنهي الدالة فوراً. لهذا نضع الحالة الأعمّ في النهاية، ونتأكد أن كل مسار في الدالة يصل إلى return.",
        explanation_en: "True. return hands back the value and ends the function immediately. That's why the most general case goes last, and why every path through the function should reach a return.",
        points: 10,
      },
    ],
  },
];
