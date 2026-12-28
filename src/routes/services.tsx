import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Photo } from "@/components/site/Photo";
import {
  ContactBand,
  Container,
  MoreLink,
  PageHeader,
  PointList,
  cta,
  type PagePath,
} from "@/components/site/parts";
import { SERVICES, pad } from "@/lib/content";
import { whatsappInquiry } from "@/lib/site";
import { cn } from "@/lib/utils";

const TITLE = "تعمیر توربو شارژ | بازسازی و عیب‌یابی تخصصی | اکسین‌توربو";
const DESCRIPTION =
  "تعمیر توربو شارژ در اکسین‌توربو: عیب‌یابی افت بوست و روغن‌ریزی، بررسی شفت و یاتاقان، بازسازی و بالانس مجموعه و تأمین قطعه متناسب با مشخصات خودرو در اهواز.";

const RELATED: Record<string, { to: PagePath; label: string }> = {
  repair: { to: "/diagnosis", label: "نشانه‌های ظاهری خرابی توربو" },
  sales: { to: "/technologies", label: "انواع توربوشارژر" },
  diagnosis: { to: "/troubleshooting", label: "عیب‌یابی از روی نشانه" },
};

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://oxinturbo.ir/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "تعمیر توربو شارژ",
          serviceType: ["تعمیر توربو شارژ", "بازسازی توربو شارژ", "عیب‌یابی توربو شارژ"],
          provider: {
            "@type": "AutoRepair",
            name: "OxinTurbo",
            url: "https://oxinturbo.ir/",
            telephone: "+989128943068",
            address: {
              "@type": "PostalAddress",
              addressLocality: "اهواز",
              streetAddress: "میدان انقلاب، سه‌راه خرمشهر",
              addressCountry: "IR",
            },
          },
          areaServed: { "@type": "City", name: "اهواز" },
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        code="01"
        eyebrow="توانمندی‌ها"
        title="تعمیر توربو شارژ؛ عیب‌یابی، بازسازی و تست تخصصی"
        lead="در کارگاه اکسین‌توربو در اهواز، تعمیر توربو شارژ با بررسی فنی پیش از تعمیر یا تعویض آغاز می‌شود؛ از عیب‌یابی افت بوست و روغن‌ریزی تا بازسازی، بالانس و تأمین قطعه متناسب با مشخصات خودرو."
        facts={SERVICES.map((s, i) => ({ label: pad(i + 1), value: s.title }))}
      />

      {SERVICES.map((s, i) => {
        const related = RELATED[s.id];
        return (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`${s.id}-title`}
            className={cn("scroll-mt-24", i % 2 === 0 ? "sheet" : "border-b border-border")}
          >
            <Container className="grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16">
              <div
                className={cn(
                  "reveal overflow-hidden border border-border bg-card shadow-plate lg:col-span-6",
                  i % 2 === 1 && "lg:order-last",
                )}
              >
                <Photo
                  name={s.photo}
                  alt={s.alt}
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="block aspect-[4/3] h-auto w-full object-cover"
                />
              </div>
              <div className="lg:col-span-6">
                <p className="tech text-sm text-primary">{pad(i + 1)}</p>
                <h2 id={`${s.id}-title`} className="mt-3 text-3xl font-black sm:text-[2.75rem] sm:leading-[1.3]">
                  {s.title}
                </h2>
                <p className="mt-5 text-muted-foreground sm:text-lg">{s.text}</p>
                <div className="mt-7">
                  <PointList items={s.points} strong />
                </div>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
                  <a
                    href={whatsappInquiry(s.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cta()}
                  >
                    <MessageCircle aria-hidden="true" className="size-4" />
                    استعلام در واتساپ
                  </a>
                  {related ? <MoreLink to={related.to}>{related.label}</MoreLink> : null}
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <ContactBand />
    </>
  );
}
