import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, FileText } from "lucide-react";

import {
  ContactBand,
  Container,
  PageHeader,
  SectionHeading,
} from "@/components/site/parts";

const TITLE = "کتابخانه عیب‌یابی توربوشارژ خودروها | OxinTurbo";
const DESCRIPTION =
  "مرجع تخصصی عیب‌یابی توربوشارژ خودروهای ایرانی و چینی؛ راهنماهای اختصاصی اکسین‌توربو، چک‌لیست‌های فنی و پیوند به منابع تعمیراتی معتبر.";

const SOURCES = [
  {
    vehicle: "دنا توربو و EF7-TC",
    engine: "موتور ملی EF7-TC",
    status: "منبع تعمیراتی بررسی شده",
    detail:
      "راهنمای تعمیرات موتور EF7-TC شامل معرفی مجموعه پرخوران، مسیرهای روغن و آب، مراحل بازدید و اطلاعات باز و بست توربو است. برای عیب‌یابی باید این اطلاعات در کنار نشانه خودرو و داده‌های دیاگ استفاده شود.",
    source: "راهنمای تعمیرات موتور ملی EF7-TC، مدرک ۱۵۶۶۲، ایساکو",
    url: "https://www.cargeek.live/docs/IKCO_EF7_TC_Engine_ServiceManual.pdf",
    urlLabel: "مشاهده منبع تعمیراتی EF7-TC",
  },
  {
    vehicle: "شاهین توربو",
    engine: "موتور M15TC",
    status: "منبع سازنده برای نگهداری بررسی شده",
    detail:
      "دفترچه مشتری سایپا بخش مستقلی درباره سیستم توربوشارژ دارد و بر کنترل روغن، بررسی نشتی روغن و هوا، جلوگیری از ورود ذرات و مراقبت پس از رانندگی پرفشار تأکید می‌کند. این دفترچه جایگزین راهنمای تعمیرات تخصصی و مقادیر تست عملگر نیست.",
    source: "دفترچه راهنمای مشتری و ضوابط گارانتی شاهین، سایپا یدک",
    url: "https://padidehkhodro.com/wp-content/uploads/2024/04/Owner_Shahin-14030321.pdf",
    urlLabel: "مشاهده دفترچه راهنمای شاهین",
  },
  {
    vehicle: "جک S5",
    engine: "موتور ۲.۰ توربو",
    status: "راهنمای تعمیرات موتور بررسی شده",
    detail:
      "راهنمای تعمیرات موتور جک S5 بخش اختصاصی توربوشارژر دارد؛ از جمله بازدید ترک و آسیب پوسته‌ها، حرکت آزاد میله شیر گاز اگزوز، وضعیت پره توربین و مسیر روغن. مقدار آزمون عملگر فقط برای همین نسخه از مستند قابل استناد است و نباید به خودروهای دیگر تعمیم داده شود.",
    source: "JAC S5 Workshop Manual — Engine، بخش Turbocharger، صفحات EM-35 و EM-36",
    url: "https://cargeek.live/docs/JAC_S5_Engine_ServiceManual_en.pdf",
    urlLabel: "مشاهده راهنمای تعمیرات جک S5",
  },
];

