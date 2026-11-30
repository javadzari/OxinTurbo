import { createFileRoute } from "@tanstack/react-router";

import { ContactBand, Container, MoreLink, PageHeader } from "@/components/site/parts";
import { GLOSSARY } from "@/lib/content";

const TITLE = "واژه‌نامهٔ توربوشارژر | OxinTurbo";
const DESCRIPTION =
  "معنای اصطلاح‌های فنی توربوشارژر به زبان ساده: بوست، کارتریج (CHRA)، وست‌گیت، عملگر، VGT، توئین‌اسکرول، اینترکولر، PCV، لقی شفت و پرایم.";

export const Route = createFileRoute("/glossary")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/glossary" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/glossary" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        code="A–Z"
        eyebrow="واژه‌نامه"
        title="اصطلاح‌های توربو به زبان ساده"
        lead="واژه‌هایی که در تعمیرگاه، روی فاکتور یا در دستگاه عیب‌یاب می‌بینید."
      />
      <section className="sheet">
        <Container className="py-16 sm:py-24">
          <dl className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {GLOSSARY.map((g) => (
              <div key={g.en} className="bg-background p-6">
                <dt>
                  <span className="block text-lg font-extrabold">{g.fa}</span>
                  <span lang="en" className="tech mt-1 block text-right text-[11px] text-primary">
                    {g.en}
                  </span>
                </dt>
                <dd className="mt-3 text-[15px] text-muted-foreground">{g.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:gap-10">
            <MoreLink to="/guide">راهنمای فنی: سازوکار و اجزا</MoreLink>
            <MoreLink to="/faq">پرسش‌های متداول</MoreLink>
          </div>
        </Container>
      </section>
      <ContactBand />
    </>
  );
}