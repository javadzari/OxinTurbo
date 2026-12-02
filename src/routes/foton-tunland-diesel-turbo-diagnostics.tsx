import { createFileRoute } from "@tanstack/react-router";

import {
  ContactBand,
  Container,
  MoreLink,
  PageHeader,
  PointList,
  SectionHeading,
} from "@/components/site/parts";
import { Notice } from "@/components/site/blocks";

const TITLE = "عیب‌یابی فوتون تونلند دیزل | عیب‌یابی توربو شارژ | اکسین‌توربو";
const DESCRIPTION =
  "راهنمای عیب‌یابی فوتون تونلند دیزل و عیب‌یابی توربو شارژ فوتون تونلند دیزل؛ بررسی افت بوست، نشتی روغن، خطای VGT و سیستم تهویه کارتر CCV با چک‌لیست تخصصی.";

export const Route = createFileRoute("/foton-tunland-diesel-turbo-diagnostics")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      {
        property: "og:url",
        content: "https://oxinturbo.ir/foton-tunland-diesel-turbo-diagnostics",
      },
      { property: "og:locale", content: "fa_IR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://oxinturbo.ir/foton-tunland-diesel-turbo-diagnostics",
      },
    ],
  }),
  component: Page,
});

const BOOST_CAUSES = [
  "کثیفی یا گرفتگی فیلتر هوای موتور",
  "گرفتگی یا نشتی لوله‌های ورودی هوا",
  "نشتی در لوله‌ها و اتصالات اینترکولر",
  "آسیب‌دیدگی یا لقی پروانه کمپرسور توربو",
  "ورود اجسام خارجی به داخل توربوشارژر",
  "اختلال در عملکرد سیستم تهویه کارتر",
  "گرفتگی شیر تهویه کارتر یا لوله‌های خروجی آن",
];

const OIL_CAUSES = [
  "استفاده از روغن موتور نامناسب یا آلوده",
  "گرفتگی لوله برگشت روغن توربو",
  "اختلال در مسیر خروج روغن از مجموعه یاتاقان",
  "گرفتگی سیستم تهویه کارتر (CCV)",
  "خرابی آب‌بندهای توربوشارژر",
];

const VGT_CHECKS = [
  "سوکت و اتصالات الکتریکی عملگر",
  "قطعی یا اتصال کوتاه در دسته‌سیم",
  "ولتاژ تغذیه و اتصال بدنه",
  "مدار ارتباطی و فرمان ECU",
  "عملکرد الکترونیکی عملگر VGT",
  "گیرکردن مکانیکی مکانیزم پره‌های متغیر",
  "نیاز به کالیبراسیون عملگر پس از تعویض",
];

const CHECKLIST = [
  "اتصال دستگاه دیاگ و خواندن کدهای خطای ECU",
  "بررسی پارامترهای فشار بوست و عملکرد توربو",
  "بازدید فیلتر هوا و مسیر ورودی هوا",
  "بررسی لوله‌ها، اتصالات و اینترکولر از نظر نشتی",
  "کنترل وضعیت پروانه کمپرسور و مکانیزم توربو",
  "بررسی لوله‌های روغن‌رسانی و برگشت روغن توربو",
  "کنترل شیر و مسیر تهویه کارتر (CCV)",
  "بررسی سوکت، سیم‌کشی و تغذیه عملگر VGT",
  "بررسی عملکرد و کالیبراسیون عملگر برقی",
];

