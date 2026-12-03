import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ClipboardCheck, MessageCircle } from "lucide-react";
import { useState } from "react";

import { ContactBand, Container, PageHeader, SectionHeading, cta } from "@/components/site/parts";
import { CONTACT } from "@/lib/site";

const TITLE = "انتخاب توربوشارژ مناسب خودرو | اکسین‌توربو";
const DESCRIPTION =
  "برای انتخاب توربوشارژر سازگار با خودرو، مدل، سال ساخت، کد موتور و شماره فنی توربوی قبلی را ثبت کنید تا مشخصات قطعه در اکسین‌توربو بررسی شود.";

type RequestData = {
  make: string;
  model: string;
  year: string;
  engine: string;
  partNumber: string;
  requestType: string;
  notes: string;
};

const INITIAL: RequestData = {
  make: "",
  model: "",
  year: "",
  engine: "",
  partNumber: "",
  requestType: "توربوشارژر کامل",
  notes: "",
};

export const Route = createFileRoute("/turbo-selector")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://oxinturbo.ir/turbo-selector" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/turbo-selector" }],
  }),
  component: TurboSelector,
});

function TurboSelector() {
  const [data, setData] = useState<RequestData>(INITIAL);
  const canSend = Boolean(
    data.make.trim() && data.model.trim() && data.year.trim() && data.engine.trim(),
  );
  const message = [
    "سلام، برای انتخاب توربوشارژ مناسب راهنمایی می‌خواهم.",
    `خودرو: ${data.make} ${data.model}`,
    `سال ساخت: ${data.year}`,
    `کد موتور: ${data.engine}`,
    `شماره فنی توربوی قبلی: ${data.partNumber || "نامشخص"}`,
    `نوع درخواست: ${data.requestType}`,
    `توضیحات تکمیلی: ${data.notes || "ندارد"}`,
    "در صورت نیاز، عکس پلاک توربو و تصاویر قطعه را نیز ارسال می‌کنم.",
  ].join("\n");
  const whatsappUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;

  function update<K extends keyof RequestData>(key: K, value: RequestData[K]) {
    setData((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      <PageHeader
        code="PART MATCHING"
        eyebrow="راهنمای انتخاب توربوشارژر"
        title="توربوی سازگار با خودرو را دقیق‌تر پیدا کنید"
        lead="برای بررسی سازگاری قطعه، مشخصات خودرو و موتور را ثبت کنید. انتخاب نهایی فقط پس از تطبیق شماره فنی، نسخه موتور و مشخصات توربوی نصب‌شده اعلام می‌شود."
        facts={[
          { label: "اطلاعات لازم", value: "مدل، سال و کد موتور" },
          { label: "تأیید سازگاری", value: "بررسی شماره فنی قطعه" },
        ]}
      />
      <section className="sheet border-b border-border">
        <Container className="py-14 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <SectionHeading
                code="01"
                eyebrow="ثبت مشخصات خودرو"
                title="اطلاعات خودرو را وارد کنید"
                lead="هرچه مشخصات دقیق‌تر باشد، احتمال اشتباه در انتخاب قطعه کمتر می‌شود."
              />
              <div className="mt-6 flex items-start gap-3 border border-primary/30 bg-card p-4 text-sm leading-7 text-muted-foreground">
                <ClipboardCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                <p>
                  نام خودرو به‌تنهایی برای تأیید سازگاری کافی نیست. کد موتور و شماره فنی توربو، در
                  صورت دسترسی، حتماً اعلام شوند.
                </p>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  سازنده خودرو
                  <input
                    value={data.make}
                    required
                    onChange={(event) => update("make", event.target.value)}
                    placeholder="مثلاً ایران‌خودرو، سایپا، چری"
                    className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-sm font-normal outline-none transition-colors focus:border-primary"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  مدل خودرو
                  <input
                    value={data.model}
                    required
                    onChange={(event) => update("model", event.target.value)}
                    placeholder="مثلاً سورن، شاهین، جک S5"
                    className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-sm font-normal outline-none transition-colors focus:border-primary"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  سال ساخت
                  <input
                    value={data.year}
                    required
                    onChange={(event) => update("year", event.target.value)}
                    placeholder="مثلاً ۱۴۰۲ یا 2023"
                    className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-sm font-normal outline-none transition-colors focus:border-primary"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  کد یا حجم موتور
                  <input
                    value={data.engine}
                    required
                    onChange={(event) => update("engine", event.target.value)}
                    placeholder="مثلاً EF7-TC، M15TC، 2.0 دیزل"
                    className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-sm font-normal outline-none transition-colors focus:border-primary"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  شماره فنی توربوی قبلی (در صورت وجود)
                  <input
                    value={data.partNumber}
                    onChange={(event) => update("partNumber", event.target.value)}
                    placeholder="شماره روی پلاک یا بدنه توربو"
                    dir="ltr"
                    className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-left text-sm font-normal outline-none transition-colors focus:border-primary"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  نوع قطعه موردنیاز
                  <select
                    value={data.requestType}
                    onChange={(event) => update("requestType", event.target.value)}
                    className="mt-2 min-h-12 w-full border border-border bg-background px-4 text-sm font-normal outline-none transition-colors focus:border-primary"
                  >
                    <option>توربوشارژر کامل</option>
                    <option>کارتریج (CHRA)</option>
                    <option>عملگر یا قطعات جانبی</option>
                    <option>بررسی و تشخیص شماره فنی</option>
                  </select>
                </label>
                <label className="block text-sm font-semibold sm:col-span-2">
                  توضیحات تکمیلی
                  <textarea
                    value={data.notes}
                    onChange={(event) => update("notes", event.target.value)}
                    placeholder="علائم خودرو یا اطلاعاتی که به شناسایی قطعه کمک می‌کند..."
                    rows={4}
                    className="mt-2 w-full resize-y border border-border bg-background px-4 py-3 text-sm font-normal leading-7 outline-none transition-colors focus:border-primary"
                  />
                </label>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={canSend ? whatsappUrl : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-disabled={!canSend}
                  tabIndex={canSend ? undefined : -1}
                  className={cta({ className: !canSend ? "pointer-events-none opacity-45" : "" })}
                >
                  <MessageCircle aria-hidden="true" className="size-4" />
                  ارسال مشخصات در واتساپ
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </a>
                <p className="text-xs leading-6 text-muted-foreground">
                  برای فعال شدن ارسال، سازنده، مدل، سال ساخت و کد موتور را وارد کنید.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <section className="border-b border-border">
        <Container className="py-14 sm:py-18">
          <SectionHeading
            code="02"
            eyebrow="پیش از سفارش"
            title="چطور از انتخاب اشتباه جلوگیری کنیم؟"
          />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["شماره فنی", "شماره قطعه روی پلاک توربوی قبلی را با قطعه جایگزین تطبیق دهید."],
              ["نسخه موتور", "مدل و سال خودرو کافی نیست؛ کد موتور و نسخه بازار نیز اهمیت دارد."],
              [
                "تجهیزات جانبی",
                "نوع عملگر، اتصالات روغن و آب و محل نصب باید با نمونه اصلی سازگار باشد.",
              ],
            ].map(([title, detail]) => (
              <li key={title} className="border border-border bg-card p-5">
                <h3 className="font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-7 text-xs leading-6 text-muted-foreground">
            این فرم درخواست بررسی است و کاتالوگ خودکار یا تأیید قطعی سازگاری نیست. تا زمان تطبیق
            شماره فنی و مشخصات همان موتور، سفارش قطعه را نهایی نکنید.
          </p>
        </Container>
      </section>
      <ContactBand />
    </>
  );
}
