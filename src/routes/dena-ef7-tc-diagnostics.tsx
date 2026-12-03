import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, BookOpen, ClipboardCheck, Wrench } from "lucide-react";

import {
  ContactBand,
  Container,
  PageHeader,
  SectionHeading,
} from "@/components/site/parts";

const TITLE = "راهنمای فنی و عیب‌یابی دنا توربو و موتور EF7-TC | اکسین‌توربو";
const DESCRIPTION =
  "راهنمای مستقل اکسین‌توربو برای شناخت مجموعه توربوشارژ موتور EF7-TC، مسیر روغن و آب، باز و بست، بررسی نشتی، افت بوست، دود و صدای غیرعادی؛ بر پایه مستند تعمیراتی و تجربه کارگاهی.";

const MANUAL_URL =
  "https://www.cargeek.live/docs/IKCO_EF7_TC_Engine_ServiceManual.pdf";

const SECTIONS = [
  {
    title: "۱. شناخت موتور EF7-TC و تفاوت نسخه توربو",
    body: [
      "EF7-TC نسخه پرخوران خانواده موتور ملی است. در این آرایش، هوای ورودی پس از فشرده‌شدن توسط کمپرسور توربو از مسیر خنک‌کننده هوای شارژ و لوله‌کشی مربوط به منیفولد ورودی می‌رسد. سمت توربین نیز به منیفولد دود و مسیر اگزوز متصل است.",
      "وجود توربوشارژر به معنی آن است که عیب‌یابی فقط به خود مجموعه توربو محدود نمی‌شود. فیلتر هوا، شیلنگ‌ها، اتصالات، اینترکولر، منیفولدها، مسیر روغن، مدار خنک‌کاری، تهویه کارتر و فرمان‌های الکترونیکی همگی می‌توانند بر عملکرد مجموعه اثر بگذارند.",
      "راهنمای تعمیراتی مورد استناد، حجم موتور را 1700 cc، گشتاور بیشینه را 215 N.m در 3500–4500 rpm و نسبت تراکم را 9.6 ثبت کرده است. این اعداد عیناً مطابق همان نسخه سند آورده شده‌اند و باید پیش از استفاده تعمیراتی با کد موتور و نسخه خودرو تطبیق داده شوند.",
    ],
  },
  {
    title: "۲. اجزای اصلی مجموعه پرخوران",
    body: [
      "مجموعه پرخوران شامل توربوشارژر، اتصال به منیفولد دود، اتصال به مسیر اگزوز، لوله تغذیه روغن، لوله برگشت روغن، لوله ورودی آب و لوله خروجی آب است. سمت کمپرسور با مسیر هوای ورودی و هوای فشرده ارتباط دارد و سمت توربین در مسیر گازهای خروجی موتور قرار می‌گیرد.",
      "در بررسی اولیه، هر اتصال باید از نظر ترک، شکستگی، شل‌شدن بست، له‌شدگی، نشتی و آثار تماس با قطعات مجاور بررسی شود. وضعیت ظاهری توربو به‌تنهایی برای تأیید سلامت آن کافی نیست؛ داده‌های عملکردی و علت احتمالی خرابی نیز باید بررسی شوند.",
    ],
  },
  {
    title: "۳. مسیر روغن‌کاری توربوشارژر",
    body: [
      "روغن از مسیر تغذیه به مجموعه مرکزی توربو می‌رسد و پس از روان‌کاری و خنک‌کاری اجزای داخلی، از مسیر برگشت به موتور بازمی‌گردد. راهنمای EF7-TC لوله ورودی روغن و لوله خروجی روغن را جداگانه مشخص کرده و در دستور باز و بست، بازکردن اتصالات این دو مسیر را پیش از جداکردن مجموعه توضیح می‌دهد.",
      "در صورت مشاهده روغن در ورودی یا خروجی توربو، نباید بدون بررسی علت، مستقیماً توربو یا کارتریج را محکوم کرد. سطح و کیفیت روغن موتور، گرفتگی یا آسیب لوله تغذیه، انسداد یا محدودیت مسیر برگشت، آب‌بندی اتصالات، فشار غیرعادی کارتر و عملکرد سیستم تهویه کارتر باید بررسی شوند.",
      "مسیر برگشت باید بدون تاخوردگی، گرفتگی، له‌شدگی یا مانع نصب شود. هرگونه محدودیت در برگشت روغن می‌تواند تخلیه روغن از محفظه مرکزی را مختل کند و به بروز نشتی از سمت کمپرسور یا توربین منجر شود. تشخیص نهایی باید با بررسی کامل مجموعه و شرایط موتور انجام شود.",
    ],
  },
  {
    title: "۴. مدار خنک‌کاری توربو",
    body: [
      "در موتور EF7-TC، توربوشارژر علاوه بر روغن، به مسیرهای آب ورودی و خروجی نیز متصل است. راهنمای تعمیرات، لوله ورودی آب و لوله خروجی آب توربو را در کنار مسیرهای روغن معرفی می‌کند و اتصال مسیر آب ورودی به ترموستات هوزینگ و مسیر دیگر به مجموعه مربوط را نشان می‌دهد.",
      "هنگام بازدید، سطح مایع خنک‌کننده، آثار رسوب یا نشتی، سلامت بست‌ها و شیلنگ‌ها، تماس احتمالی لوله‌ها با قطعات اطراف و مسیر صحیح عبور آن‌ها بررسی شود. بعد از باز و بست، مدار باید مطابق دستورالعمل سازنده هواگیری و از نظر نشتی کنترل شود.",
      "کمبود مایع خنک‌کننده یا اختلال در گردش آن می‌تواند دمای کاری مجموعه را بالا ببرد. بنابراین بررسی توربو بدون توجه به وضعیت کلی مدار خنک‌کاری، بررسی کاملی نیست.",
    ],
  },
  {
    title: "۵. اصول باز و بست مجموعه توربو طبق راهنمای EF7-TC",
    body: [
      "راهنمای تعمیراتی ابتدا جداسازی لوله‌های ورودی و خروجی روغن از سمت بلوک سیلندر را شرح می‌دهد؛ سپس لوله‌های آب ورودی و خروجی توربو باز می‌شوند. پس از آن بست اتصال مجموعه به کاتالیست و پیچ‌های اتصال توربو به منیفولد دود باز شده و مجموعه جدا می‌شود.",
      "در نصب، مجموعه همراه واشر در موقعیت صحیح قرار می‌گیرد. لوله برگشت روغن در محل خود نصب می‌شود، لوله‌های آب از کنار ترموستات هوزینگ به‌درستی هدایت می‌شوند تا با توربو برخورد نداشته باشند و اتصالات مطابق ترتیب و مقادیر درج‌شده در راهنما بسته می‌شوند.",
      "سطوح اتصال باید تمیز و سالم باشند و واشرها و آب‌بندی‌های لازم مطابق دستورالعمل بررسی یا تعویض شوند. پس از نصب، مسیرهای روغن و آب، اتصالات اگزوز و مسیر هوای شارژ از نظر نشتی و نصب صحیح کنترل شوند.",
    ],
  },
];

