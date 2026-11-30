import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { AnnotatedPhoto } from "@/components/site/Photo";
import {
  ContactBand,
  Container,
  PageHeader,
  SectionHeading,
  type PagePath,
} from "@/components/site/parts";
import { COMPONENTS, DISTINCTIONS, pad } from "@/lib/content";

const TITLE = "راهنمای فنی توربوشارژر: سازوکار و اجزا | OxinTurbo";
const DESCRIPTION =
  "توربوشارژر چگونه کار می‌کند؟ کمپرسور، توربین، کارتریج (CHRA)، وست‌گیت، عملگر، مسیر روغن و آب و اینترکولر، به‌همراه تفاوت اصطلاح‌های شبیه به هم.";

const PARTS = [
  { x: 27, y: 49, label: "چرخ کمپرسور" },
  { x: 51, y: 13, label: "خروجی هوای فشرده" },
  { x: 50.5, y: 31, label: "ورودی روغن محفظهٔ میانی" },
  { x: 76, y: 17, label: "عملگر وست‌گیت" },
  { x: 81, y: 68, label: "فلنج پوستهٔ توربین" },
] as const;

const FLOW = ["فیلتر هوا", "کمپرسور", "اینترکولر", "موتور", "توربین", "اگزوز"] as const;

const HUB: readonly { to: PagePath; title: string; text: string }[] = [
  { to: "/technologies", title: "انواع توربو", text: "وست‌گیت، هندسهٔ متغیر، توئین‌اسکرول، توئین‌توربو، بال‌برینگ و ای‌توربو." },
  { to: "/installation", title: "راهنمای نصب", text: "هفت گام، از ریشه‌یابی خرابی قبلی تا آزمون جاده." },
  { to: "/mistakes", title: "خطاهای رایج نصب", text: "اشتباه‌هایی که توربوی سالم را زود از کار می‌اندازد." },
  { to: "/troubleshooting", title: "عیب‌یابی از روی نشانه", text: "دود، بوست، صدا، نشتی روغن و کدهای خطا." },
  { to: "/diagnosis", title: "تشخیص چشمی", text: "ظاهر چرخ کمپرسور و شفت آسیب‌دیده چه می‌گوید." },
  { to: "/faq", title: "پرسش‌های متداول", text: "پاسخ کوتاه به پرسش‌های پرتکرار." },
  { to: "/glossary", title: "واژه‌نامه", text: "معنای اصطلاح‌های فنی توربو به زبان ساده." },
];

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/guide" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/guide" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        code="03"
        eyebrow="راهنمای فنی"
        title="توربوشارژر چگونه کار می‌کند"
        lead="از مسیر هوا و گاز اگزوز تا تک‌تک اجزا. شناخت همین اصول، عیب‌یابی درست و نصب بی‌دردسر را ممکن می‌کند."
        facts={[
          { label: "در این صفحه", value: "سازوکار، اجزا، اصطلاح‌های مشابه" },
          { label: "ادامه", value: "نصب، عیب‌یابی، واژه‌نامه" },
        ]}
      />

      <section aria-labelledby="basics" className="sheet">
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="basics" code="01" eyebrow="اصول کار" title="انرژی اگزوز، هوای بیشتر" />
            <div className="mt-7 space-y-5 text-muted-foreground sm:text-lg">
              <p>
                موتور برای سوزاندن سوخت بیشتر به هوای بیشتر نیاز دارد. توربوشارژر از انرژی گاز اگزوز،
                که در غیر این صورت هدر می‌رود، برای فشرده کردن هوای ورودی استفاده می‌کند.
              </p>
              <p>
                گاز اگزوز چرخ توربین را می‌چرخاند. توربین با یک شفت به چرخ کمپرسور وصل است؛ کمپرسور
                هوا را از فیلتر می‌کشد، فشرده می‌کند و از راه اینترکولر به موتور می‌فرستد.
              </p>
              <p>
                شفت با دور بسیار بالا و روی لایهٔ نازکی از روغن می‌چرخد. به همین دلیل روغن تمیز و
                کافی، هوای ورودی بدون ذره و کنترل درست بوست، سه شرط اصلی سلامت توربو هستند.
              </p>
            </div>
            <h3 className="mt-10 text-sm font-semibold text-steel">مسیر جریان</h3>
            <ol className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-3 text-sm">
              {FLOW.map((f, i) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="border border-border bg-card px-3 py-1.5 font-semibold">{f}</span>
                  {i < FLOW.length - 1 ? (
                    <ArrowLeft aria-hidden="true" className="size-4 text-primary" />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7">
            <AnnotatedPhoto
              name="hero"
              alt="مجموعهٔ کامل توربوشارژر با پوستهٔ آلومینیومی کمپرسور، پوستهٔ چدنی توربین و عملگر وست‌گیت"
              sizes="(min-width: 1024px) 700px, 100vw"
              callouts={PARTS}
              code="FIG. 01"
            />
          </div>
        </Container>
      </section>

      <section aria-labelledby="components" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="components"
            code="02"
            eyebrow="اجزا"
            title="هر قطعه چه کاری می‌کند"
            lead="هشت جزئی که در عیب‌یابی و تعمیر توربو بیشتر با آن‌ها سروکار دارید."
          />
          <ul className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {COMPONENTS.map((c, i) => (
              <li key={c.id} id={c.id} className="reveal scroll-mt-24 bg-background p-6 sm:p-7">
                <p className="tech text-xs text-primary">{pad(i + 1)}</p>
                <h3 className="mt-3 text-xl font-extrabold">{c.fa}</h3>
                <p className="tech mt-1 text-right text-[11px] text-muted-foreground">{c.en}</p>
                <p className="mt-4 text-[15px] text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="terms" className="sheet">
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              id="terms"
              code="03"
              eyebrow="اصطلاح‌های مشابه"
              title="این‌ها را با هم اشتباه نگیرید"
              lead="چند جفت اصطلاح که شبیه به نظر می‌رسند ولی یکی نیستند."
            />
          </div>
          <dl className="divide-y divide-border border-y border-border lg:col-span-8">
            {DISTINCTIONS.map((d) => (
              <div key={d.a} className="grid gap-3 py-6 sm:grid-cols-[15rem_1fr] sm:gap-8">
                <dt className="flex flex-wrap items-center gap-2.5 font-extrabold">
                  <span>{d.a}</span>
                  <span className="tech text-xs font-normal text-primary">≠</span>
                  <span>{d.b}</span>
                </dt>
                <dd className="text-muted-foreground">{d.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="more" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading id="more" code="04" eyebrow="ادامهٔ راهنما" title="از اینجا به کجا بروید" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HUB.map((h) => (
              <li key={h.to} className="flex">
                <Link
                  to={h.to}
                  className="lift group flex flex-1 flex-col border border-border bg-card p-6 sm:p-7"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="text-xl font-extrabold">{h.title}</span>
                    <ArrowLeft
                      aria-hidden="true"
                      className="size-5 shrink-0 text-line transition-all group-hover:-translate-x-1 group-hover:text-primary"
                    />
                  </span>
                  <span className="mt-3 text-[15px] text-muted-foreground">{h.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}