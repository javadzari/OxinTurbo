import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ListChecks, MapPin, MessagesSquare, Wrench } from "lucide-react";

import { CaseList, FaqList, Notice, SymptomIndex } from "@/components/site/blocks";
import { Legend, Photo, Pins } from "@/components/site/Photo";
import {
  ContactBand,
  Container,
  Eyebrow,
  MoreLink,
  SectionHeading,
  cta,
} from "@/components/site/parts";
import { TechExplorer } from "@/components/site/TechExplorer";
import {
  CASES_NOTICE,
  COMPONENTS,
  FAQ,
  MODEL_SPECIFIC_NOTE,
  PROOF,
  SERVICES,
  STEPS,
  SYMPTOM_NOTICE,
  TYPES_NOTE,
  pad,
} from "@/lib/content";
import { CONTACT } from "@/lib/site";

const TITLE = "OxinTurbo (ایران توربو) | تعمیر و فروش توربو شارژ در اهواز";
const DESCRIPTION =
  "تعمیر توربو شارژ در اهواز توسط اکسین‌توربو؛ بازسازی و عیب‌یابی تخصصی انواع توربوشارژر خودروهای سواری و دیزلی، همراه با فروش توربو و قطعات و مشاوره فنی.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://oxinturbo.ir/" },
      { property: "og:image", content: "https://oxinturbo.ir/images/oxin-hero-1200.webp" },
      { property: "og:image:alt", content: "نمای فنی توربوشارژر با هویت بصری اکسین‌توربو" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "https://oxinturbo.ir/images/oxin-hero-1200.webp" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoRepair",
          name: "OxinTurbo",
          url: "https://oxinturbo.ir/",
          alternateName: ["اکسین توربو", "ایران توربو"],
          description:
            "ادامه فعالیت تخصصی مجموعه ایران توربو از سال ۲۰۱۳ با نام تجاری OxinTurbo در زمینه تعمیر، بازسازی و فروش توربوشارژر.",
          foundingDate: "2013",
          telephone: "+989128943068",
          address: {
            "@type": "PostalAddress",
            addressLocality: "اهواز",
            streetAddress: "میدان انقلاب، سه‌راه خرمشهر",
            addressCountry: "IR",
          },
          geo: { "@type": "GeoCoordinates", latitude: 31.3337691, longitude: 48.6301097 },
          sameAs: [CONTACT.instagram],
        }),
      },
    ],
  }),
  component: Home,
});

const ASSEMBLY_PARTS = [
  { x: 11, y: 45.5, label: "پوستهٔ کمپرسور" },
  { x: 27.5, y: 47, label: "چرخ کمپرسور" },
  { x: 41, y: 45.5, label: "محفظهٔ میانی" },
  { x: 62, y: 45.5, label: "چرخ توربین و شفت" },
  { x: 78, y: 42.5, label: "پوستهٔ توربین" },
  { x: 89.5, y: 44, label: "یاتاقان‌ها" },
  { x: 95.5, y: 42.5, label: "رینگ‌های آب‌بندی" },
] as const;

