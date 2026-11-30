import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { AnnotatedPhoto } from "@/components/site/Photo";
import {
  ContactBand,
  Container,
  Eyebrow,
  MoreLink,
  PageHeader,
  PointList,
} from "@/components/site/parts";
import { CASES } from "@/lib/content";
import { cn } from "@/lib/utils";

const TITLE = "تشخیص چشمی خرابی توربو | اکسین توربو";
const DESCRIPTION =
  "نشانه‌های ظاهری دو خرابی رایج توربوشارژر: آسیب جسم خارجی به چرخ کمپرسور و آسیب شفت و یاتاقان بر اثر کمبود روغن؛ علت‌های محتمل و بررسی‌های پیش از نصب دوباره.";

export const Route = createFileRoute("/diagnosis")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/diagnosis" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/diagnosis" }],
  }),
  component: Diagnosis,
});

const COMPARE = [
  { label: "محل آسیب", key: "where" },
  { label: "نشانهٔ اصلی", key: "sign" },
  { label: "مسیر مرتبط", key: "path" },
] as const;

function Diagnosis() {
  return (
    <>
      <PageHeader
        code="04"
        eyebrow="تشخیص چشمی"
        title="قطعهٔ آسیب‌دیده چه می‌گوید؟"
        lead="ظاهر چرخ کمپرسور و شفت، سرنخ خوبی از علت خرابی می‌دهد. دو الگوی رایج را با نشانه‌ها، علت‌های محتمل و بررسی‌های لازم پیش از نصب دوباره ببینید."
        facts={[
          { label: "الگوی A", value: CASES[0].short },
          { label: "الگوی B", value: CASES[1].short },
        ]}
      />

      {/* Side-by-side summary */}
      <section aria-labelledby="summary" className="sheet">
        <Container className="py-16 sm:py-20">
          <h2 id="summary" className="text-2xl font-extrabold sm:text-3xl">
            دو الگو در یک نگاه
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {CASES.map((c) => (
              <a
                key={c.code}
                href={`#case-${c.code}`}
                className="group block border border-border bg-card transition-colors hover:border-primary"
              >
                <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
                  <h3 className="text-lg font-bold">{c.title}</h3>
                  <span className="tech shrink-0 text-xs text-primary">CASE {c.code}</span>
                </div>
                <dl className="divide-y divide-border text-sm">
                  {COMPARE.map((row) => (
                    <div key={row.key} className="grid grid-cols-[8.5rem_1fr] gap-4 px-6 py-3.5">
                      <dt className="text-muted-foreground">{row.label}</dt>
                      <dd className="font-semibold text-steel">
                        {row.key === "sign" ? c.signs[0] : c[row.key]}
                      </dd>
                    </div>
                  ))}
                </dl>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {CASES.map((c, i) => (
        <section
          key={c.code}
          id={`case-${c.code}`}
          aria-labelledby={`case-title-${c.code}`}
          className={cn("border-b border-border", i % 2 === 1 && "bg-surface")}
        >
          <Container className="py-20 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={cn("lg:col-span-7", i % 2 === 1 && "lg:order-2")}>
                <AnnotatedPhoto
                  name={c.photo}
                  alt={c.alt}
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  callouts={c.callouts}
                  code={`CASE ${c.code}`}
                  note="تصویر نمونهٔ آموزشی است؛ شکل و شدت آسیب در هر قطعه فرق می‌کند."
                />
              </div>
              <div className="lg:col-span-5">
                <Eyebrow code={`CASE ${c.code}`}>الگوی خرابی</Eyebrow>
                <h2
                  id={`case-title-${c.code}`}
                  className="mt-5 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-[1.35]"
                >
                  {c.title}
                </h2>
                <p className="mt-5 text-muted-foreground sm:text-lg">{c.summary}</p>
                <div className="mt-9 border-r-2 border-primary bg-card px-6 py-5">
                  <h3 className="text-sm font-semibold text-primary">پیش از نصب توربوی بعدی</h3>
                  <div className="mt-4">
                    <PointList items={c.before} strong />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-14 grid gap-10 border-t border-border pt-10 md:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="text-sm font-semibold text-steel">نشانه‌های ظاهری</h3>
                <div className="mt-4">
                  <PointList items={c.signs} />
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-steel">علت‌های محتمل</h3>
                <div className="mt-4">
                  <PointList items={c.causes} />
                </div>
              </div>
            </div>
          </Container>
        </section>
      ))}

      <section className="border-b border-border">
        <Container className="py-12">
          <p className="flex max-w-3xl items-start gap-4 text-sm text-muted-foreground">
            <Info aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
            <span>
              این راهنما برای آشنایی کلی است. یک نشانه می‌تواند چند علت داشته باشد و تشخیص قطعی فقط
              با بازرسی حضوری قطعه و خودرو ممکن است.
            </span>
          </p>
          <div className="mt-8">
            <MoreLink to="/troubleshooting">عیب‌یابی از روی نشانه‌ها و کدهای خطا</MoreLink>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}