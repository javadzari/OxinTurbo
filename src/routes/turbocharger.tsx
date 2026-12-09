import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Photo } from "@/components/site/Photo";
import { TURBOCHARGER_PILLAR } from "@/lib/content";
import { ContactBand, Container, PageHeader, SectionHeading } from "@/components/site/parts";

const TITLE = "توربو شارژ چیست؟ عملکرد، انواع و خرابی | اکسین‌توربو";
const DESCRIPTION =
  "راهنمای جامع توربو شارژ؛ آشنایی با عملکرد، انواع و اجزا، نشانه‌های خرابی، علت روغن‌ریزی، تفاوت توربو دیزل و بنزینی، روش عیب‌یابی و عوامل مؤثر بر قیمت و تعمیر.";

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
      {
        property: "og:image",
        content: "https://s3.sakoostorage.ir/oxinturbo-images/Images/turbo.jpg",
      },
      { property: "og:image:alt", content: "نمای نزدیک توربوشارژر خودرو" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      {
        name: "twitter:image",
        content: "https://s3.sakoostorage.ir/oxinturbo-images/Images/turbo.jpg",
      },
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
              {
                "@type": "ListItem",
                position: 2,
                name: "توربو شارژ چیست؟",
                item: "https://oxinturbo.ir/turbocharger",
              },
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: TURBOCHARGER_PILLAR.faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      },
    ],
  }),
  component: TurbochargerPage,
});