function Page() {
  return (
    <>
      <PageHeader
        code="TECHNICAL LIBRARY"
        eyebrow="کتابخانه تخصصی اکسین‌توربو"
        title="مرجع عیب‌یابی توربوشارژ خودروها"
        lead="راهنماهای کاربردی و مستند برای پیدا کردن علت ایراد توربوشارژر؛ با تمرکز بر فشار بوست، روغن‌کاری، مسیر هوا، عملگرها و کنترل الکترونیکی."
        facts={[
          { label: "دامنه", value: "فقط عیب‌یابی توربوشارژ" },
          { label: "روش تدوین", value: "منبع فنی + تجربه کارگاهی" },
        ]}
      />

      <section className="border-b border-border">
        <Container className="py-12 sm:py-16">
          <div className="max-w-4xl space-y-4 text-muted-foreground sm:text-lg">
            <p>
              این کتابخانه برای تعمیرکارانی ساخته می‌شود که می‌خواهند پیش از بازکردن یا تعویض توربو،
              مسیر عیب را مرحله‌به‌مرحله بررسی کنند. هر راهنمای اختصاصی بر اساس مدل خودرو و نوع موتور
              تنظیم می‌شود؛ زیرا ساختار توربو، شیوه کنترل بوست و مقادیر آزمون در خودروهای مختلف یکسان نیست.
            </p>
            <p>
              اطلاعات منابع فنی با بیان و ساختار آموزشی اکسین‌توربو بازنویسی می‌شود. برای رعایت حقوق
              پدیدآورندگان، به اسناد اصلی پیوند می‌دهیم و فایل کامل آن‌ها را بدون مجوز در سایت بازنشر نمی‌کنیم.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="published" className="sheet">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="published"
            code="01"
            eyebrow="راهنماهای اختصاصی منتشرشده"
            title="عیب‌یابی بر اساس مدل خودرو"
            lead="راهنماهایی که در سایت اکسین‌توربو منتشر شده‌اند و به‌تدریج با مستندات و تجربه‌های کارگاهی تکمیل می‌شوند."
          />
          <article className="lift mt-10 border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <BookOpen aria-hidden="true" className="mt-1 size-6 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="tech text-xs text-primary">DIESEL · PUBLISHED</p>
                <h3 className="mt-2 text-xl font-extrabold sm:text-2xl">فوتون تونلند دیزل</h3>
                <p className="mt-3 text-muted-foreground">
                  بررسی افت بوست، نشتی روغن، عملگر برقی VGT، سیستم تهویه کارتر CCV و چک‌لیست مرحله‌ای عیب‌یابی.
                </p>
                <Link
                  to="/foton-tunland-diesel-turbo-diagnostics"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                >
                  ورود به راهنمای عیب‌یابی
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </article>
        </Container>
      </section>

      <section aria-labelledby="upcoming" className="sheet">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="upcoming"
            code="02"
            eyebrow="در صف تدوین"
            title="خودروهای بعدی کتابخانه"
            lead="این مدل‌ها به فهرست توسعه اضافه شده‌اند. راهنمای اختصاصی هرکدام پس از شناسایی دقیق موتور، نوع توربو و دسترسی به مرجع معتبر منتشر می‌شود."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "پیکاپ کلوت",
              "پیکاپ KMC T8",
              "لاماری",
              "چری تیگو ۷",
              "مرسدس‌بنز C300",
              "تویوتا هایلوکس دیزل ۲۰۱۷ توربوشارژ",
            ].map((vehicle) => (
              <li key={vehicle} className="border border-border bg-card px-5 py-4 font-semibold">
                {vehicle}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-4xl text-sm leading-7 text-muted-foreground">
            درج نام خودرو به معنی تکمیل راهنمای فنی آن نیست. برای جلوگیری از انتشار اطلاعات اشتباه،
            سال ساخت، کد موتور، نسخه بازار و نوع سیستم کنترل توربو پیش از تدوین هر راهنما تطبیق داده می‌شود.
          </p>
        </Container>
      </section>

      <section aria-labelledby="references" className="border-b border-border">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="references"
            code="02"
            eyebrow="بانک منابع فنی"
            title="مراجع بررسی‌شده برای تدوین راهنماها"
            lead="این اسناد نقطه شروع تحقیق‌اند؛ هر صفحه اختصاصی پس از تطبیق نسخه موتور و اعتبارسنجی اطلاعات منتشر می‌شود."
          />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {SOURCES.map((item) => (
              <li key={item.vehicle} className="flex">
                <article className="flex flex-1 flex-col border border-border bg-card p-6">
                  <FileText aria-hidden="true" className="size-5 text-primary" />
                  <p className="mt-4 text-xs font-semibold text-primary">{item.status}</p>
                  <h3 className="mt-2 text-xl font-extrabold">{item.vehicle}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.engine}</p>
                  <p className="mt-5 flex-1 text-sm leading-7 text-muted-foreground">{item.detail}</p>
                  <p className="mt-5 border-t border-border pt-4 text-xs leading-6 text-muted-foreground">
                    <strong className="text-foreground">منبع:</strong> {item.source}
                  </p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    {item.urlLabel}
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </a>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="method" className="sheet">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="method"
            code="03"
            eyebrow="استاندارد تدوین"
            title="هر راهنما چگونه آماده می‌شود؟"
          />
          <ol className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "تطبیق خودرو و موتور", "مدل، سال، کد موتور و نوع توربو مشخص می‌شود."],
              ["02", "بررسی منبع", "دفترچه سازنده، راهنمای تعمیرات و بولتن فنی بررسی می‌شوند."],
              ["03", "تدوین مسیر عیب‌یابی", "علائم، تست‌ها، ابزار و ترتیب بررسی با ذکر محدودیت داده‌ها نوشته می‌شود."],
              ["04", "تطبیق کارگاهی", "تجربه‌های واقعی و عکس‌های تعمیرگاه به تکمیل راهنما کمک می‌کنند."],
            ].map(([number, title, detail]) => (
              <li key={number} className="bg-background p-6">
                <span className="tech text-xs text-primary">{number}</span>
                <h3 className="mt-3 font-extrabold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-4xl text-sm leading-7 text-muted-foreground">
            هشدار فنی: مقادیر فشار، ولتاژ، مقاومت و آزمون عملگر فقط زمانی منتشر می‌شوند که منبع معتبر
            برای همان موتور و نسخه خودرو در دسترس باشد. کد خطا به‌تنهایی اثبات خرابی خود توربوشارژر نیست.
          </p>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}

export const Route = createFileRoute("/turbo-diagnostics-library")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://oxinturbo.ir/turbo-diagnostics-library" },
      { property: "og:locale", content: "fa_IR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/turbo-diagnostics-library" }],
  }),
  component: Page,
});
