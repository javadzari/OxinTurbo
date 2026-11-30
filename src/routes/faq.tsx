import { createFileRoute } from "@tanstack/react-router";

import { FaqList } from "@/components/site/blocks";
import { ContactBand, Container, MoreLink, PageHeader } from "@/components/site/parts";
import { FAQ } from "@/lib/content";

const TITLE = "پرسش‌های متداول توربوشارژر | OxinTurbo";
const DESCRIPTION =
  "پاسخ به پرسش‌های پرتکرار دربارهٔ توربوشارژر: دود آبی، تعمیر یا تعویض، کارتریج، خرابی دوبارهٔ توربو، گشتاور و روغن، و کدهای خطای بوست.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/faq" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/faq" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        code="FAQ"
        eyebrow="پرسش‌های متداول"
        title="پرسش‌هایی که بیشتر می‌شنویم"
        lead="پاسخ‌ها کلی‌اند. برای خودروی خودتان، مشخصات سازنده و بررسی حضوری ملاک است."
      />
      <section className="sheet">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <FaqList items={FAQ} />
            <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:gap-10">
              <MoreLink to="/glossary">واژه‌نامهٔ اصطلاح‌های توربو</MoreLink>
              <MoreLink to="/troubleshooting">عیب‌یابی از روی نشانه</MoreLink>
            </div>
          </div>
        </Container>
      </section>
      <ContactBand />
    </>
  );
}