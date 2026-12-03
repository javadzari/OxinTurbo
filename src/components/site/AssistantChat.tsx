import { useEffect, useState, type FormEvent } from "react";
import { ArrowUp, Bot, MessageCircle, Phone, X } from "lucide-react";
import { CONTACT, whatsappInquiry } from "../../lib/site";

type Message = {
  id: number;
  role: "assistant" | "user";
  text: string;
};

type AssistantStatus = {
  configured?: boolean;
  remaining?: number;
  limit?: number;
};

type AssistantResponse = {
  answer?: string;
  error?: string;
  remaining?: number;
};

const suggestions = [
  "علائم خرابی توربو چیست؟",
  "علت روغن‌ریزی توربو چیست؟",
  "کد خطای توربو را چطور بررسی کنم؟",
];

export default function AssistantChat({ onClose }: { onClose: () => void }) {
  const [value, setValue] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      text: "سلام! من دستیار فنی اکسین‌توربو هستم. برای راهنمایی اولیه درباره توربوشارژر سؤالت را بنویس.",
    },
  ]);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/assistant", { headers: { accept: "application/json" } })
      .then(async (response) => {
        const data = (await response.json()) as AssistantStatus;
        if (!active) return;
        if (!response.ok || !data.configured) {
          setStatus("unavailable");
          return;
        }
        setRemaining(typeof data.remaining === "number" ? data.remaining : 5);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("unavailable");
      });
    return () => {
      active = false;
    };
  }, []);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = value.trim();
    if (!question || status !== "ready" || remaining === 0 || isSending) return;

    setMessages((current) => [...current, { id: Date.now(), role: "user", text: question }]);
    setValue("");
    setIsSending(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = (await response.json()) as AssistantResponse;

      if (typeof data.remaining === "number") setRemaining(data.remaining);

      if (response.ok && data.answer) {
        setMessages((current) => [
          ...current,
          { id: Date.now() + 1, role: "assistant", text: data.answer as string },
        ]);
      } else {
        const messagesByError: Record<string, string> = {
          visitor_limit: "سهمیه پنج پرسش رایگان امروزت تمام شده است. برای ادامه راهنمایی، مستقیماً با اکسین‌توربو در واتساپ در ارتباط باش.",
          ip_limit: "برای جلوگیری از استفاده بیش‌ازحد، درخواست‌های این شبکه موقتاً محدود شده‌اند. برای پیگیری با اکسین‌توربو تماس بگیر.",
          daily_limit: "سهمیه روزانه دستیار تکمیل شده است. لطفاً فردا دوباره امتحان کن یا از طریق واتساپ پیام بده.",
          monthly_limit: "سقف مصرف ماهانه دستیار تکمیل شده است. برای ادامه راهنمایی از طریق واتساپ پیام بده.",
          provider_unavailable: "سرویس پاسخ‌گویی موقتاً در دسترس نیست؛ سهمیه این پیام برایت محاسبه نشده است. می‌توانی از طریق واتساپ پیام بدهی.",
          not_configured: "اتصال امن دستیار هنوز تکمیل نشده است. برای راهنمایی فعلاً از طریق واتساپ با اکسین‌توربو در ارتباط باش.",
        };
        const message = messagesByError[data.error ?? ""] ?? "پاسخ‌گویی موقتاً با مشکل روبه‌رو شد. برای راهنمایی مستقیم از واتساپ استفاده کن.";
        setMessages((current) => [...current, { id: Date.now() + 1, role: "assistant", text: message }]);
        if (data.error === "not_configured") setStatus("unavailable");
      }
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: Date.now() + 1,
          role: "assistant",
          text: "ارتباط با سرویس برقرار نشد. برای اینکه راهنمایی اشتباه ندهم، پاسخ حدسی نمی‌سازم؛ لطفاً از طریق واتساپ پیام بده.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  const canSend = status === "ready" && remaining !== 0 && !isSending;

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
            <p className="text-[11px] text-muted-foreground">راهنمای فنی توربوشارژر</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-sm border border-primary/30 px-2 py-1 text-[10px] text-primary">آزمایشی</span>
          <button type="button" onClick={onClose} aria-label="بستن گفتگو" className="rounded-sm p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
            <X size={18} />
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto p-3" aria-live="polite">
        {messages.map((message) => (
          <div key={message.id} className={message.role === "user" ? "flex justify-start" : "flex justify-end"}>
            <p className={message.role === "user" ? "max-w-[88%] rounded-sm bg-primary px-3 py-2 text-sm leading-7 text-primary-foreground" : "max-w-[92%] rounded-sm border border-border bg-background px-3 py-2 text-sm leading-7 text-foreground"}>
              {message.text}
            </p>
          </div>
        ))}

        {isSending ? (
          <p className="text-xs text-muted-foreground">در حال بررسی پرسش...</p>
        ) : null}

        {messages.length === 1 && status === "ready" ? (
          <div className="space-y-2 pt-2">
            <p className="text-xs text-muted-foreground">برای شروع یکی از موضوعات زیر را انتخاب کن:</p>
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => setValue(suggestion)} className="block w-full rounded-sm border border-border px-3 py-2 text-right text-xs text-foreground transition-colors hover:border-primary/60 hover:bg-muted">
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}

        {status === "loading" ? <p className="text-xs text-muted-foreground">در حال اتصال امن...</p> : null}
        {status === "unavailable" ? (
          <p className="rounded-sm border border-border bg-background px-3 py-2 text-xs leading-6 text-muted-foreground">
            اتصال سرویس هوشمند هنوز فعال نشده است. برای دریافت راهنمایی، مستقیماً با اکسین‌توربو در ارتباط باش.
          </p>
        ) : null}
      </div>

      <div className="border-t border-border bg-background p-3">
        {status === "ready" && remaining !== null ? (
          <p className="mb-2 text-[11px] text-muted-foreground">
            سهمیه امروز: {remaining.toLocaleString("fa-IR")} از ۵ پرسش رایگان
          </p>
        ) : null}
        <p className="mb-2 text-[10px] leading-5 text-muted-foreground">برای حفظ حریم خصوصی، شماره تماس، پلاک و اطلاعات شناسایی مشتری را وارد نکنید؛ متن پرسش برای پاسخ‌گویی به سرویس هوش مصنوعی ارسال می‌شود.</p>
        <form onSubmit={sendMessage} className="flex items-center gap-2">
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            aria-label="متن پیام"
            placeholder={status === "ready" ? "سؤالت را بنویس..." : "دستیار فعلاً در دسترس نیست"}
            disabled={!canSend}
            maxLength={1200}
            className="h-11 min-w-0 flex-1 rounded-sm border border-input bg-card px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary disabled:opacity-60"
          />
          <button type="submit" disabled={!canSend || !value.trim()} aria-label="ارسال پیام" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-40">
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
