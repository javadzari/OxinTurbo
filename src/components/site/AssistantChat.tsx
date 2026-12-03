import { useState, type FormEvent } from "react";
import { ArrowUp, Bot, MessageCircle, Phone, X } from "lucide-react";
import { CONTACT, whatsappInquiry } from "../../lib/site";

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

const suggestions = ["علائم خرابی توربو چیست؟", "علت روغن‌ریزی توربو چیست؟", "کد خطای توربو را چطور بررسی کنم؟"];

export default function AssistantChat({ onClose }: { onClose: () => void }) {
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      text: "سلام! من دستیار اکسین‌توربو هستم. می‌توانم برای پیدا کردن مسیر درست عیب‌یابی توربوشارژر راهنمایی‌ات کنم. این نسخه فعلاً نمایشی است و هنوز به موتور هوش مصنوعی متصل نشده.",
    },
  ]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = value.trim();
    if (!question) return;

    setMessages((current) => [
      ...current,
      { id: Date.now(), role: "user", text: question },
      {
        id: Date.now() + 1,
        role: "assistant",
        text: "پیامت دریافت شد. در نسخه نهایی، پاسخ بر اساس محتوای فنی اکسین‌توربو و دانش تخصصی توربوشارژر تولید می‌شود. برای بررسی مورد واقعی یا دریافت راهنمایی مستقیم، می‌توانی همین حالا با خود اکسین‌توربو در ارتباط باشی.",
      },
    ]);
    setValue("");
  }

  function chooseSuggestion(question: string) {
    setValue(question);
  }

  return (
    <section
      aria-label="دستیار اکسین‌توربو"
      className="fixed bottom-[calc(6rem+4.25rem)] left-3 z-50 flex h-[min(34rem,calc(100dvh-9rem))] w-[min(22rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-sm border border-border bg-card shadow-2xl sm:bottom-24 sm:left-6"
      dir="rtl"
    >
      <header className="flex items-center justify-between border-b border-border bg-background px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-primary/15 text-primary">
            <Bot size={20} />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">دستیار اکسین‌توربو</p>
            <p className="text-[11px] text-muted-foreground">راهنمای تخصصی توربوشارژر</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-sm border border-primary/30 px-2 py-1 text-[10px] text-primary">نسخه آزمایشی</span>
          <button type="button" onClick={onClose} aria-label="بستن گفتگو" className="rounded-sm p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <X size={18} />
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {messages.map((message) => (
          <div key={message.id} className={message.role === "user" ? "flex justify-start" : "flex justify-end"}>
            <p className={message.role === "user" ? "max-w-[88%] rounded-sm bg-primary px-3 py-2 text-sm leading-7 text-primary-foreground" : "max-w-[92%] rounded-sm border border-border bg-background px-3 py-2 text-sm leading-7 text-foreground"}>
              {message.text}
            </p>
          </div>
        ))}

        {messages.length === 1 ? (
          <div className="space-y-2 pt-2">
            <p className="text-xs text-muted-foreground">برای شروع یکی از موضوعات زیر را انتخاب کن:</p>
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => chooseSuggestion(suggestion)} className="block w-full rounded-sm border border-border px-3 py-2 text-right text-xs text-foreground transition-colors hover:border-primary/60 hover:bg-muted">
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="border-t border-border bg-background p-3">
        <form onSubmit={sendMessage} className="flex items-center gap-2">
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-label="متن پیام"
            placeholder="سؤالت را بنویس..."
            className="h-11 min-w-0 flex-1 rounded-sm border border-input bg-card px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
          />
          <button type="submit" disabled={!value.trim()} aria-label="ارسال پیام" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-40">
            <ArrowUp size={19} />
          </button>
        </form>
        <div className="mt-3 flex items-center justify-between gap-2">
          <a href={CONTACT.tel} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary">
            <Phone size={13} />
            تماس مستقیم
          </a>
          <a href={whatsappInquiry("راهنمایی فنی توربوشارژر")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline">
            <MessageCircle size={13} />
            ارتباط با اکسین‌توربو
          </a>
        </div>
      </div>
    </section>
  );
}
