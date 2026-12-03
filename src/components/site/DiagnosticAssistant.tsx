import { useState } from "react";
import { ArrowLeft, RotateCcw, MessageCircle, ShieldAlert } from "lucide-react";

import { SYMPTOMS } from "@/lib/content";
import { whatsappInquiry } from "@/lib/site";

/**
 * A symptom-led first-pass guide. It does not diagnose a vehicle or replace
 * inspection; all guidance is drawn from the reviewed troubleshooting content.
 */
export function DiagnosticAssistant() {
  const [selectedId, setSelectedId] = useState<(typeof SYMPTOMS)[number]["id"] | null>(null);
  const selected = SYMPTOMS.find((symptom) => symptom.id === selectedId);

  return (
    <section aria-labelledby="diagnostic-assistant-title" className="border-y border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="tech text-xs text-primary">INTERACTIVE DIAGNOSTIC · 01</p>
            <h2 id="diagnostic-assistant-title" className="mt-4 text-2xl font-black leading-relaxed sm:text-3xl">
              راهنمای تعاملی عیب‌یابی
            </h2>
            <p className="mt-4 text-sm leading-8 text-muted-foreground sm:text-base">
              نشانه‌ای را که روی خودرو مشاهده می‌کنید انتخاب کنید تا علت‌های محتمل و مواردی را که باید بررسی شوند ببینید.
            </p>
            <div className="mt-6 flex items-start gap-3 border border-primary/35 bg-primary/[0.06] p-4 text-sm leading-7 text-muted-foreground">
              <ShieldAlert aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
              <p>
                این راهنما برای بررسی اولیه است؛ نشانه یا کد خطا به‌تنهایی خرابی توربو را ثابت نمی‌کند. تشخیص قطعی به بررسی همان خودرو نیاز دارد.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="mb-4 text-sm font-bold text-steel">۱. نشانه خودرو را انتخاب کنید</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {SYMPTOMS.map((symptom) => (
                <button
                  key={symptom.id}
                  type="button"
                  aria-pressed={selectedId === symptom.id}
                  onClick={() => setSelectedId(symptom.id)}
                  className={`flex min-h-14 items-center justify-between gap-3 border px-4 py-3 text-right text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    selectedId === symptom.id
                      ? "border-primary bg-primary/[0.08] text-foreground"
                      : "border-border bg-card text-steel hover:border-primary/60"
                  }`}
                >
                  <span>{symptom.title}</span>
                  <span className="tech shrink-0 text-[10px] text-primary">{symptom.tag}</span>
                </button>
              ))}
            </div>

            {selected ? (
              <div aria-live="polite" className="mt-6 border border-border bg-card">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
                  <div>
                    <p className="tech text-[10px] text-primary">SELECTED SYMPTOM</p>
                    <h3 className="mt-1 text-lg font-extrabold">{selected.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-primary"
                  >
                    <RotateCcw aria-hidden="true" className="size-4" />
                    شروع دوباره
                  </button>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="leading-8 text-muted-foreground">{selected.what}</p>
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-bold text-steel">علت‌های احتمالی</h4>
                      <ul className="mt-3 space-y-2.5 text-sm leading-7 text-muted-foreground">
                        {selected.causes.map((cause) => (
                          <li key={cause} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-primary" />
                            <span>{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-steel">مواردی که باید بررسی شوند</h4>
                      <ul className="mt-3 space-y-2.5 text-sm leading-7 text-muted-foreground">
                        {selected.checks.map((check) => (
                          <li key={check} className="flex gap-2.5">
                            <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-primary" />
                            <span>{check}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 border-r-2 border-primary bg-background px-4 py-4">
                    <p className="text-xs font-bold text-primary">گام بعدی پیشنهادی</p>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{selected.next}</p>
                  </div>
                  <a
                    href={whatsappInquiry(`عیب‌یابی اولیه؛ نشانه: ${selected.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-glow"
                  >
                    <MessageCircle aria-hidden="true" className="size-4" />
                    ارسال این نشانه برای اکسین‌توربو
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </a>
                </div>
              </div>
            ) : (
              <p className="mt-5 border border-dashed border-border px-5 py-4 text-sm text-muted-foreground">
                پس از انتخاب نشانه، راهنمای بررسی مربوط به آن در همین قسمت نمایش داده می‌شود.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
