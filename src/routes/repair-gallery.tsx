import { createFileRoute } from "@tanstack/react-router";
import { Image } from "lucide-react";

import { ContactBand, Container, PageHeader, SectionHeading } from "@/components/site/parts";

const TITLE = "نمونه تعمیرات توربوشارژ | پرونده‌های واقعی اکسین‌توربو";
const DESCRIPTION =
  "نمونه پرونده‌های تعمیر و عیب‌یابی توربوشارژر در اکسین‌توربو؛ شرح ایراد، علت شناسایی‌شده و اقدامات انجام‌شده، همراه با تصاویر واقعی قبل و بعد از تعمیر.";

const CASES = [
  {
    vehicle: "چری آریزو ۵",
    title: "محدودیت روغن‌رسانی پس از تعویض کارتریج",
    status: "علت اولیه شناسایی شده",
    summary:
      "پس از تعویض کارتریج، نشتی روغن ادامه داشت. در بررسی مسیر تغذیه، مواد چسب یا آب‌بندی روی توری اویل‌پمپ باعث محدود شدن جریان روغن‌رسانی شده بود.",
    action:
      "مسیر روغن‌رسانی و توری اویل‌پمپ باید بررسی و گرفتگی برطرف شود؛ تعویض کارتریج به‌تنهایی علت اصلی را رفع نمی‌کند.",
  },
  {
    vehicle: "سمند سورن EF7",
    title: "بررسی نشتی روغن و شیر برقی سه‌راهه",
    status: "پرونده ثبت اولیه",
    summary:
      "در این پرونده، نشتی روغن توربوشارژر همراه با نیاز به بررسی شیر برقی سه‌راهه ثبت شده است.",
    action: "نتیجه نهایی پس از تکمیل مستندات و تصاویر مراحل بررسی و تعمیر منتشر می‌شود.",
  },
  {
    vehicle: "جک S5",
    title: "کد P0234 همراه با نشتی روغن",
    status: "پرونده ثبت اولیه",
    summary:
      "کد P0234 و نشتی روغن در یک پرونده کارگاهی ثبت شده‌اند. این کد به‌تنهایی خرابی توربو را ثابت نمی‌کند.",
    action:
      "فشار بوست درخواستی و واقعی، مسیر کنترل عملگر، مسیر روغن و تهویه کارتر باید متناسب با نسخه موتور بررسی شوند.",
  },
  {
    vehicle: "شاهین توربو",
    title: "بررسی کد خطای P0237",
    status: "پرونده ثبت اولیه",
    summary: "کد P0237 در آرشیو عیب‌یابی کارگاه ثبت شده است.",
    action:
      "پیش از نتیجه‌گیری درباره توربو، تغذیه و اتصال بدنه حسگر، سیم‌کشی، سوکت و داده فشار بررسی شوند.",
  },
  {
    vehicle: "سمند سورن",
    title: "بررسی کد خطای P0238",
    status: "پرونده ثبت اولیه",
    summary: "کد P0238 در آرشیو کارگاه ثبت شده است.",
    action:
      "ابتدا مدار حسگر، سوکت، سیم‌کشی و داده فشار بررسی شود؛ کد خطا به‌تنهایی دلیل تعویض توربو نیست.",
  },
] as const;

export const Route = createFileRoute("/repair-gallery")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://oxinturbo.ir/repair-gallery" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/repair-gallery" }],
  }),
  component: RepairGallery,
});

function RepairGallery() {
  return (
    <>
      <PageHeader
        code="WORKSHOP ARCHIVE"
        eyebrow="نمونه تعمیرات اکسین‌توربو"
        title="پرونده‌های واقعی عیب‌یابی و تعمیر توربو"
        lead="در این بخش، ایراد اولیه، علت‌های شناسایی‌شده و اقدامات تعمیراتی هر پرونده ثبت می‌شود. هر مورد فقط به اندازه اطلاعات و مستندات موجود شرح داده شده است."
        facts={[
          { label: "مبنای محتوا", value: "پرونده‌های ثبت‌شده کارگاه" },
          { label: "مستندسازی", value: "شرح فنی + تصاویر واقعی" },
        ]}
      />
      <section className="border-b border-border">
        <Container className="py-10 sm:py-14">
          <div className="border-r-2 border-primary bg-card px-5 py-5 sm:px-7">
            <h2 className="font-extrabold">مقایسه قبل و بعد تعمیر</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              جایگاه تصاویر مشخص شده است؛ عکس‌های واقعی هر تعمیر پس از ثبت تصاویر پیش از کار، پس از
              تعمیر و نتیجه بررسی نهایی در این صفحه قرار می‌گیرند. از تصاویر ساختگی یا نامرتبط
              استفاده نمی‌کنیم.
            </p>
          </div>
        </Container>
      </section>
      <section aria-labelledby="cases" className="sheet">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="cases"
            code="01"
            eyebrow="آرشیو پرونده‌ها"
            title="نمونه‌های ثبت‌شده در کارگاه"
            lead="پرونده‌ها بر اساس ایراد واقعی ثبت‌شده دسته‌بندی شده‌اند. مواردی که هنوز مستندات کامل ندارند، با وضعیت ثبت اولیه مشخص شده‌اند."
          />
          <div className="mt-10 space-y-6">
            {CASES.map((item, index) => (
              <article key={item.vehicle + item.title} className="border border-border bg-card">
                <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border p-5 sm:p-7">
                  <div>
                    <p className="tech text-xs text-primary">
                      CASE {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-muted-foreground">
                      {item.vehicle}
                    </p>
                    <h3 className="mt-1 text-xl font-extrabold">{item.title}</h3>
                  </div>
                  <span className="border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                    {item.status}
                  </span>
                </header>
                <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-2">
                  <div className="grid grid-cols-2 gap-3">
                    {["تصویر قبل از تعمیر", "تصویر پس از تعمیر"].map((label) => (
                      <div
                        key={label}
                        className="flex min-h-36 flex-col items-center justify-center border border-dashed border-border bg-background px-3 py-5 text-center"
                      >
                        <Image aria-hidden="true" className="size-6 text-muted-foreground" />
                        <span className="mt-3 text-xs font-semibold text-muted-foreground">
                          {label}
                        </span>
                        <span className="mt-1 text-[11px] text-muted-foreground">
                          در انتظار تصویر واقعی
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-sm font-bold text-steel">شرح ایراد و بررسی</h4>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.summary}</p>
                    </div>
                    <div className="border-r-2 border-primary bg-background px-4 py-3">
                      <h4 className="text-sm font-bold text-primary">اقدام یا گام بررسی</h4>
                      <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.action}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 max-w-4xl text-xs leading-6 text-muted-foreground">
            شرح پرونده‌ها آموزشی است و جایگزین بررسی خودرو، اطلاعات دیاگ و دستورالعمل تعمیراتی
            سازنده نیست. نتیجه هر تعمیر فقط پس از تکمیل مستندات همان خودرو منتشر می‌شود.
          </p>
        </Container>
      </section>
      <ContactBand />
    </>
  );
}
