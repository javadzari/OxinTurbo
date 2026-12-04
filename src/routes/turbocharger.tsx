import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Photo } from "@/components/site/Photo";
import {
  ContactBand, Container, PageHeader, SectionHeading,
} from "@/components/site/parts";

const TITLE = "توربو شارژ چیست؟ آشنایی با توربوشارژر | اکسین‌توربو";
const DESCRIPTION =
  "توربو شارژ چیست و چه کاری در موتور انجام می‌دهد؟ با تعریف ساده توربوشارژر، کاربرد آن و مسیرهای تخصصی شناخت انواع توربو، عیب‌یابی و انتخاب توربو در اکسین‌توربو آشنا شوید.";

const DESTINATIONS = [
  {
    to: "/technologies",
    code: "01",
    title: "انواع توربو شارژ",
    text: "با طراحی‌های رایج توربوشارژر و تفاوت فناوری‌هایی مثل وست‌گیت و هندسهٔ متغیر آشنا شوید.",
  },
  {
    to: "/guide",
    code: "02",
    title: "ساختار و نحوهٔ عملکرد",
    text: "برای شناخت دقیق‌تر اجزای توربو، مسیر هوا و گاز اگزوز و اصطلاح‌های فنی، راهنمای فنی را ببینید.",
  },
  {
    to: "/troubleshooting",
    code: "03",
    title: "علائم و عیب‌یابی توربو",
    text: "دود، افت قدرت، صدای غیرعادی، نشتی روغن و کدهای خطا را از مسیر بررسی درست دنبال کنید.",
  },
  {
    to: "/turbo-diagnostics-library",
    code: "04",
    title: "اطلس خرابی‌ها",
    text: "راهنمای خرابی‌ها و تجربه‌های عیب‌یابی را بر اساس نشانه و خودرو بررسی کنید.",
  },
  {
    to: "/repair-gallery",
    code: "05",
    title: "نمونه تعمیرات واقعی",
    text: "پرونده‌های تعمیرگاهی و نمونه‌های بررسی و بازسازی توربوشارژر را ببینید.",
  },
  {
    to: "/turbo-selector",
    code: "06",
    title: "دستیار انتخاب توربو",
    text: "برای بررسی سازگاری توربو، از مشخصات خودرو و موتور شروع کنید.",
  },
] as const;

export const Route = createFileRoute("/turbocharger")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://oxinturbo.ir/turbocharger" },
      { property: "og:locale", content: "fa_IR" },
      {\n        property: "og:image",\n        content: "https://s3.sakoostorage.ir/oxinturbo-images/Images/turbo.jpg",\n      },
      { property: "og:image:alt", content: "نمای نزدیک توربوشارژر خودرو" },
      { name: "twitter:card", content: "summary_large_image" },
      {\n        name: "twitter:image",\n        content: "https://s3.sakoostorage.ir/oxinturbo-images/Images/turbo.jpg",\n      },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/turbocharger" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "توربو شارژ چیست؟",
          description: DESCRIPTION,
          url: "https://oxinturbo.ir/turbocharger",
          inLanguage: "fa-IR",
          isPartOf: {
            "@type": "WebSite",
            name: "OxinTurbo",
            url: "https://oxinturbo.ir/",
          },
          about: {
            "@type": "Thing",
            name: "توربوشارژر",
            alternateName: ["توربو شارژ", "Turbocharger"],
          },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "خانه", item: "https://oxinturbo.ir/" },
              {\n                "@type": "ListItem",\n                position: 2,\n                name: "توربو شارژ چیست؟",\n                item: "https://oxinturbo.ir/turbocharger",\n              },
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "آیا توربو شارژ باعث افزایش قدرت موتور می‌شود؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "توربوشارژر با فشرده‌کردن هوای ورودی، امکان ورود هوای بیشتری به موتور را فراهم می‌کند و در صورت طراحی و تنظیم درست می‌تواند توان خروجی را افزایش دهد.",
              },
            },
            {
              "@type": "Question",
              name: "آیا هر صدای سوتی نشانه خرابی توربو است؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "خیر. نشتی در مسیر هوای فشرده، اتصالات، شلنگ‌ها یا اجزای دیگر نیز می‌توانند صدا ایجاد کنند. تشخیص به بررسی مسیر هوا و شرایط عملکرد نیاز دارد.",
              },
            },
            {
              "@type": "Question",
              name: "آیا می‌توان هر توربوشارژری را روی هر خودرویی نصب کرد؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "خیر. انتخاب توربو باید با مشخصات موتور، محدوده دور و فشار کاری، سامانه کنترل و اتصالات خودرو سازگار باشد.",
              },
            },
            {
              "@type": "Question",
              name: "برای بررسی دود یا افت قدرت خودرو از کجا شروع کنم؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "این نشانه‌ها علت‌های مختلفی دارند و الزاماً به معنی خرابی توربو نیستند. مسیر عیب‌یابی باید از بررسی کد خطا، مسیر هوا، روغن‌رسانی و شرایط موتور شروع شود.",
              },
            },
            {
              "@type": "Question",
              name: "بعد از تعمیر یا تعویض توربو چه چیزی باید بررسی شود؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "علت خرابی قبلی، سلامت مسیر روغن‌رسانی و برگشت روغن، مسیر هوای ورودی و خروجی و شرایط نصب باید بررسی شوند تا احتمال تکرار آسیب کاهش یابد.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: TurbochargerPage,
});