const TORQUE_ROWS = [
  ["پیچ‌های اتصال توربو به منیفولد دود", "25 تا 27 نیوتن‌متر", "صفحه ۳۰"],
  ["پیچ تغذیه ورودی روغن در سمت بلوک", "26 تا 28 نیوتن‌متر", "صفحه ۳۱"],
  ["اتصال ورودی روغن در سمت توربو", "24 تا 26 نیوتن‌متر", "صفحه ۳۱"],
  ["پیچ تغذیه خروجی روغن در سمت قاب نردبانی", "40 تا 42 نیوتن‌متر", "صفحه ۳۱"],
  ["پیچ‌های M6 اتصال خروجی روغن به توربو", "10 نیوتن‌متر", "صفحه ۳۱"],
];

const INSTALLATION_SECTION = SECTIONS[4]!;

const CHECKS = [
  ["افت شتاب یا بوست کمتر از انتظار", "ابتدا فیلتر هوا، مسیر ورودی، شیلنگ‌های شارژ، اتصالات اینترکولر و نشتی مسیر هوا بررسی شوند. سپس فشار درخواستی و واقعی و عملکرد عملگر، متناسب با نسخه ECU و تجهیزات همان خودرو مقایسه شود."],
  ["روغن در مسیر هوای توربو", "محل و مقدار روغن مشخص شود؛ سپس تهویه کارتر، سطح روغن، مسیر برگشت توربو، لوله تغذیه و وضعیت خود مجموعه بررسی شوند. وجود لایه نازک روغن به‌تنهایی اثبات خرابی توربو نیست."],
  ["دود آبی از اگزوز", "مصرف روغن موتور، وضعیت تهویه کارتر، مسیرهای ورودی و خروجی توربو، آب‌بندی‌ها و وضعیت مکانیکی موتور بررسی شوند. دود آبی به‌تنهایی علت را مشخص نمی‌کند."],
  ["صدای سوت یا زوزه غیرعادی", "نشتی مسیر هوای فشرده، شل بودن بست‌ها، تماس لوله‌ها، نشتی اگزوز پیش از توربین و وضعیت چرخ کمپرسور و توربین بررسی شود. از چرخاندن یا دستکاری پره‌ها بدون روش و ابزار مناسب خودداری شود."],
  ["نشتی روغن اطراف توربو", "ابتدا محل دقیق نشتی از اتصالات رفت و برگشت، واشرها و بدنه مشخص شود. سپس فشار کارتر و آزادبودن مسیر برگشت ارزیابی شود؛ پاک‌کردن محل و بازبینی پس از کارکرد کنترل‌شده به تشخیص منشأ کمک می‌کند."],
  ["خطای فشار بوست در ECU", "کد خطا همراه با Freeze Frame و داده زنده خوانده شود. سنسور فشار، سیم‌کشی، نشتی مسیر شارژ، عملگر و فرمان ECU بر اساس نقشه و مقادیر اختصاصی همان نسخه بررسی شوند."],
];