function Page() {
  return (
    <>
      <PageHeader
        code="FIELD GUIDE"
        eyebrow="راهنمای فنی · خودروهای دیزلی"
        title="عیب‌یابی فوتون تونلند دیزل؛ راهنمای کامل عیب‌یابی توربو شارژ"
        lead="راهنمای تخصصی عیب‌یابی توربوشارژر فوتون تونلند دیزل؛ بررسی افت بوست، نشتی روغن، خطای عملگر VGT و سیستم تهویه کارتر CCV، با چک‌لیست مرحله‌ای برای مکانیک‌ها و مالکان خودرو."
        facts={[
          { label: "خودرو", value: "فوتون تونلند دیزل" },
          { label: "سامانه‌های اصلی", value: "بوست، CCV و VGT" },
        ]}
      />

      <section className="border-b border-border">
        <Container className="py-12 sm:py-16">
          <p className="max-w-4xl text-muted-foreground sm:text-lg">
            اگر به دنبال عیب‌یابی فوتون تونلند دیزل یا عیب‌یابی توربو شارژ فوتون تونلند دیزل هستید،
            این راهنما مراحل بررسی سیستم توربوشارژر را به زبان فنی و کاربردی توضیح می‌دهد.
            توربوشارژر در موتور دیزل فوتون تونلند وظیفه تأمین هوای فشرده موردنیاز موتور را بر عهده دارد.
            کاهش فشار بوست، افت توان موتور، نشتی روغن و اختلال در عملکرد عملگر برقی توربو از جمله
            مشکلاتی هستند که باید با بررسی دقیق سیستم هوارسانی، روغن‌کاری و مدار کنترل توربو شناسایی شوند.
            در ادامه، مهم‌ترین موارد عیب‌یابی توربوشارژر فوتون تونلند بر اساس راهنمای تعمیراتی این خودرو مرور می‌شود.
          </p>
        </Container>
      </section>

      <section aria-labelledby="boost" className="sheet">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="boost"
            eyebrow="01 · فشار بوست"
            title="کاهش فشار بوست و افت توان موتور"
            lead="یکی از ایرادهای متداول سیستم توربوشارژر، کاهش فشار هوای خروجی و افت توان موتور است."
          />
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-bold">دلایل احتمالی</h3>
              <div className="mt-4"><PointList items={BOOST_CAUSES} /></div>
            </div>
            <div className="border-r-2 border-primary bg-card p-6">
              <h3 className="font-bold text-primary">روش بررسی و رفع ایراد</h3>
              <p className="mt-4 text-muted-foreground">
                ابتدا فیلتر هوا، مسیر ورودی و اتصالات اینترکولر بررسی شوند. سپس وضعیت پروانه کمپرسور
                و مسیر تهویه کارتر کنترل شود. در صورت مشاهده گرفتگی، قطعات مربوطه باید تمیز یا در صورت
                نیاز تعویض شوند.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="oil" className="border-b border-border">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="oil"
            eyebrow="02 · روغن‌کاری"
            title="نشتی روغن از توربوشارژر"
            lead="مشاهده روغن در مسیر ورودی هوا یا خروجی توربو می‌تواند ناشی از اختلال در سیستم روغن‌کاری و تهویه موتور باشد."
          />
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-bold">دلایل احتمالی</h3>
              <div className="mt-4"><PointList items={OIL_CAUSES} /></div>
            </div>
            <div className="border-r-2 border-primary bg-card p-6">
              <h3 className="font-bold text-primary">روش بررسی و رفع ایراد</h3>
              <p className="mt-4 text-muted-foreground">
                کیفیت و سطح روغن موتور بررسی شود. سپس مسیر رفت و برگشت روغن توربو از نظر گرفتگی و
                انسداد کنترل گردد. سیستم تهویه کارتر و لوله‌های مربوطه نیز باید بررسی شوند. در صورت
                ادامه نشتی، وضعیت مجموعه مرکزی و آب‌بندهای توربوشارژر بررسی شود.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="vgt" className="sheet">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="vgt"
            eyebrow="03 · کنترل الکترونیکی"
            title="اختلال در عملکرد عملگر برقی توربو (VGT)"
            lead="در توربوشارژرهای مجهز به هندسه متغیر، عملگر برقی وظیفه کنترل موقعیت پره‌های متغیر توربو را بر عهده دارد. خرابی عملگر یا اختلال در مدار ارتباطی آن می‌تواند باعث کاهش عملکرد توربو و ثبت کد خطا در ECU شود."
          />
          <div className="mt-8 max-w-4xl">
            <h3 className="font-bold">مواردی که باید بررسی شوند</h3>
            <div className="mt-4"><PointList items={VGT_CHECKS} /></div>
          </div>
          <Notice title="نکته فنی" className="mt-10">
            تعویض عملگر VGT بدون بررسی مدار برق، ارتباطات و حرکت مکانیکی توربو ممکن است باعث باقی ماندن ایراد شود.
          </Notice>
        </Container>
      </section>

      <section aria-labelledby="ccv" className="border-b border-border">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="ccv"
            eyebrow="04 · تهویه موتور"
            title="اهمیت سیستم تهویه کارتر در عملکرد توربو"
            lead="سیستم تهویه کارتر (Crankcase Ventilation) وظیفه هدایت گازهای داخل کارتر و مدیریت بخار روغن را بر عهده دارد."
          />
          <p className="mt-8 max-w-4xl text-muted-foreground sm:text-lg">
            گرفتگی شیر تهویه کارتر یا لوله‌های خروجی می‌تواند باعث افزایش فشار داخلی موتور، اختلال در
            تخلیه گازها و ایجاد مشکل در برگشت روغن توربوشارژر شود. به همین دلیل، در زمان بررسی نشتی
            روغن توربو یا کاهش فشار بوست، وضعیت سیستم تهویه کارتر نیز باید کنترل شود.
          </p>
          <div className="mt-10 border-r-2 border-primary bg-card p-6 sm:p-8">
            <p className="font-bold">تجربه عیب‌یابی فوتون تونلند دیزل</p>
            <p className="mt-3 text-muted-foreground">
              در یک مورد کارگاهی، با مشاهده گزارش ایراد مرتبط با توربو، ابتدا احتمال اختلال برقی در
              عملگر یا مجموعه نازل متغیر (VGT) مطرح شد. پس از تعویض قطعه و انجام دیاگ مجدد، بررسی‌ها
              به سیستم تهویه بخار کارتر (CCV) رسید و منشأ ایراد در این بخش شناسایی شد. این تجربه نشان
              می‌دهد پیش از تعویض عملگر یا توربوشارژر، مسیر تهویه کارتر نیز باید در روند عیب‌یابی قرار بگیرد.
            </p>
          </div>
          <Notice title="محدودیت تعمیم این تجربه" className="mt-6">
            این نمونه، یک تجربه کارگاهی روی یک خودرو است و به این معنا نیست که هر خطای ارتباطی یا
            عملکردی توربو از CCV ناشی می‌شود. عبارت «عدم ارتباط با توربوشارژر» به‌تنهایی کد عددی
            استاندارد OBD-II نیست؛ برای تشخیص دقیق، شماره DTC، اطلاعات ECU و داده‌های ثبت‌شده با دیاگ
            باید بررسی شوند. سیستم CCV نیز جایگزین بررسی مستقیم برق و شبکه ارتباطی عملگر VGT نیست.
          </Notice>
        </Container>
      </section>

      <section aria-labelledby="checklist" className="sheet">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="checklist"
            eyebrow="05 · روند کار"
            title="چک‌لیست پیشنهادی عیب‌یابی توربوشارژر"
            lead="برای جلوگیری از تعویض غیرضروری قطعات، پیشنهاد می‌شود عیب‌یابی به ترتیب زیر انجام شود."
          />
          <ol className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {CHECKLIST.map((item, index) => (
              <li key={item} className="bg-background p-5 sm:p-6">
                <span className="tech text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-semibold">{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="summary" className="border-b border-border">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            id="summary"
            eyebrow="جمع‌بندی"
            title="سه بخش اصلی که باید هم‌زمان بررسی شوند"
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              "سیستم هوارسانی و فشار بوست",
              "سیستم روغن‌کاری و تهویه کارتر",
              "سیستم کنترل الکترونیکی و عملگر VGT",
            ].map((item) => (
              <li key={item} className="border border-border bg-card p-5 font-bold">{item}</li>
            ))}
          </ul>
          <p className="mt-8 max-w-4xl text-muted-foreground">
            تشخیص دقیق علت خرابی پیش از تعویض توربوشارژر یا عملگر آن، از هزینه‌های اضافی جلوگیری می‌کند
            و احتمال بازگشت مجدد خودرو با همان ایراد را کاهش می‌دهد.
          </p>
          <div className="mt-10 border-t border-border pt-6">
            <p className="font-bold">OxinTurbo | تخصص در تعمیر، عیب‌یابی و تأمین توربوشارژر</p>
            <p className="mt-2 text-sm text-muted-foreground">
              برای بررسی تخصصی ایرادهای توربوشارژر خودروهای دیزلی و بنزینی، با کارشناسان اکسین‌توربو در ارتباط باشید.
            </p>
            <p className="mt-5 text-xs text-muted-foreground">
              منبع فنی اعلام‌شده: خلاصه و بازنویسی بخش Pressure Boost – Turbocharging System و بخش
              Diagnostics – Engine Control System از راهنمای تعمیراتی Foton Tunland Workshop Manual.
              مشخصات نسخه و سال انتشار دفترچه باید با نسخه مربوط به خودرو تطبیق داده شود.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <MoreLink to="/troubleshooting">بازگشت به راهنمای عیب‌یابی</MoreLink>
            <MoreLink to="/contact">ارتباط با کارشناسان اکسین‌توربو</MoreLink>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
