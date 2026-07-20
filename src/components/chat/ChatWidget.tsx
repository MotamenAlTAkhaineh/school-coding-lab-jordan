"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send, ShieldCheck, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";
import type { ChatTurn, Lang, Role } from "@/types";
import type { ChatResponse } from "@/lib/data/actions";

interface Props {
  role: Role;
  sendMessage: (turns: ChatTurn[], lang: Lang) => Promise<ChatResponse>;
}

/** Starter questions per role — bilingual, defined here rather than the dict
 *  because they're full sentences, not labels. */
const SUGGESTIONS: Record<Role, { ar: string; en: string }[]> = {
  student: [
    { ar: "ما الفرق بين ol و ul؟", en: "What's the difference between ol and ul?" },
    { ar: "كيف أجمع نقاطاً؟", en: "How do I earn points?" },
    { ar: "كودي لا يعمل، ماذا أفعل؟", en: "My code doesn't work — what do I do?" },
    { ar: "اشرح لي الحلقات ببساطة", en: "Explain loops simply" },
  ],
  teacher: [
    { ar: "كيف أنشئ شعبة وأضيف طلاباً؟", en: "How do I create a class and add students?" },
    { ar: "كيف أولّد اختباراً من درس؟", en: "How do I generate a quiz from a lesson?" },
    { ar: "أين أرى الأخطاء الشائعة؟", en: "Where do I see common mistakes?" },
    { ar: "كيف أوقف التلميحات الذكية؟", en: "How do I turn off AI hints?" },
  ],
  admin: [
    { ar: "كيف أقرأ تقرير أداء الشعب؟", en: "How do I read the class report?" },
    { ar: "ما سياسة خصوصية بيانات الطلاب؟", en: "What's the student data privacy policy?" },
    { ar: "كيف نطبّق المنصة في مدرستنا؟", en: "How do we roll the platform out?" },
  ],
};

const ROLE_GRADIENT: Record<Role, string> = {
  student: "from-brand-600 to-brand-700",
  teacher: "from-violet-600 to-violet-700",
  admin: "from-slate-700 to-slate-800",
};

interface Message extends ChatTurn {
  engine?: "claude" | "openai" | "demo";
}

export function ChatWidget({ role, sendMessage }: Props) {
  const { t, lang, pick } = useI18n();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function ask(text: string) {
    const content = text.trim();
    if (!content || pending) return;

    const nextMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setInput("");
    setPending(true);

    try {
      const reply = await sendMessage(
        nextMessages.map(({ role: r, content: c }) => ({ role: r, content: c })),
        lang,
      );
      setMessages((m) => [...m, { role: "assistant", content: reply.text, engine: reply.engine }]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            lang === "ar"
              ? "حدث خطأ مؤقت. جرّب مرة أخرى بعد لحظات."
              : "Something went wrong — try again in a moment.",
          engine: "demo",
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={t("chat.title")}
        className={cn(
          "fixed bottom-5 end-5 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lift transition hover:scale-105",
          "bg-gradient-to-br",
          ROLE_GRADIENT[role],
        )}
      >
        {open ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
        {!open && (
          <span className="absolute -top-0.5 end-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 end-5 z-50 flex h-[min(560px,calc(100vh-8rem))] w-[min(380px,calc(100vw-2.5rem))] animate-pop flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          {/* Header */}
          <div className={cn("bg-gradient-to-l p-4 text-white", ROLE_GRADIENT[role])}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <Bot className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-bold">{t("chat.title")}</p>
                <p className="truncate text-xs opacity-80">{t("chat.subtitle")}</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            <Bubble role="assistant">{t(`chat.intro.${role}`)}</Bubble>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS[role].map((s, i) => (
                  <button
                    key={i}
                    onClick={() => ask(pick(s.ar, s.en))}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-600 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                  >
                    {pick(s.ar, s.en)}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <Bubble key={i} role={m.role} engine={m.engine}>
                {m.content}
              </Bubble>
            ))}

            {pending && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-es-md bg-slate-100 px-4 py-3 text-slate-500">
                  <span className="typing-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* The transparency line: students know the teacher sees this. */}
          <p className="flex items-center gap-1.5 border-t border-slate-100 bg-slate-50 px-4 py-1.5 text-[11px] text-slate-400">
            <ShieldCheck className="h-3 w-3 shrink-0 text-emerald-500" />
            {role === "student" ? t("chat.logged") : t("chat.scope")}
          </p>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 border-t border-slate-100 p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("chat.placeholder")}
              maxLength={500}
              className="field flex-1 py-2"
            />
            <button
              type="submit"
              disabled={pending || !input.trim()}
              aria-label={t("chat.send")}
              className="btn-primary h-10 w-10 shrink-0 rounded-xl p-0"
            >
              <Send className="h-4 w-4 flip-x" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

function Bubble({
  role,
  engine,
  children,
}: {
  role: "user" | "assistant";
  engine?: "claude" | "openai" | "demo";
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const isUser = role === "user";

  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser ? "rounded-ee-md bg-brand-600 text-white" : "rounded-es-md bg-slate-100 text-slate-700",
        )}
      >
        {children}
        {engine && !isUser && (
          <span className="mt-1.5 block text-[10px] font-medium text-slate-400">
            {t(`chat.engine.${engine}`)}
          </span>
        )}
      </div>
    </div>
  );
}