function TurbochargerLearningSections() {
  return (
    <>
      <section aria-labelledby="turbo-flow" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-flow"
            code="03"
            eyebrow="از اگزوز تا هوای ورودی"
            title="توربو شارژ چگونه کار می‌کند؟"
            lead="توربوشارژر از انرژی گاز خروجی موتور برای فشرده‌کردن هوای ورودی استفاده می‌کند. مسیر کلی عملکرد آن را می‌توان در چهار مرحله دید."
          />
          <ol className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {TURBOCHARGER_PILLAR.flow.map((item, index) => (
              <li key={item.title} className="bg-background p-6">
                <span className="tech text-xs text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 max-w-4xl text-sm leading-7 text-muted-foreground">
            مقدار هوای بیشتر به‌تنهایی تضمین‌کنندهٔ توان یا مصرف مشخصی نیست؛ نتیجه به طراحی موتور،
            سوخت‌رسانی، خنک‌کاری، کالیبراسیون و شرایط کارکرد خودرو بستگی دارد.
          </p>
        </Container>
      </section>

      <section aria-labelledby="turbo-parts" className="sheet">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-parts"
            code="04"
            eyebrow="شناخت اجزای اصلی"
            title="قطعات اصلی توربوشارژر"
            lead="شناخت وظیفهٔ هر بخش کمک می‌کند هنگام بررسی صدا، نشتی، افت فشار یا آسیب مکانیکی، مسیر عیب‌یابی دقیق‌تر انتخاب شود."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TURBOCHARGER_PILLAR.parts.map((item, index) => (
              <article key={item.name} className="border border-border bg-card p-6">
                <span className="tech text-xs text-primary">
                  {String(index + 1).padStart(2, "0")} / PART
                </span>
                <h3 className="mt-3 text-lg font-extrabold">{item.name}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.role}</p>
              </article>
            ))}
          </div>
          <Link
            to="/guide"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            مشاهدهٔ راهنمای فنی و اجزای توربو <ArrowLeft aria-hidden="true" className="size-4" />
          </Link>
        </Container>
      </section>

      <section aria-labelledby="turbo-types" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-types"
            code="05"
            eyebrow="طراحی و فناوری"
            title="انواع توربو شارژ و تفاوت آن‌ها"
            lead="توربوشارژرها از نظر روش کنترل فشار، شکل پوسته و آرایش سامانه با هم تفاوت دارند. بعضی از این دسته‌بندی‌ها می‌توانند در یک مجموعه هم‌زمان وجود داشته باشند."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {TURBOCHARGER_PILLAR.types.map((item) => (
              <article key={item.title} className="border border-border bg-card p-6">
                <h3 className="text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
                <Link
                  to={item.href}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  مقایسهٔ فناوری‌ها <ArrowLeft aria-hidden="true" className="size-4" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="turbo-symptoms" className="sheet">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-symptoms"
            code="06"
            eyebrow="نشانه‌ها به‌تنهایی تشخیص نیستند"
            title="علائم خرابی توربو شارژ چیست؟"
            lead="دود، افت شتاب، صدای غیرعادی و نشتی روغن می‌توانند دلایل مختلفی داشته باشند. پیش از تعویض توربو باید علت‌های بیرونی و مرتبط با موتور هم بررسی شوند."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TURBOCHARGER_PILLAR.symptoms.map((item, index) => (
              <article key={item.title} className="border border-border bg-background p-6">
                <span className="tech text-xs text-primary">
                  SYMPTOM / {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
          <Link
            to="/troubleshooting"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            مشاهدهٔ راهنمای مرحله‌به‌مرحلهٔ عیب‌یابی{" "}
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Link>
        </Container>
      </section>

      <section aria-labelledby="turbo-causes" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-causes"
            code="07"
            eyebrow="ریشه‌یابی پیش از تعویض"
            title="مهم‌ترین علت‌های خرابی توربوشارژر"
            lead="خرابی توربو همیشه از خود قطعه شروع نمی‌شود. پیدا کردن علت اولیه، بخش مهمی از تعمیر اصولی و جلوگیری از تکرار آسیب است."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TURBOCHARGER_PILLAR.failureCauses.map((item, index) => (
              <article key={item.title} className="border border-border bg-card p-6">
                <span className="tech text-xs text-primary">
                  CAUSE / {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
          <Link
            to="/turbo-diagnostics-library"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            بررسی اطلس خرابی‌ها و نمونه‌های واقعی{" "}
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Link>
        </Container>
      </section>

      <section aria-labelledby="turbo-diagnosis" className="sheet">
        <Container className="py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                id="turbo-diagnosis"
                code="08"
                eyebrow="ترتیب بررسی"
                title="عیب‌یابی توربو شارژ از کجا شروع می‌شود؟"
                lead="روش بررسی باید با نشانه و نوع سامانهٔ توربو هماهنگ باشد؛ تعویض قطعه صرفاً بر اساس یک صدا یا کد خطا تصمیم مطمئنی نیست."
              />
              <ol className="mt-7 space-y-4">
                {TURBOCHARGER_PILLAR.diagnosis.map((step, index) => (
                  <li key={step} className="flex gap-4 border-b border-border pb-4">
                    <span className="tech text-sm text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm leading-7 text-muted-foreground">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <SectionHeading
                id="turbo-selection"
                code="09"
                eyebrow="سازگاری قطعه"
                title="برای انتخاب توربو شارژ چه چیزهایی مهم است؟"
                lead="انتخاب قطعه باید بر پایهٔ مشخصات دقیق خودرو و شماره فنی انجام شود؛ شباهت ظاهری یا بزرگ‌تر بودن توربو معیار کافی نیست."
              />
              <div className="mt-7 space-y-4">
                {TURBOCHARGER_PILLAR.selection.map((item, index) => (
                  <article key={item.title} className="border-b border-border pb-4">
                    <h3 className="font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.text}</p>
                  </article>
                ))}
              </div>
              <Link
                to="/turbo-selector"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                ورود به دستیار انتخاب توربو <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="turbo-price" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-price"
            code="10"
            eyebrow="خرید و استعلام"
            title="قیمت توربو شارژ به چه عواملی بستگی دارد؟"
            lead="برای اعلام قیمت قابل اتکا، ابتدا باید خودرو و شماره فنی قطعه مشخص شود. قیمت یک مدل را نمی‌توان به همهٔ توربوها تعمیم داد."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TURBOCHARGER_PILLAR.priceFactors.map((item) => (
              <li
                key={item}
                className="border border-border bg-card p-5 text-sm leading-7 text-muted-foreground"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-4xl text-sm leading-7 text-muted-foreground">
            برای استعلام، مدل خودرو، کد موتور و در صورت امکان عکس پلاک یا شماره فنی توربو را ارسال
            کنید. بدون این اطلاعات ممکن است قطعهٔ مشابه از نظر ظاهری با نمونهٔ سازگار تفاوت داشته
            باشد.
          </p>
        </Container>
      </section>

      <section aria-labelledby="turbo-oil-leak" className="sheet">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-oil-leak"
            code="11"
            eyebrow="تشخیص پیش از تعویض"
            title="علت روغن‌ریزی توربو شارژ چیست؟"
            lead="مشاهدهٔ روغن در ورودی هوا یا اطراف توربو به‌تنهایی خرابی مجموعه را ثابت نمی‌کند. وضعیت فشار کارتل، مسیر برگشت روغن و شرایط موتور باید در کنار خود توربوشارژر بررسی شوند."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TURBOCHARGER_PILLAR.oilLeakCauses.map((item, index) => (
              <article key={item.title} className="border border-border bg-card p-6">
                <span className="tech text-xs text-primary">
                  OIL CHECK / {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 border border-border bg-background p-6 sm:p-8">
            <h3 className="text-lg font-extrabold">ترتیب بررسی روغن‌ریزی</h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {TURBOCHARGER_PILLAR.oilLeakChecks.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <span className="tech text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-5 max-w-4xl text-sm leading-7 text-muted-foreground">
            در بسیاری از توربوشارژرها آب‌بندی روغن مانند یک کاسه‌نمد معمولی عمل نمی‌کند و به طراحی
            مجموعه و اختلاف فشار وابسته است. بنابراین تشخیص باید بر اساس دستورالعمل همان مدل و بررسی
            کامل موتور انجام شود.
          </p>
        </Container>
      </section>

      <section aria-labelledby="turbo-diesel-petrol" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-diesel-petrol"
            code="12"
            eyebrow="کاربرد و کالیبراسیون"
            title="تفاوت توربو دیزل و بنزینی چیست؟"
            lead="تفاوت اصلی فقط در ظاهر توربو نیست؛ شرایط احتراق، دمای گاز خروجی، محدودهٔ دور موتور، فشار موردنیاز و راهبرد کنترل موتور در انتخاب و تنظیم مجموعه اثر دارند."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {TURBOCHARGER_PILLAR.dieselPetrolDifferences.map((item) => (
              <article key={item.title} className="border border-border bg-card p-6 sm:p-8">
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-4xl text-sm leading-7 text-muted-foreground">
            این تفاوت‌ها مطلق نیستند و طراحی هر موتور می‌تواند استثنا داشته باشد. توربو را صرفاً به
            دلیل شباهت ظاهری یا دیزلی/بنزینی بودن خودرو جایگزین نکنید؛ شماره فنی، نقشهٔ کمپرسور، نوع
            عملگر، اتصالات و کالیبراسیون باید با کاربرد دقیق تطبیق داده شوند.
          </p>
        </Container>
      </section>

      <section aria-labelledby="turbo-repair-or-replace" className="sheet">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-repair-or-replace"
            code="13"
            eyebrow="تصمیم بر پایهٔ بازرسی"
            title="تعمیر یا تعویض توربو؛ کدام بهتر است؟"
            lead="هیچ پاسخ یکسانی برای همهٔ خرابی‌ها وجود ندارد. انتخاب درست پس از بازدید قطعه، بررسی علت آسیب و ارزیابی امکان تعمیر استاندارد مشخص می‌شود."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {TURBOCHARGER_PILLAR.repairOrReplace.map((item) => (
              <article key={item.title} className="border border-border bg-background p-6 sm:p-8">
                <h3 className="text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 border border-border bg-card p-6 sm:p-8">
            <h3 className="text-lg font-extrabold">پیش از نصب توربوی تعمیرشده یا جایگزین</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {TURBOCHARGER_PILLAR.repairChecklist.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-7 text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="turbo-brands" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="turbo-brands"
            code="14"
            eyebrow="شناخت نام تجاری و قطعه"
            title="برندهای معتبر توربوشارژر را چگونه بشناسیم؟"
            lead="نام برند یکی از معیارهای بررسی است، اما برای انتخاب قطعه باید سازنده، شماره فنی، اصالت، کاربرد و پشتیبانی همان محصول هم مشخص باشد."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {TURBOCHARGER_PILLAR.brands.map((item) => (
              <article key={item.title} className="border border-border bg-card p-6">
                <h3 className="text-lg font-extrabold">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p>
                <p className="mt-4 border-t border-border pt-4 text-xs leading-6 text-muted-foreground">
                  نمونه نام‌ها: {item.examples}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-4xl text-sm leading-7 text-muted-foreground">
            نام‌های Garrett، Holset، Schwitzer، Master Power، ADP، Turbo Tech، Max Power و RJ Turbo
            در بازار یا حوزهٔ خدمات توربو دیده می‌شوند؛ اما نباید همه را بدون بررسی، هم‌رده یا سازندهٔ
            اصلی توربوی کامل دانست. پیش از خرید، شماره فنی و مشخصات سازندهٔ همان قطعه را با خودرو
            تطبیق دهید.
          </p>
        </Container>
      </section>
    </>
  );
}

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
              <Link
                to="/turbo-selector"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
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
              <Link
                to="/troubleshooting"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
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
              <Link
                to="/installation"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                مراحل نصب اصولی <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </article>
          </div>
        </Container>
      </section>

      <TurbochargerLearningSections />

      <section aria-labelledby="directory" className="sheet">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="directory"
            code="15"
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
            code="16"
            eyebrow="پرسش‌های متداول"
            title="سؤال‌های رایج دربارهٔ توربو شارژ"
            lead="پاسخ‌های کوتاه برای شروع شناخت توربوشارژر؛ برای بررسی موردی، راهنمای تخصصی مرتبط را دنبال کنید."
          />
          <div className="mt-10 divide-y divide-border border-y border-border">
            {TURBOCHARGER_PILLAR.faqs.map((item) => (
              <article key={item.q} className="py-6">
                <h3 className="text-lg font-bold">{item.q}</h3>
                <p className="mt-2 text-muted-foreground">{item.a}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
