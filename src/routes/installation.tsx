import { createFileRoute } from "@tanstack/react-router";

import { Notice } from "@/components/site/blocks";
import { ContactBand, Container, Figure, MoreLink, PageHeader } from "@/components/site/parts";
import { MODEL_SPECIFIC_NOTE, STEPS, pad } from "@/lib/content";

const TITLE = "راهنمای هفت‌گام نصب توربوشارژر | OxinTurbo";
const DESCRIPTION =
  "روند هفت‌گام نصب توربوشارژر: ریشه‌یابی خرابی قبلی، تمیزکاری مسیر هوا و اینترکولر، تأیید تغذیه و برگشت روغن، پرایم کردن، نصب با مشخصات سازنده، استارت اول و آزمون جاده.";

export const Route = createFileRoute("/installation")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/installation" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/installation" }],
  }),
  component: Installation,
});

function Installation() {
  return (
    <>
      <PageHeader
        code="03"
        eyebrow="راهنمای نصب"
        title="هفت گام نصب اصولی توربو"
        lead="توربوی سالم در کنار روغن آلوده، مسیر گرفته یا ایراد حل‌نشدهٔ قبلی دوام نمی‌آورد. این روند، از ریشه‌یابی تا آزمون جاده را به ترتیب پوشش می‌دهد."
        facts={[
          { label: "پیش از نصب", value: "گام‌های ۱ تا ۴" },
          { label: "نصب و پس از آن", value: "گام‌های ۵ تا ۷" },
        ]}
      />

      <section aria-labelledby="procedure" className="sheet">
        <Container className="pt-16 sm:pt-24">
          <Notice title="مقادیر هر مدل متفاوت است">{MODEL_SPECIFIC_NOTE}</Notice>
        </Container>
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16">
          <nav aria-label="فهرست گام‌ها" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28">
              <h2 id="procedure" className="text-sm font-semibold text-steel">
                روند نصب
              </h2>
              <ol className="mt-5 border-r border-border">
                {STEPS.map((s, i) => (
                  <li key={s.short}>
                    <a
                      href={`#step-${i + 1}`}
                      className="-mr-px flex items-baseline gap-3 border-r border-transparent py-2.5 pr-5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <span className="tech text-xs">{pad(i + 1)}</span>
                      {s.short}
                    </a>
                  </li>
                ))}
              </ol>
              <div className="mt-8">
                <MoreLink to="/mistakes">خطاهای رایج نصب</MoreLink>
              </div>
            </div>
          </nav>

          <ol className="lg:col-span-9">
            {STEPS.map((s, i) => (
              <li
                key={s.title}
                id={`step-${i + 1}`}
                className="reveal grid gap-5 border-b border-border py-10 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[6.5rem_1fr] sm:gap-8 sm:py-12"
              >
                <span className="tech text-5xl font-medium leading-none text-primary sm:text-6xl">
                  {pad(i + 1)}
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold sm:text-3xl">{s.title}</h3>
                  <p className="mt-4 max-w-2xl text-muted-foreground sm:text-lg">{s.text}</p>
                  <p className="mt-6 flex max-w-2xl items-start gap-4 border border-border bg-card px-5 py-4 text-[15px]">
                    <span className="tech mt-1 shrink-0 border border-primary px-1.5 text-[10px] leading-5 text-primary">
                      CHECK
                    </span>
                    <span>{s.check}</span>
                  </p>
                  {i === 2 ? (
                    <Figure
                      className="mt-8 max-w-2xl"
                      name="oil-line"
                      alt="لولهٔ تغذیهٔ روغن بسته‌شده روی محفظهٔ میانی توربوشارژر، کنار واشرهای مسی نو و واشر فلزی"
                      sizes="(min-width: 1024px) 672px, 100vw"
                      caption="لولهٔ تغذیهٔ روغن روی محفظهٔ میانی و واشرهای نو"
                      code="STEP 03"
                    />
                  ) : null}
                  {i === 3 ? (
                    <Figure
                      className="mt-8 max-w-2xl"
                      name="priming"
                      alt="ریختن روغن موتور تمیز در ورودی روغن توربوشارژر پیش از نصب"
                      sizes="(min-width: 1024px) 672px, 100vw"
                      caption="پرایم کردن توربو با روغن تمیز"
                      code="STEP 04"
                    />
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-border">
        <Container className="grid gap-8 py-16 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-8">
            <h2 className="text-sm font-semibold text-primary">یادآوری</h2>
            <p className="mt-3 text-lg text-steel sm:text-xl sm:leading-[1.9]">
              این راهنما کلی است و جایگزین دستورالعمل سازنده نیست. گشتاور، گرید روغن، روش پرایم و
              فاصلهٔ سرویس هر خودرو را از مستندات سازندهٔ همان خودرو یا توربو بگیرید.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-left">
            <MoreLink to="/mistakes">خطاهای رایج نصب را ببینید</MoreLink>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}