function Page() {
  return (
    <>
      <PageHeader
        code="EF7-TC / DENA TURBO"
        eyebrow="راهنمای فنی اختصاصی اکسین‌توربو"
        title="راهنمای شناخت و عیب‌یابی دنا توربو"
        lead="مروری کاربردی بر ساختار توربوشارژ موتور EF7-TC، مسیرهای روغن و آب، اصول باز و بست و مسیر تشخیص ایرادهای رایج؛ با تفکیک اطلاعات مستند از نکات عیب‌یابی کارگاهی."
        facts={[
          { label: "خودرو", value: "دنا توربو" },
          { label: "موتور", value: "EF7-TC" },
          { label: "مرجع اصلی", value: "راهنمای تعمیرات مدرک ۱۵۶۶۲" },
        ]}
      />

      <section className="border-b border-border">
        <Container className="py-10 sm:py-14">
          <div className="flex items-start gap-4 border border-border bg-card p-5 sm:p-6">
            <BookOpen aria-hidden="true" className="mt-1 size-6 shrink-0 text-primary" />
            <div className="space-y-2">
              <h2 className="font-extrabold">درباره این راهنما</h2>
              <p className="text-sm leading-7 text-muted-foreground">
                این مطلب با مطالعه راهنمای تعمیرات موتور ملی EF7-TC و تدوین مستقل اکسین‌توربو تهیه شده است.
                متن، ساختار آموزشی و توضیحات عیب‌یابی در این صفحه تألیف اکسین‌توربو هستند؛ از متن و تصاویر
                صفحات سند به‌صورت کپی‌شده استفاده نشده است. مشخصات و اعداد فنی نقل‌شده با همان مقدار مندرج
                در سند آورده شده‌اند و برای اقدام تعمیراتی باید با نسخه دقیق خودرو تطبیق داده شوند.
              </p>
              <a
                href={MANUAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-primary hover:underline"
              >
                مشاهده راهنمای مرجع EF7-TC، مدرک ۱۵۶۶۲
                <ArrowLeft aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-border">
        <Container className="py-14 sm:py-18">
          <SectionHeading
            code="01"
            eyebrow="شناخت فنی"
            title="ساختار و عملکرد مجموعه توربوشارژ"
            lead="برای تشخیص درست، باید مسیر هوا، دود، روغن و مایع خنک‌کننده را به‌عنوان یک مجموعه به‌هم‌پیوسته دید."
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {SECTIONS.slice(0, 4).map((section) => (
              <article key={section.title} className="border border-border bg-card p-6">
                <h3 className="text-lg font-extrabold">{section.title}</h3>
                <div className="mt-4 space-y-3 text-sm leading-8 text-muted-foreground">
                  {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="sheet border-b border-border">
        <Container className="py-14 sm:py-18">
          <SectionHeading
            code="02"
            eyebrow="دستورالعمل و مونتاژ"
            title="نکات مهم باز و بست توربو"
            lead="خلاصه آموزشی از توالی کلی کار در راهنمای تعمیرات؛ اجرای تعمیر باید با ابزار، ایمنی و دستورالعمل کامل سازنده انجام شود."
          />
          <article className="mt-8 border border-border bg-background p-6">
            <h3 className="text-lg font-extrabold">{INSTALLATION_SECTION.title}</h3>
            <div className="mt-4 space-y-3 text-sm leading-8 text-muted-foreground">
              {INSTALLATION_SECTION.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </article>
          <div className="mt-8 overflow-hidden border border-border bg-background">
            <div className="border-b border-border p-5">
              <h3 className="font-extrabold">گشتاورهای ثبت‌شده در راهنمای EF7-TC</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                اعداد زیر عیناً از بخش نصب مجموعه پرخوران در صفحات ۳۰ و ۳۱ راهنما منتقل شده‌اند؛
                آن‌ها را به مدل‌ها یا نسخه‌های دیگر تعمیم ندهید.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-right text-sm">
                <thead className="bg-muted/50">
                  <tr>
                    <th className="p-4 font-bold">محل اتصال</th>
                    <th className="p-4 font-bold">گشتاور درج‌شده</th>
                    <th className="p-4 font-bold">صفحه مرجع</th>
                  </tr>
                </thead>
                <tbody>
                  {TORQUE_ROWS.map(([part, torque, page]) => (
                    <tr key={part} className="border-t border-border">
                      <td className="p-4">{part}</td>
                      <td className="p-4 font-semibold tech" dir="ltr">{torque}</td>
                      <td className="p-4 text-muted-foreground">{page}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-6 flex items-start gap-3 border border-border p-5">
            <ClipboardCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
            <p className="text-sm leading-7 text-muted-foreground">
              پیش از روشن‌کردن موتور، تمام اتصالات روغن و آب، بست‌های هوا و اگزوز و مسیر عبور لوله‌ها بازبینی شوند.
              پس از راه‌اندازی کنترل‌شده، نشتی روغن، نشتی مایع خنک‌کننده، نشتی هوا و صدای غیرعادی بررسی شود.
              در صورت افت فشار روغن یا نشتی شدید، موتور خاموش و علت برطرف شود.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-border">
        <Container className="py-14 sm:py-18">
          <SectionHeading
            code="03"
            eyebrow="مسیر عیب‌یابی"
            title="بررسی مرحله‌ای علائم رایج"
            lead="هر علامت می‌تواند چند علت داشته باشد. ترتیب بررسی باید از موارد ساده و بیرونی به تست‌های تخصصی‌تر برسد."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {CHECKS.map(([title, detail]) => (
              <article key={title} className="border border-border bg-card p-6">
                <div className="flex items-start gap-3">
                  <Wrench aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="font-extrabold">{title}</h3>
                    <p className="mt-3 text-sm leading-8 text-muted-foreground">{detail}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="sheet border-b border-border">
        <Container className="py-14 sm:py-18">
          <SectionHeading
            code="04"
            eyebrow="چک‌لیست تعمیرکار"
            title="پیش از تأیید خرابی توربوشارژر"
          />
          <ol className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "کد خطا، داده زنده و شرایط ثبت خطا ذخیره و بررسی شده باشد.",
              "فیلتر هوا و مسیر ورودی از نظر گرفتگی و نشتی کنترل شده باشد.",
              "شیلنگ‌ها، بست‌ها و اینترکولر از نظر نشتی و آسیب بررسی شده باشند.",
              "لوله تغذیه و برگشت روغن از نظر گرفتگی، له‌شدگی و نشتی کنترل شده باشند.",
              "سطح و کیفیت روغن و وضعیت تهویه کارتر بررسی شده باشد.",
              "مسیرهای آب، بست‌ها و نشتی مدار خنک‌کاری کنترل شده باشند.",
              "اتصالات اگزوز و نشتی قبل از توربین بررسی شده باشند.",
              "وضعیت چرخ‌ها، لقی و آثار تماس فقط با روش و ابزار مناسب ارزیابی شده باشد.",
            ].map((item, index) => (
              <li key={item} className="flex gap-3 border border-border bg-background p-4 text-sm leading-7">
                <span className="tech text-primary">{String(index + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-4xl text-sm leading-8 text-muted-foreground">
            نکته مهم: وجود روغن در لوله‌ها، صدای سوت، دود یا یک کد خطای بوست به‌تنهایی دلیل قطعی خرابی توربو نیست.
            تشخیص نهایی باید با کنار هم گذاشتن علائم، تست‌های مکانیکی، داده‌های دیاگ و وضعیت موتور انجام شود.
          </p>
        </Container>
      </section>

      <section className="border-b border-border">
        <Container className="py-14 sm:py-18">
          <SectionHeading
            code="05"
            eyebrow="منابع و روش تدوین"
            title="مراجع فنی این صفحه"
            lead="برای شفافیت، مرجع اصلی و محدوده استفاده از آن به‌صورت مشخص ثبت شده است."
          />
          <div className="mt-8 max-w-4xl space-y-4 text-sm leading-8 text-muted-foreground">
            <p>
              <strong className="text-foreground">مرجع اصلی:</strong> راهنمای تعمیرات موتور ملی EF7-TC،
              کلید مدرک ۱۵۶۶۲، تابستان ۱۳۹۴؛ بخش مجموعه پرخوران و باز و بست آن، صفحات ۲۸ تا ۳۱.
            </p>
            <p>
              <strong className="text-foreground">مراجع تکمیلی در همان سند:</strong> مشخصات عمومی موتور و
              اطلاعات پایه در صفحه ۴؛ اجزای سیستم خنک‌کاری و ترموستات در صفحات ۱۱۷ تا ۱۱۹؛ اطلاعات
              بازدید فشار روغن در صفحه ۱۰۹.
            </p>
            <p>
              این صفحه بازنویسی آموزشی و تألیف مستقل اکسین‌توربو است. متن، تصاویر و نمودارهای اختصاصی
              راهنمای مرجع بازنشر نشده‌اند. برای مقادیر حساس تعمیراتی، نسخه کامل سند و دستورالعمل معتبر
              همان خودرو ملاک نهایی است.
            </p>
            <a
              href={MANUAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
            >
              دسترسی به فایل مرجع
              <ArrowLeft aria-hidden="true" className="size-4" />
            </a>
          </div>
        </Container>
      </section>

      <section className="sheet">
        <Container className="py-14 sm:py-18">
          <SectionHeading
            code="06"
            eyebrow="نیاز به بررسی تخصصی"
            title="اگر دنا توربو شما این علائم را دارد"
            lead="شرح دقیق ایراد، سال ساخت، کارکرد، کد خطای دیاگ و عکس یا ویدئوی محل نشتی یا صدای غیرعادی به تشخیص اولیه کمک می‌کند."
          />
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              ارتباط با اکسین‌توربو
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
            <Link to="/turbo-diagnostics-library" className="inline-flex items-center gap-2 font-semibold text-primary hover:underline">
              بازگشت به کتابخانه عیب‌یابی
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}

export const Route = createFileRoute("/dena-ef7-tc-diagnostics")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/dena-ef7-tc-diagnostics" },
      { property: "og:locale", content: "fa_IR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/dena-ef7-tc-diagnostics" }],
  }),
  component: Page,
});
