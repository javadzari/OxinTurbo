import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, FileText } from "lucide-react";

import {
  ContactBand,
  Container,
  PageHeader,
  SectionHeading,
} from "@/components/site/parts";

const TITLE = "اطلس عیب‌یابی توربو شارژ | علائم خرابی، افت بوست و روغن‌ریزی – اکسین‌توربو";
const DESCRIPTION =
  "اطلس عیب‌یابی توربو شارژ برای تعمیرکاران و مالکان خودرو؛ شناخت علائم خرابی توربوشارژر، افت بوست، صدای سوت، دود آبی، روغن‌ریزی و روش بررسی دنا، شاهین، جک S5 و خودروهای دیزل.";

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
        title="اطلس عیب‌یابی توربو شارژ؛ از نشانه تا علت خرابی"
        lead="راهنمای تخصصی تشخیص ایراد توربوشارژر خودروهای ایرانی، چینی و دیزل؛ شامل افت شتاب و بوست، صدای سوت، دود، روغن‌ریزی، بررسی عملگر و مسیرهای هوا و روغن."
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
                  {item.vehicle === "دنا توربو و EF7-TC" ? (
                    <div className="mt-4 flex flex-col items-start gap-3">
                      <Link
                        to="/dena-ef7-tc-diagnostics"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                      >
                        ورود به راهنمای فنی و عیب‌یابی دنا توربو
                        <ArrowLeft aria-hidden="true" className="size-4" />
                      </Link>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-primary hover:underline"
                      >
                        مشاهده فایل مرجع تعمیراتی EF7-TC
                      </a>
                    </div>
                  ) : (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      {item.urlLabel}
                      <ArrowLeft aria-hidden="true" className="size-4" />
                    </a>
                  )}
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>


      <section aria-labelledby="vehicles" className="sheet">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="vehicles"
            code="01"
            eyebrow="فهرست خودروهای کتابخانه"
            title="عیب‌یابی توربوشارژ بر اساس مدل خودرو"
            lead="همه خودروهای تحت پوشش و در برنامه تدوین در یک فهرست قرار دارند. راهنمای فوتون تونلند دیزل منتشر شده و سایر راهنماها پس از بررسی فنی و تطبیق نسخه موتور تکمیل می‌شوند."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "فوتون تونلند دیزل", status: "راهنمای منتشرشده", published: true },
              { name: "پیکاپ کلوت", status: "در صف تدوین" },
              { name: "پیکاپ KMC T8", status: "در صف تدوین" },
              { name: "لاماری", status: "در صف تدوین" },
              { name: "چری تیگو ۷", status: "در صف تدوین" },
              { name: "مرسدس‌بنز C300", status: "در صف تدوین" },
              { name: "تویوتا هایلوکس دیزل ۲۰۱۷ توربوشارژ", status: "در صف تدوین" },
            ].map((vehicle) => (
              <li key={vehicle.name} className="flex min-h-32 flex-col border border-border bg-card p-5">
                <span className="text-xs font-semibold text-primary">{vehicle.status}</span>
                <h3 className="mt-3 text-lg font-extrabold">{vehicle.name}</h3>
                {vehicle.published ? (
                  <Link
                    to="/foton-tunland-diesel-turbo-diagnostics"
                    className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-primary hover:underline"
                  >
                    ورود به راهنمای عیب‌یابی
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-4xl text-sm leading-7 text-muted-foreground">
            درج نام خودرو به معنی تکمیل راهنمای فنی آن نیست. برای جلوگیری از انتشار اطلاعات اشتباه،
            سال ساخت، کد موتور، نسخه بازار و نوع سیستم کنترل توربو پیش از تدوین هر راهنما تطبیق داده می‌شود.
          </p>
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

      <section aria-labelledby="search-help" className="border-b border-border">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="search-help"
            code="04"
            eyebrow="راهنمای جست‌وجو و عیب‌یابی"
            title="برای چه ایرادهایی می‌توانید از این مرجع استفاده کنید؟"
            lead="اگر خودرو افت شتاب دارد، فشار بوست پایین است، از مسیر توربو روغن دیده می‌شود یا صدای غیرعادی به گوش می‌رسد، پیش از تعویض توربوشارژر علت را مرحله‌به‌مرحله بررسی کنید."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="border border-border bg-card p-6">
              <h3 className="font-extrabold">علائم خرابی توربو شارژ</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                افت قدرت و شتاب، کاهش یا نوسان فشار بوست، صدای سوت یا زوزه، دود آبی یا سیاه و مشاهده روغن در مسیر هوای ورودی یا خروجی می‌توانند نشانه وجود ایراد در موتور، مسیر هوا، روغن‌کاری یا خود توربوشارژر باشند. هیچ‌یک از این علائم به‌تنهایی خرابی قطعی توربو را ثابت نمی‌کند.
              </p>
            </article>
            <article className="border border-border bg-card p-6">
              <h3 className="font-extrabold">نشتی روغن و روغن‌ریزی توربو</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                برای بررسی روغن‌ریزی توربو، سطح و کیفیت روغن موتور، لوله رفت و برگشت روغن، فشار کارتر، سیستم تهویه کارتر و مسیر هوای شارژ بررسی می‌شوند. تعویض کارتریج یا توربو بدون یافتن علت اولیه ممکن است باعث تکرار خرابی شود.
              </p>
            </article>
            <article className="border border-border bg-card p-6">
              <h3 className="font-extrabold">افت فشار بوست و خطاهای ECU</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                در عیب‌یابی افت بوست، داده فشار درخواستی و واقعی، نشتی شیلنگ‌ها و اینترکولر، فیلتر هوا، عملگر توربو، سیم‌کشی و فرمان ECU باید متناسب با مشخصات همان موتور بررسی شوند. کد خطا به‌تنهایی مجوز تعویض توربوشارژر نیست.
              </p>
            </article>
            <article className="border border-border bg-card p-6">
              <h3 className="font-extrabold">عیب‌یابی توربو بر اساس مدل خودرو</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                روش تست توربو در همه خودروها یکسان نیست. سال ساخت، کد موتور، نسخه بازار و نوع عملگر (VGT یا wastegate) باید مشخص باشد. در حال حاضر راهنمای اختصاصی فوتون تونلند دیزل در سایت منتشر شده و سایر مدل‌های فهرست‌شده در صف تدوین فنی هستند.
              </p>
              <Link
                to="/foton-tunland-diesel-turbo-diagnostics"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                عیب‌یابی توربو شارژ فوتون تونلند دیزل
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </article>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/troubleshooting" className="font-semibold text-primary hover:underline">راهنمای عمومی عیب‌یابی توربوشارژ</Link>
            <Link to="/services" className="font-semibold text-primary hover:underline">خدمات تعمیر و بررسی توربو شارژ</Link>
            <Link to="/contact" className="font-semibold text-primary hover:underline">تماس با اکسین‌توربو</Link>
          </div>
          <p className="mt-8 max-w-4xl text-xs leading-6 text-muted-foreground">
            این مطالب راهنمای اولیه هستند و جایگزین دستورالعمل تعمیراتی سازنده، اطلاعات دیاگ و بررسی حضوری خودرو نیستند. برای دریافت راهنمای اختصاصی، مدل، سال ساخت، کد موتور و شرح دقیق ایراد را اعلام کنید.
          </p>
        </Container>
      </section>


      <section aria-labelledby="atlas-faq" className="sheet border-b border-border">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="atlas-faq"
            code="05"
            eyebrow="پرسش‌های پرتکرار"
            title="سؤالات رایج درباره عیب‌یابی توربو شارژ"
            lead="پاسخ‌های کوتاه برای شروع بررسی؛ تشخیص قطعی به مشخصات خودرو و آزمون‌های فنی نیاز دارد."
          />
          <div className="mt-8 divide-y divide-border border-y border-border">
            {[
              ["علائم خرابی توربو شارژ چیست؟", "افت توان و شتاب، کاهش یا نوسان بوست، صدای غیرعادی، دود آبی یا سیاه و مشاهده روغن در مسیر هوا می‌توانند نشانه ایراد باشند؛ اما هیچ‌کدام به‌تنهایی خرابی قطعی توربو را ثابت نمی‌کنند."],
              ["آیا وجود روغن در لوله توربو یعنی توربو خراب است؟", "خیر. پیش از محکوم‌کردن توربو باید تهویه کارتر، فشار کارتر، مسیر برگشت روغن، سطح روغن موتور و شرایط مسیر هوای شارژ بررسی شوند."],
              ["علت سوت کشیدن توربو هنگام گاز دادن چیست؟", "نشتی مسیر هوای فشرده، اتصالات و شیلنگ‌ها، نشتی اگزوز، وضعیت چرخ کمپرسور یا تماس مکانیکی می‌توانند مطرح باشند. محل صدا و داده‌های بوست باید بررسی شوند."],
              ["برای عیب‌یابی توربو چه اطلاعاتی لازم است؟", "مدل و سال خودرو، کد موتور، نوع توربو و عملگر، شرح دقیق نشانه، کدهای خطا و داده‌های فشار درخواستی و واقعی به انتخاب مسیر تست کمک می‌کنند."]
            ].map(([question, answer]) => (
              <article key={question} className="py-5">
                <h3 className="font-extrabold">{question}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{answer}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs leading-6 text-muted-foreground">
            این پاسخ‌ها راهنمای اولیه‌اند و جایگزین دستورالعمل سازنده یا بررسی حضوری خودرو نیستند.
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
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/turbo-diagnostics-library" },
      { property: "og:locale", content: "fa_IR" },
      { name: "author", content: "محمد جوادزری، اکسین توربو – اهواز" },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/turbo-diagnostics-library" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: TITLE,
          description: DESCRIPTION,
          inLanguage: "fa-IR",
          author: { "@type": "Person", name: "محمد جوادزری" },
          publisher: {
            "@type": "Organization",
            name: "اکسین توربو",
            url: "https://oxinturbo.ir/",
          },
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": "https://oxinturbo.ir/turbo-diagnostics-library",
          },
          about: [
            { "@type": "Thing", name: "توربو شارژ" },
            { "@type": "Thing", name: "عیب‌یابی توربوشارژر" },
            { "@type": "Thing", name: "علائم خرابی توربو" },
          ],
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
              name: "علائم خرابی توربو شارژ چیست؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "افت توان و شتاب، کاهش یا نوسان بوست، صدای غیرعادی، دود آبی یا سیاه و مشاهده روغن در مسیر هوا می‌توانند نشانه ایراد باشند؛ اما هیچ‌کدام به‌تنهایی خرابی قطعی توربو را ثابت نمی‌کنند.",
              },
            },
            {
              "@type": "Question",
              name: "آیا وجود روغن در لوله توربو یعنی توربو خراب است؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "خیر. پیش از محکوم‌کردن توربو باید تهویه کارتر، فشار کارتر، مسیر برگشت روغن، سطح روغن موتور و شرایط مسیر هوای شارژ بررسی شوند.",
              },
            },
            {
              "@type": "Question",
              name: "علت سوت کشیدن توربو هنگام گاز دادن چیست؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "نشتی مسیر هوای فشرده، اتصالات و شیلنگ‌ها، نشتی اگزوز، وضعیت چرخ کمپرسور یا تماس مکانیکی می‌توانند مطرح باشند. محل صدا و داده‌های بوست باید بررسی شوند.",
              },
            },
            {
              "@type": "Question",
              name: "برای عیب‌یابی توربو چه اطلاعاتی لازم است؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "مدل و سال خودرو، کد موتور، نوع توربو و عملگر، شرح دقیق نشانه، کدهای خطا و داده‌های فشار درخواستی و واقعی به انتخاب مسیر تست کمک می‌کنند.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: Page,
});
