import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpLeft, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Container, PageHeader, PhoneNumber, cta } from "@/components/site/parts";
import { CONTACT, whatsappInquiry } from "@/lib/site";
import { cn } from "@/lib/utils";

const TITLE = "تماس و نشانی | اکسین توربو اهواز";
const DESCRIPTION =
  "راه‌های تماس با اکسین توربو: تلفن و واتساپ 0912 894 3068، اینستاگرام oxinturbo و نشانی کارگاه در اهواز، میدان انقلاب، سه‌راه خرمشهر.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://oxinturbo.ir/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/contact" }],
  }),
  component: Contact,
});

function Channel({
  href,
  external,
  icon,
  label,
  value,
}: {
  href: string;
  external?: boolean;
  icon: ReactNode;
  label: string;
  value: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-5 py-6 transition-colors hover:text-primary sm:gap-7 sm:py-8"
    >
      <span className="flex size-12 shrink-0 items-center justify-center border border-line text-primary transition-colors group-hover:border-primary sm:size-14">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="mt-1 text-2xl font-extrabold sm:text-3xl">{value}</span>
      </span>
      <ArrowUpLeft
        aria-hidden="true"
        className="size-6 shrink-0 text-line transition-colors group-hover:text-primary"
      />
    </a>
  );
}

function Contact() {
  return (
    <>
      <PageHeader
        code="06"
        eyebrow="تماس و نشانی"
        title="با OxinTurbo در ارتباط باشید"
        lead="برای تعمیر، خرید یا عیب‌یابی توربوشارژر تماس بگیرید، در واتساپ پیام بدهید یا به کارگاه در اهواز مراجعه کنید."
      />

      <section>
        <Container className="grid gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 className="text-sm font-semibold text-steel">راه‌های تماس</h2>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              <li>
                <Channel
                  href={CONTACT.tel}
                  icon={<Phone aria-hidden="true" className="size-5" />}
                  label="تماس تلفنی"
                  value={<PhoneNumber />}
                />
              </li>
              <li>
                <Channel
                  href={whatsappInquiry()}
                  external
                  icon={<MessageCircle aria-hidden="true" className="size-5" />}
                  label="استعلام در واتساپ"
                  value={<PhoneNumber />}
                />
              </li>
              <li>
                <Channel
                  href={CONTACT.instagram}
                  external
                  icon={<Instagram aria-hidden="true" className="size-5" />}
                  label="اینستاگرام"
                  value={<span className="tech">@{CONTACT.instagramHandle}</span>}
                />
              </li>
            </ul>
            <div className="mt-10 border border-border bg-card p-6 sm:p-8">
              <h2 className="font-bold">برای استعلام این موارد را بفرستید</h2>
              <ul className="mt-4 space-y-2 text-[15px] text-muted-foreground">
                <li>نام و مدل خودرو و نوع موتور</li>
                <li>نشانه‌ای که می‌بینید: دود، افت شتاب، صدا یا نشتی</li>
                <li>کد خطا، اگر با دستگاه عیب‌یاب خوانده شده است</li>
                <li>عکس پلاک توربو، اگر خوانا است</li>
              </ul>
            </div>
          </div>

          <div className="sheet border border-border lg:col-span-6">
            <a
              href={CONTACT.map}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="باز کردن موقعیت کارگاه در گوگل‌مپ"
              className="group relative block aspect-[16/9] overflow-hidden border-b border-border bg-surface"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 640 360"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 size-full text-line"
                fill="none"
                stroke="currentColor"
              >
                <defs>
                  <pattern id="plot" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M40 0H0V40" strokeWidth="1" opacity="0.35" />
                  </pattern>
                </defs>
                <rect width="640" height="360" fill="url(#plot)" stroke="none" />
                <path d="M0 180H640M320 0V360" strokeWidth="1" strokeDasharray="4 6" />
                <circle cx="320" cy="180" r="46" strokeWidth="1" />
                <circle cx="320" cy="180" r="96" strokeWidth="1" opacity="0.5" />
              </svg>
              <span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-primary text-primary-foreground transition-transform duration-200 group-hover:scale-110">
                <MapPin aria-hidden="true" className="size-5" />
              </span>
              <span className="tech absolute bottom-3 left-4 text-[11px] text-steel">
                {CONTACT.coordinates}
              </span>
            </a>
            <div className="p-7 sm:p-10">
              <h2 className="text-sm font-semibold text-steel">نشانی کارگاه</h2>
              <address className="mt-3 text-2xl font-extrabold not-italic leading-relaxed sm:text-3xl sm:leading-relaxed">
                {CONTACT.address}
              </address>
              <a
                href={CONTACT.map}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(cta(), "mt-8 w-full sm:w-auto")}
              >
                <MapPin aria-hidden="true" className="size-4" />
                مسیریابی در گوگل‌مپ
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}