const PROOF_ICONS = [Wrench, ListChecks, MessagesSquare] as const;

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-border bg-background">
        <Photo
          name="cine-hero"
          priority
          alt="نمای نزدیک چرخ کمپرسور و پوستهٔ ماشین‌کاری‌شدهٔ توربو شارژ با نور نارنجی از پشت"
          sizes="100vw"
          className="block h-64 w-full object-cover object-[74%_50%] sm:h-96 lg:absolute lg:inset-0 lg:-z-20 lg:h-full lg:translate-x-0 lg:object-[60%_50%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-linear-to-b from-transparent from-55% to-background sm:h-96 lg:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden bg-linear-to-r from-background from-30% via-background/55 via-55% to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-40 bg-linear-to-t from-background to-transparent lg:block"
        />

        <Container className="relative lg:flex lg:min-h-[min(48rem,calc(100svh-4.5rem))] lg:items-center">
          <div className="max-w-xl pb-14 pt-4 lg:mr-auto lg:py-24">
            <div className="rise">
              <Eyebrow code="AHWAZ">مهندسی دقیق برای عملکردی فراتر از انتظار</Eyebrow>
              <h1 className="mt-7 text-[2.6rem] font-black leading-[1.25] sm:text-6xl sm:leading-[1.2] lg:text-[4.5rem] lg:leading-[1.18]">
                تعمیر و فروش <span className="text-primary">توربو شارژ در اهواز</span>
              </h1>
              <p className="mt-7 max-w-lg text-lg text-muted-foreground sm:text-xl sm:leading-[1.9]">
                اکسین‌توربو خدمات تعمیر توربو شارژ در اهواز، بازسازی و عیب‌یابی انواع توربوشارژر
                خودروهای داخلی و خارجی را با بررسی مرحله‌به‌مرحلهٔ علت خرابی، پیش از هر تعویض، ارائه
                می‌کند.
              </p>
            </div>
            <div
              className="rise mt-10 flex flex-col gap-3 sm:flex-row"
              style={{ "--delay": "120ms" } as React.CSSProperties}
            >
              <Link to="/services" className={cta()}>
                مشاهده خدمات
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
              <Link to="/guide" className={cta({ variant: "outline" })}>
                راهنمای فنی
              </Link>
            </div>
          </div>
        </Container>

        {/* Proof strip: truthful, non-numeric business facts only */}
        <div className="relative border-t border-border bg-background/85 backdrop-blur-sm">
          <Container>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
              {PROOF.map((p, i) => {
                const Icon = PROOF_ICONS[i] ?? Wrench;
                return (
                  <li
                    key={p.title}
                    className="flex items-start gap-4 border-b border-border py-6 sm:px-6 lg:border-b-0 lg:border-l lg:first:pr-0"
                  >
                    <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <div className="min-w-0">
                      <p className="font-extrabold">{p.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
                    </div>
                  </li>
                );
              })}
              <li className="flex items-start gap-4 py-6 sm:px-6 lg:pl-0">
                <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                <div className="min-w-0">
                  <p className="font-extrabold">کارگاه در اهواز</p>
                  <a
                    href={CONTACT.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {CONTACT.address}
                  </a>
                </div>
              </li>
            </ul>
          </Container>
        </div>
      </section>

      {/* Brand history */}
      <section aria-labelledby="brand-history" className="border-b border-border">
        <Container className="py-14 sm:py-18">
          <SectionHeading
            id="brand-history"
            code="LEGACY · 2013"
            eyebrow="پیشینهٔ مجموعه"
            title="یک سابقه، یک مسیر تخصصی"
            lead="فعالیت تخصصی این مجموعه با نام ایران توربو از سال ۲۰۱۳ آغاز شده است؛ امروز همین تجربه و مسیر کاری با هویت تجاری و وب‌سایت OxinTurbo ادامه دارد."
          />
        </Container>
      </section>

      {/* Capabilities */}
      <section aria-labelledby="capabilities">
        <Container className="py-20 sm:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="capabilities"
              code="01"
              eyebrow="توانمندی‌ها"
              title="سه حوزهٔ کاری، یک تخصص"
              lead="هر کاری که به توربوشارژر مربوط است: از بازکردن و بازسازی تا انتخاب قطعهٔ سازگار و پیدا کردن علت واقعی ایراد."
            />
            <MoreLink to="/services">همهٔ توانمندی‌ها</MoreLink>
          </div>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <li key={s.id} className="flex">
                <article className="lift group reveal relative flex flex-1 flex-col border border-border bg-card">
                  <div className="relative overflow-hidden border-b border-border">
                    <Photo
                      name={s.photo}
                      alt={s.alt}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="block aspect-[4/3] h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="tech absolute right-0 top-0 bg-background/85 px-3 py-1.5 text-xs text-primary">
                      {pad(i + 1)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-2xl font-extrabold">{s.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] text-muted-foreground">{s.text}</p>
                    <Link
                      to="/services"
                      hash={s.id}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary after:absolute after:inset-0"
                    >
                      جزئیات {s.title}
                      <ArrowLeft
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:-translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Turbo service coverage */}
      <section aria-labelledby="coverage" className="border-b border-border">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <SectionHeading
                id="coverage"
                code="02"
                eyebrow="دامنهٔ خدمات"
                title="تعمیر توربو شارژ برای خودروهای سواری و دیزلی"
                lead="تعمیر، بازسازی و فروش توربوشارژر برای طیف متنوعی از موتورهای بنزینی و دیزلی؛ متناسب با نوع موتور و کاربرد آن."
              />
            </div>
            <div className="lg:col-span-7">
              <ul className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-3">
                {[
                  "خودروهای بنزینی",
                  "خودروهای دیزلی",
                  "دیزل ژنراتورها",
                  "شناورهای دریایی",
                  "کامیون و کامیونت",
                  "ماشین‌آلات راه‌سازی",
                ].map((item) => (
                  <li key={item} className="flex min-h-20 items-center bg-card px-4 py-5 sm:px-5">
                    <span className="font-bold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Knowledge: fundamentals */}
      <section aria-labelledby="knowledge" className="sheet">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                id="knowledge"
                code="02"
                eyebrow="راهنمای فنی"
                title="توربوشارژر از درون"
              />
            </div>
            <div className="space-y-5 text-muted-foreground sm:text-lg lg:col-span-6 lg:pt-12">
              <p>
                گاز اگزوز چرخ توربین را می‌چرخاند و توربین از راه یک شفت، چرخ کمپرسور را به حرکت
                درمی‌آورد. کمپرسور هوا را فشرده می‌کند و از مسیر اینترکولر به موتور می‌فرستد.
              </p>
              <p>
                شفت با دور بسیار بالا روی لایهٔ نازکی از روغن می‌چرخد؛ به همین دلیل روغن تمیز، هوای
                بدون ذره و کنترل درست بوست، شرط‌های اصلی سلامت توربو هستند.
              </p>
            </div>
          </div>

          <figure className="reveal mt-14">
            <div className="relative overflow-hidden border border-border bg-card shadow-plate">
              <Photo
                name="assembly"
                alt="قطعات بازشدهٔ توربوشارژر به ترتیب: پوستهٔ کمپرسور، چرخ کمپرسور، محفظهٔ میانی، چرخ توربین و شفت، پوستهٔ توربین، یاتاقان‌ها و رینگ‌ها"
                sizes="(min-width: 1312px) 1216px, 100vw"
                className="block aspect-[4/3] h-auto w-full object-cover sm:aspect-[11/5]"
              />
              <div className="absolute inset-0 hidden sm:block">
                <Pins callouts={ASSEMBLY_PARTS} />
              </div>
              <span className="tech absolute left-0 top-0 bg-background px-2.5 py-1 text-[11px] text-steel">
                FIG. 01
              </span>
            </div>
            <figcaption className="mt-6">
              <Legend
                callouts={ASSEMBLY_PARTS}
                className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-sm md:grid-cols-4"
              />
            </figcaption>
          </figure>

          <h3 className="mt-16 text-sm font-semibold text-steel">اجزا و مسیرهای پیرامون توربو</h3>
          <ul className="mt-5 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
            {COMPONENTS.map((c, i) => (
              <li key={c.id} className="flex bg-background">
                <Link
                  to="/guide"
                  hash={c.id}
                  className="group flex min-w-0 flex-1 flex-col px-5 py-5 transition-colors hover:bg-card"
                >
                  <span className="tech text-[11px] text-line transition-colors group-hover:text-primary">
                    {pad(i + 1)}
                  </span>
                  <span className="mt-2 font-bold">{c.fa}</span>
                  <span className="tech mt-0.5 text-right text-[10px] text-muted-foreground">
                    {c.en}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <MoreLink to="/guide">سازوکار و اجزا را کامل بخوانید</MoreLink>
          </div>
        </Container>
      </section>

      {/* Types */}
      <section aria-labelledby="types" className="border-b border-border">
        <Container className="py-20 sm:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="types"
              code="03"
              eyebrow="انواع توربو"
              title="شش نام، شش جنبه از طراحی"
              lead={TYPES_NOTE}
            />
            <MoreLink to="/technologies">مقایسهٔ کامل انواع</MoreLink>
          </div>
          <div className="reveal mt-12">
            <TechExplorer />
          </div>
        </Container>
      </section>

      {/* Installation workflow */}
      <section aria-labelledby="install" className="sheet">
        <Container className="py-20 sm:py-28">
          <SectionHeading
            id="install"
            code="04"
            eyebrow="راهنمای نصب"
            title="هفت گام نصب اصولی"
            lead="توربوی تازه در کنار ایراد حل‌نشدهٔ قبلی دوام نمی‌آورد. نصب درست از ریشه‌یابی شروع می‌شود و با آزمون جاده تمام می‌شود."
          />
          <ol className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.short} className="flex bg-background">
                <Link
                  to="/installation"
                  hash={`step-${i + 1}`}
                  className="group flex flex-1 flex-col p-6 transition-colors hover:bg-card"
                >
                  <span className="tech text-4xl font-medium leading-none text-line transition-colors group-hover:text-primary">
                    {pad(i + 1)}
                  </span>
                  <span className="mt-5 text-lg font-extrabold">{s.short}</span>
                  <span className="mt-2 text-sm text-muted-foreground">{s.check}</span>
                </Link>
              </li>
            ))}
            <li className="flex bg-primary text-primary-foreground">
              <Link
                to="/installation"
                className="group flex flex-1 flex-col justify-between gap-8 p-6 transition-colors hover:bg-primary-glow"
              >
                <span className="text-lg font-extrabold">شرح کامل هر هفت گام</span>
                <ArrowLeft
                  aria-hidden="true"
                  className="size-6 transition-transform group-hover:-translate-x-1"
                />
              </Link>
            </li>
          </ol>
          <Notice title="مقادیر هر مدل متفاوت است" className="mt-8">
            {MODEL_SPECIFIC_NOTE}
          </Notice>
        </Container>
      </section>

      {/* Troubleshooting */}
      <section aria-labelledby="trouble" className="border-b border-border">
        <Container className="py-20 sm:py-28">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="trouble"
              code="05"
              eyebrow="عیب‌یابی"
              title="چه نشانه‌ای می‌بینید؟"
              lead={SYMPTOM_NOTICE}
            />
            <MoreLink to="/troubleshooting">مرکز عیب‌یابی</MoreLink>
          </div>
          <SymptomIndex className="mt-12" />

          <h3 className="mt-20 text-2xl font-black sm:text-3xl">نمونه‌های کارگاهی</h3>
          <p className="mt-3 max-w-3xl text-muted-foreground">{CASES_NOTICE}</p>
          <CaseList className="mt-8" />
        </Container>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="sheet">
        <Container className="grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading id="faq" code="06" eyebrow="پرسش‌های متداول" title="پاسخ‌های کوتاه" />
            <div className="mt-8 flex flex-col gap-4">
              <MoreLink to="/faq">همهٔ پرسش‌ها</MoreLink>
              <MoreLink to="/glossary">واژه‌نامهٔ توربو</MoreLink>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={FAQ.slice(0, 5)} />
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
