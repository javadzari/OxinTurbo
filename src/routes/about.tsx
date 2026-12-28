import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MapPin } from "lucide-react";

import {
  ContactBand,
  Container,
  Figure,
  MoreLink,
  PageHeader,
  SectionHeading,
  cta,
} from "@/components/site/parts";
import { SERVICES, pad } from "@/lib/content";
import { CONTACT } from "@/lib/site";

const TITLE = "درباره اکسین‌توربو (ایران‌توربو سابق) | اهواز";
const DESCRIPTION =
  "اکسین‌توربو نام تجاری جدید مجموعه ایران‌توربو در اهواز است؛ همان مجموعه با سابقه فعالیت از سال ۲۰۱۳ در زمینه فروش، تعمیر، بازسازی و عیب‌یابی توربوشارژر.";

const PRINCIPLES = [
  {
    title: "علت، پیش از قطعه",
    text: "توربو معمولاً بر اثر ایراد دیگری آسیب می‌بیند. تا آن ایراد پیدا و رفع نشود، تعویض قطعه مشکل را برنمی‌گرداند.",
  },
  {
    title: "تکیه بر مشخصات سازنده",
    text: "گشتاور، روغن و روش نصب هر مدل متفاوت است. مرجع این مقادیر، مستندات سازندهٔ خودرو و توربو است.",
  },
  {
    title: "توضیح روشن",
    text: "بخش آموزشی این وب‌سایت برای همین ساخته شده است: اینکه مالک خودرو و تعمیرکار بدانند چه چیزی و چرا بررسی می‌شود.",
  },
] as const;

const SERVICE_BRANDS = [
  {
    name: "GARRETT",
    logo: "https://www.garrettmotion.com/wp-content/themes/garrettmotion/images/logo.svg",
    logoAlt: "لوگوی رسمی Garrett Motion",
  },
  {
    name: "HOLSET",
  },
  {
    name: "SCHWITZER",
  },
  {
    name: "MASTER POWER",
    logo: "https://www.masterpower.com.br/front/images/logos/logo-full.svg",
    logoAlt: "لوگوی رسمی Master Power Turbos",
  },
  { name: "ADP" },
  { name: "TURBO TECH" },
  { name: "MAX POWER" },
  { name: "RG TURBO" },
] as const;

