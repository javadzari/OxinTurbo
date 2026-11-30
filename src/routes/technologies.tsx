import { createFileRoute } from "@tanstack/react-router";

import { Notice } from "@/components/site/blocks";
import {
  ContactBand,
  Container,
  Figure,
  MoreLink,
  PageHeader,
  SectionHeading,
} from "@/components/site/parts";
import { TECHNOLOGIES, TYPES_NOTE, pad } from "@/lib/content";

const TITLE = "انواع توربوشارژر | OxinTurbo";
const DESCRIPTION =
  "مقایسهٔ شش فناوری توربوشارژر: وست‌گیت ثابت، هندسهٔ متغیر VGT/VNT، توئین‌اسکرول، توئین‌توربو، ای‌توربو و بال‌برینگ؛ سازوکار و نکتهٔ سرویس هر کدام.";

export const Route = createFileRoute("/technologies")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/technologies" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/technologies" }],
  }),
  component: Technologies,
});

function Technologies() {
  return (
    <>
      <PageHeader
        code="02"
        eyebrow="انواع توربو"
        title="انواع توربوشارژر و تفاوت آن‌ها"
        lead="وست‌گیت، هندسهٔ متغیر، توئین‌اسکرول، توئین‌توربو، ای‌توربو و بال‌برینگ. هر نام به یک جنبه از طراحی اشاره دارد و شیوهٔ بازرسی خودش را می‌خواهد."
        facts={[
          { label: "موضوع", value: "شش طراحی رایج توربو" },
          { label: "برای هر طراحی", value: "سازوکار، ویژگی، نکتهٔ سرویس" },
        ]}
      />

      <nav aria-label="فهرست فناوری‌ها" className="border-b border-border bg-surface">
        <Container>
          <ul className="-mx-5 flex gap-px overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {TECHNOLOGIES.map((t, i) => (
              <li key={t.id} className="shrink-0">
                <a
                  href={`#${t.id}`}
                  className="flex items-center gap-2.5 px-4 py-4 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  <span className="tech text-[11px] text-line">{pad(i + 1)}</span>
                  {t.fa}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <section aria-labelledby="compare" className="sheet">
        <Container className="py-16 sm:py-24">
          <Notice title="این دسته‌ها جدا از هم نیستند" className="mb-12">
            {TYPES_NOTE}
          </Notice>
          <h2 id="compare" className="sr-only">
            مقایسهٔ فناوری‌ها
          </h2>
          <div
            aria-hidden="true"
            className="hidden border-b border-line pb-4 text-sm font-semibold text-steel lg:grid lg:grid-cols-12 lg:gap-10"
          >
            <span className="col-span-3">فناوری</span>
            <span className="col-span-4">سازوکار</span>
            <span className="col-span-2">ویژگی</span>
            <span className="col-span-3">نکتهٔ سرویس</span>
          </div>
          <ol>
            {TECHNOLOGIES.map((t, i) => (
              <li key={t.id} id={t.id} className="reveal border-b border-border">
                <article className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
                  <header className="lg:col-span-3">
                    <span className="tech text-sm text-primary">{pad(i + 1)}</span>
                    <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">{t.fa}</h3>
                    <p className="tech mt-2 text-right text-xs text-muted-foreground">{t.en}</p>
                    <p className="mt-3 text-sm text-steel">{t.axis}</p>
                  </header>
                  <div className="lg:col-span-4">
                    <h4 className="text-sm font-semibold text-steel lg:sr-only">سازوکار</h4>
                    <p className="mt-2 text-muted-foreground lg:mt-0">{t.how}</p>
                  </div>
                  <div className="lg:col-span-2">
                    <h4 className="text-sm font-semibold text-steel lg:sr-only">ویژگی</h4>
                    <p className="mt-2 text-muted-foreground lg:mt-0">{t.trait}</p>
                  </div>
                  <div className="border-r-2 border-primary bg-card px-5 py-4 lg:col-span-3 lg:self-start">
                    <h4 className="text-sm font-semibold text-primary lg:sr-only">نکتهٔ سرویس</h4>
                    <p className="mt-2 lg:mt-0">{t.service}</p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-border">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow="نمای نزدیک" title="چرا نوع توربو در تعمیر مهم است" />
            </div>
            <div className="space-y-5 text-muted-foreground sm:text-lg lg:col-span-7 lg:pt-12">
              <p>
                نشانه‌ای مثل افت قدرت در توربوی وست‌گیتی، هندسهٔ متغیر یا سامانهٔ دوتوربو می‌تواند
                دلیل متفاوتی داشته باشد. به همین دلیل پیش از هر تصمیم، نوع توربو و اجزای کنترلی آن
                مشخص می‌شود.
              </p>
              <p>
                توضیحات این صفحه کلی است و جزئیات هر مدل به طراحی سازندهٔ همان توربو و خودرو بستگی
                دارد.
              </p>
            </div>
          </div>
          <div className="mt-10">
            <MoreLink to="/guide">اجزای توربو و اصطلاح‌های شبیه به هم</MoreLink>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <Figure
              name="wastegate"
              alt="توربوشارژر با عملگر وست‌گیت و میلهٔ رابط روی میز کار فولادی"
              sizes="(min-width: 768px) 46vw, 100vw"
              caption="عملگر و میلهٔ رابط وست‌گیت"
              code="WASTEGATE"
              className="[&_img]:aspect-[4/3] [&_img]:object-cover"
            />
            <Figure
              name="vgt"
              alt="حلقهٔ پره‌های متحرک توربوی هندسهٔ متغیر پیرامون چرخ توربین"
              sizes="(min-width: 768px) 46vw, 100vw"
              caption="حلقهٔ پره‌های متحرک پیرامون چرخ توربین"
              code="VGT / VNT"
            />
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}