function TurbochargerPage() {
  return (
    <>
      <PageHeader
        code="00"
        eyebrow="دانشنامهٔ توربو شارژ"
        title="توربو شارژ چیست؟"
        lead="توربو شارژ یا توربوشارژر، سامانه‌ای برای رساندن هوای فشرده‌تر به موتور است. در این صفحه با مفهوم و کاربرد آن آشنا می‌شوید و از همین‌جا به راهنماهای تخصصی اکسین‌توربو می‌رسید."
        facts={[
          { label: "موضوع صفحه", value: "آشنایی با توربو شارژ" },
          { label: "مسیر ادامه", value: "آموزش، عیب‌یابی و انتخاب" },
        ]}
      />

      <section aria-labelledby="definition" className="sheet">
        <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              id="definition"
              code="01"
              eyebrow="تعریف ساده"
              title="توربو شارژ چه کاری انجام می‌دهد؟"
              lead="توربوشارژر با استفاده از انرژی گازهای خروجی موتور، هوای بیشتری را فشرده می‌کند و به موتور می‌رساند."
            />
            <div className="mt-7 space-y-4 text-muted-foreground sm:text-lg">
              <p>
                در موتور، مقدار هوای ورودی یکی از عوامل مؤثر بر میزان سوخت قابل‌احتراق و توان تولیدی
                است. توربو شارژ کمک می‌کند هوای بیشتری در اختیار موتور قرار بگیرد؛ به همین دلیل
                می‌توان در یک موتور با حجم مشخص، توان بالاتری را در محدودهٔ طراحی‌شده به دست آورد.
              </p>
              <p>
                در یک نگاه، گاز اگزوز توربین را می‌چرخاند و توربین از طریق شفت به کمپرسور متصل است.
                کمپرسور هوای ورودی را فشرده می‌کند. این توضیح فقط تصویر کلی عملکرد است؛ جزئیات قطعات
                و مسیر جریان در راهنمای فنی سایت آمده است.
              </p>
            </div>
            <Link
              to="/guide"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-glow"
            >
              مشاهدهٔ راهنمای فنی و اجزای توربو
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <figure className="reveal lg:col-span-6">
            <div className="overflow-hidden border border-border bg-card shadow-plate">
              <Photo
                name="hero"
                alt="نمای نزدیک توربوشارژر خودرو با پوسته کمپرسور و توربین"
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="block aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs text-muted-foreground">
              <span>توربوشارژر؛ تبدیل انرژی گاز اگزوز به هوای فشرده</span>
              <span className="tech shrink-0">TURBOCHARGER</span>
            </figcaption>
          </figure>
        </Container>
      </section>

      <section aria-labelledby="important" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="important"
            code="02"
            eyebrow="پیش از انتخاب یا بررسی"
            title="سه نکتهٔ مهم دربارهٔ توربو شارژ"
            lead="شناخت این نکته‌ها کمک می‌کند دربارهٔ عملکرد یا خرابی توربو زودهنگام نتیجه‌گیری نکنید."
          />
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-3">
            <article className="bg-background p-6 sm:p-8">
              <span className="tech text-xs text-primary">01 / MATCHING</span>
              <h3 className="mt-4 text-xl font-extrabold">هر توربویی مناسب هر موتوری نیست</h3>
              <p className="mt-3 text-[15px] text-muted-foreground">
                انتخاب توربو به مشخصات موتور، محدودهٔ عملکرد، سامانهٔ کنترل و سازگاری اتصالات بستگی
                دارد. شباهت ظاهری یا ابعاد به‌تنهایی معیار انتخاب نیست.
              </p>
              <Link\n                to="/turbo-selector"\n                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"\n              >
                بررسی انتخاب توربو <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </article>
            <article className="bg-background p-6 sm:p-8">
              <span className="tech text-xs text-primary">02 / DIAGNOSIS</span>
              <h3 className="mt-4 text-xl font-extrabold">هر نشانه‌ای به معنی خرابی توربو نیست</h3>
              <p className="mt-3 text-[15px] text-muted-foreground">
                دود، افت شتاب، صدای سوت یا کد خطا ممکن است از مسیر هوا، روغن، اگزوز، سنسورها یا خود
                موتور ناشی شود. تشخیص باید مرحله‌به‌مرحله انجام شود.
              </p>
              <Link\n                to="/troubleshooting"\n                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"\n              >
                ورود به راهنمای عیب‌یابی <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </article>
            <article className="bg-background p-6 sm:p-8">
              <span className="tech text-xs text-primary">03 / ROOT CAUSE</span>
              <h3 className="mt-4 text-xl font-extrabold">رفع علت خرابی به‌اندازهٔ تعمیر مهم است</h3>
              <p className="mt-3 text-[15px] text-muted-foreground">
                پیش از نصب قطعهٔ جایگزین باید علت آسیب قبلی و وضعیت روغن‌رسانی، مسیر هوا و سامانهٔ
                کنترل بررسی شود؛ وگرنه احتمال تکرار ایراد باقی می‌ماند.
              </p>
              <Link\n                to="/installation"\n                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"\n              >
                مراحل نصب اصولی <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </article>
          </div>
        </Container>
      </section>

      <section aria-labelledby="directory" className="sheet">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="directory"
            code="03"
            eyebrow="راهنمای اکسین‌توربو"
            title="از اینجا مسیر تخصصی خود را انتخاب کنید"
            lead="به‌جای تکرار مطالب در یک صفحه، هر موضوع را در راهنمای تخصصی خودش دنبال کنید."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((item) => (
              <li key={item.to} className="flex">
                <Link
                  to={item.to}
                  className="lift group flex flex-1 flex-col border border-border bg-card p-6 sm:p-7"
                >
                  <span className="tech text-xs text-primary">{item.code}</span>
                  <span className="mt-4 flex items-center justify-between gap-4">
                    <span className="text-xl font-extrabold">{item.title}</span>
                    <ArrowLeft
                      aria-hidden="true"
                      className="size-5 shrink-0 text-line transition-all group-hover:-translate-x-1 group-hover:text-primary"
                    />
                  </span>
                  <span className="mt-3 text-[15px] text-muted-foreground">{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="common-questions" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="common-questions"
            code="04"
            eyebrow="پرسش‌های متداول"
            title="سؤال‌های رایج دربارهٔ توربو شارژ"
            lead="پاسخ‌های کوتاه برای شروع شناخت توربوشارژر؛ برای بررسی موردی، راهنمای تخصصی مرتبط را دنبال کنید."
          />
          <div className="mt-10 divide-y divide-border border-y border-border">
            <article className="py-6">
              <h3 className="text-lg font-bold">آیا توربو شارژ باعث افزایش قدرت موتور می‌شود؟</h3>
              <p className="mt-2 text-muted-foreground">\n                توربوشارژر با فشرده‌کردن هوای ورودی، امکان ورود هوای بیشتری را فراهم می‌کند و در\n                صورت طراحی و تنظیم درست می‌تواند توان خروجی موتور را افزایش دهد.\n              </p>
            </article>
            <article className="py-6">
              <h3 className="text-lg font-bold">آیا هر صدای سوتی نشانه خرابی توربو است؟</h3>
              <p className="mt-2 text-muted-foreground">\n                خیر. نشتی در مسیر هوای فشرده، اتصالات و شلنگ‌ها یا اجزای دیگر نیز ممکن است صدا ایجاد\n                کنند. تشخیص درست به بررسی مسیر هوا و شرایط عملکرد نیاز دارد.\n              </p>
            </article>
            <article className="py-6">
              <h3 className="text-lg font-bold">\n                آیا می‌توان هر توربوشارژری را روی هر خودرویی نصب کرد؟\n              </h3>
              <p className="mt-2 text-muted-foreground">\n                خیر. انتخاب توربو باید با مشخصات موتور، محدودهٔ دور و فشار کاری، سامانهٔ کنترل و\n                اتصالات خودرو سازگار باشد.\n              </p>
            </article>
            <article className="py-6">
              <h3 className="text-lg font-bold">\n                برای بررسی دود یا افت قدرت خودرو از کجا شروع کنم؟\n              </h3>
              <p className="mt-2 text-muted-foreground">\n                این نشانه‌ها علت‌های مختلفی دارند و الزاماً به معنی خرابی توربو نیستند. مسیر عیب‌یابی\n                باید از بررسی کد خطا، مسیر هوا، روغن‌رسانی و شرایط موتور شروع شود.\n              </p>
            </article>
            <article className="py-6">
              <h3 className="text-lg font-bold">\n                بعد از تعمیر یا تعویض توربو چه چیزی باید بررسی شود؟\n              </h3>
              <p className="mt-2 text-muted-foreground">\n                علت خرابی قبلی، سلامت مسیر روغن‌رسانی و برگشت روغن، مسیر هوای ورودی و خروجی و شرایط\n                نصب باید بررسی شوند تا احتمال تکرار آسیب کاهش یابد.\n              </p>
            </article>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