const PARTNER_ORGANIZATIONS = [
  "شرکت کیسون",
  "شرکت مدلل",
  "شرکت پارکت",
  "پتروشیمی غدیر",
  "اتوبوسرانی اهواز",
  "تعمیرکاران مجاز دیزل ژنراتور پیمانکاران نفت و گاز و پتروشیمی",
  "تعمیرکاران مجاز شناورهای دریایی",
  "خدمات موتوری شهرداری اهواز",
  "شهرداری هویزه",
  "پخش داروی رازی",
  "نمایندگی مجاز تیپاکس اهواز",
  "شرکت اکسیر صنعت",
  "شرکت‌های چینی مستقر در جفیر",
  "تعمیرکاران مجاز خودروهای تیگو ۸، تیگو ۷، لاماری، جک S5، هایما ۷، کلوت، فوتون تونلند دیزل و بنزینی",
  "تعمیرکاران مجاز خودروهای منطقه آزاد اروند؛ خودروهای هایس، هایلوکس دیزل، بنز، بی‌ام‌و، لکسوس و فورد",
] as const;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://oxinturbo.ir/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/about" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        code="05"
        eyebrow="درباره ما"
        title="کار ما توربوشارژر است"
        lead="اکسین‌توربو نام تجاری جدید مجموعه ایران‌توربو در اهواز است؛ همان کسب‌وکار با سابقه فعالیت از سال ۲۰۱۳ در زمینه فروش، تعمیر، بازسازی و عیب‌یابی توربوشارژر."
        facts={SERVICES.map((s, i) => ({ label: pad(i + 1), value: s.title }))}
      />

      <section aria-labelledby="approach" className="sheet">
        <Container className="py-16 sm:py-24">
          <SectionHeading id="approach" eyebrow="شیوهٔ کار" title="سه اصل در هر کار" />
          <ol className="mt-12 grid gap-px border border-border bg-border md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="reveal bg-background p-7 sm:p-9">
                <p className="tech text-4xl font-medium leading-none text-primary">{pad(i + 1)}</p>
                <h3 className="mt-6 text-2xl font-extrabold">{p.title}</h3>
                <p className="mt-3 text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <MoreLink to="/services">توانمندی‌ها را ببینید</MoreLink>
          </div>
        </Container>
      </section>

      <section aria-labelledby="credentials" className="sheet border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="credentials"
            eyebrow="آموزش و گواهی‌های فنی"
            title="دانش فنی، پشتوانه تخصص"
            lead="مهندسی دقیق برای عملکردی فراتر از انتظار"
          />
          <div className="mt-5 max-w-3xl space-y-4 text-muted-foreground">
            <p>
              این گواهی‌ها حاصل گذراندن دوره‌های آموزشی تخصصی مرتبط با فناوری توربوشارژر در مجموعهٔ
              Garrett هستند؛ مدارکی که نشان‌دهندهٔ توجه مستمر ما به یادگیری، به‌روز نگه‌داشتن دانش
              فنی و شناخت دقیق‌تر سیستم‌های توربوشارژر است.
            </p>
            <p>
              در اکسین‌توربو، این پشتوانهٔ آموزشی در کنار تجربهٔ عملی تعمیرگاه به کار گرفته می‌شود:
              از شناخت ساختار و نحوهٔ عملکرد توربو تا بررسی اصولی ایرادها و پیدا کردن علت اصلی خرابی.
              هدف ما صرفاً تعویض یک قطعه نیست؛ می‌خواهیم پیش از هر تصمیم، شرایط روغن‌کاری، مسیر هوا،
              کنترل فشار بوست و عوامل جانبی مؤثر بر عملکرد توربو به‌درستی بررسی شوند.
            </p>
            <p className="text-sm">
              این مدارک، گواهی آموزش تخصصی هستند و به‌معنای نمایندگی رسمی Garrett نیستند.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              { src: "Cert1.jpg", alt: "گواهی آموزش فنی Garrett شماره یک" },
              { src: "Cert2.jpg", alt: "گواهی آموزش فنی Garrett شماره دو" },
              { src: "Cert3.jpg", alt: "گواهی آموزش فنی Garrett شماره سه" },
              { src: "Cer4.jpg", alt: "گواهی آموزش فنی Garrett شماره چهار" },
            ].map((certificate) => (
              <a
                key={certificate.src}
                href={`https://s3.sakoostorage.ir/oxinturbo-images/Images/${certificate.src}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden border border-border bg-background p-3 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label={`مشاهده بزرگ‌تر: ${certificate.alt}`}
              >
                <img
                  src={`https://s3.sakoostorage.ir/oxinturbo-images/Images/${certificate.src}`}
                  alt={certificate.alt}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="aspect-[4/3] w-full bg-muted object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="mt-3 block text-sm font-semibold text-muted-foreground">
                  مشاهده مدرک
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="service-brands" className="border-b border-border bg-background">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="service-brands"
            eyebrow="برندهای مورد استفاده"
            title="برندهایی که از آن‌ها برای ارائه خدمات استفاده می‌شود"
            lead="در فرایند تعمیر، بازسازی و تأمین قطعات توربوشارژر، از محصولات و راهکارهای این برندها استفاده می‌کنیم."
          />
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {SERVICE_BRANDS.map((brand) => (
              <li key={brand.name} className="flex min-h-28 items-center justify-center border border-border bg-white p-5 text-center">
                {"logo" in brand ? (
                  <img
                    src={brand.logo}
                    alt={brand.logoAlt}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                    width="180"
                    height="72"
                    className="h-12 w-full max-w-[180px] object-contain"
                  />
                ) : (
                  <span className="font-extrabold tracking-wide text-blue-950">{brand.name}</span>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="partner-organizations" className="sheet border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="partner-organizations"
            eyebrow="سوابق همکاری"
            title="ارگان‌ها و مجموعه‌هایی که با آن‌ها همکاری داشته‌ایم"
            lead="گستره‌ای از مجموعه‌های صنعتی، خدماتی، ناوگان‌های حمل‌ونقل و فعالان حوزه تعمیر و نگهداری خودرو و تجهیزات."
          />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNER_ORGANIZATIONS.map((organization, index) => (
              <li
                key={organization}
                className="flex min-h-20 items-start gap-4 border border-border bg-background p-5"
              >
                <span className="tech shrink-0 pt-0.5 text-sm font-semibold text-primary">
                  {pad(index + 1)}
                </span>
                <span className="font-semibold leading-7 text-foreground">{organization}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="place" className="border-b border-border">
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <Figure
              name="compressor"
              alt="نمای نزدیک چرخ کمپرسور توربوشارژر"
              sizes="(min-width: 1024px) 600px, 100vw"
              caption="تصاویر این وب‌سایت برای توضیح مطالب تهیه شده‌اند"
              code="FIG."
            />
          </div>
          <div className="lg:col-span-6">
            <SectionHeading id="place" eyebrow="نشانی" title="کارگاه در اهواز" />
            <address className="mt-6 text-xl font-bold not-italic text-steel sm:text-2xl">
              {CONTACT.address}
            </address>
            <p className="mt-5 max-w-xl text-muted-foreground">
              مطالب این وب‌سایت راهنمای عمومی است و جایگزین دستورالعمل سازندهٔ خودرو یا بازرسی حضوری
              قطعه نیست.
            </p>
            <a
              href={CONTACT.map}
              target="_blank"
              rel="noopener noreferrer"
              className={cta({ variant: "outline", className: "mt-8" })}
            >
              <MapPin aria-hidden="true" className="size-4" />
              مسیریابی در گوگل‌مپ
            </a>
          </div>
        </Container>
      </section>

      <section aria-labelledby="brand-continuity" className="sheet border-b border-border">
        <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <SectionHeading
              id="brand-continuity"
              eyebrow="همراه با ایران‌توربو"
              title="یک مجموعه، با نامی تازه"
              lead="اکسین‌توربو ادامه فعالیت همان مجموعه‌ای است که از سال ۲۰۱۳ با نام ایران‌توربو در اهواز شناخته می‌شد. نام تجاری تازه، ادامه همان تجربه، خدمات و مسیر تخصصی در زمینه توربوشارژر است."
            />
            <p className="mt-5 max-w-3xl text-muted-foreground">
              صفحه اینستاگرام ایران‌توربو نیز برای دنبال‌کردن نمونه‌کارها، فعالیت‌ها و محتوای تصویری مجموعه در دسترس است.
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <a
              href="https://www.instagram.com/iranturbo/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="مشاهده صفحه اینستاگرام ایران‌توربو"
              className={cta({ variant: "outline" })}
            >
              <Instagram aria-hidden="true" className="size-4" />
              اینستاگرام ایران‌توربو
            </a>
            <span className="text-sm font-semibold text-muted-foreground" dir="ltr">
              @iranturbo
            </span>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}