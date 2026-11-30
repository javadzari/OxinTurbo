import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";

import { ContactBand, Container, MoreLink, PageHeader } from "@/components/site/parts";
import { MISTAKES, pad } from "@/lib/content";

const TITLE = "خطاهای رایج نصب توربوشارژر | اکسین توربو";
const DESCRIPTION =
  "سه خطای رایج هنگام نصب توربو: گاز دادن بلافاصله پس از استارت، استفادهٔ دوباره از روغن و فیلتر کهنه، و گرفتگی یا نشتی مسیر برگشت روغن؛ به‌همراه راه درست.";

export const Route = createFileRoute("/mistakes")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/mistakes" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/mistakes" }],
  }),
  component: Mistakes,
});

function Mistakes() {
  return (
    <>
      <PageHeader
        code="04"
        eyebrow="خطاهای رایج"
        title="سه خطای رایج در نصب توربو"
        lead="این سه اشتباه ساده‌اند، اما هر کدام می‌تواند توربوی سالم را در مدت کوتاهی از کار بیندازد."
      />

      <section className="sheet">
        <Container className="py-16 sm:py-24">
          <ol className="space-y-8">
            {MISTAKES.map((m, i) => (
              <li key={m.title} className="reveal">
                <article className="border border-border bg-card">
                  <header className="flex items-start gap-5 border-b border-border p-6 sm:items-center sm:p-8">
                    <span className="tech text-3xl font-medium leading-none text-primary sm:text-4xl">
                      {pad(i + 1)}
                    </span>
                    <h2 className="text-2xl font-extrabold sm:text-3xl">{m.title}</h2>
                  </header>
                  <div className="grid md:grid-cols-2">
                    <div className="p-6 sm:p-8">
                      <h3 className="flex items-center gap-2.5 text-sm font-semibold text-steel">
                        <X aria-hidden="true" className="size-4" />
                        چرا مشکل‌ساز است
                      </h3>
                      <p className="mt-3 text-muted-foreground">{m.why}</p>
                    </div>
                    <div className="border-t border-border bg-background p-6 sm:p-8 md:border-r md:border-t-0">
                      <h3 className="flex items-center gap-2.5 text-sm font-semibold text-primary">
                        <Check aria-hidden="true" className="size-4" />
                        راه درست
                      </h3>
                      <p className="mt-3 text-lg font-medium leading-loose">{m.right}</p>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
          <div className="mt-12">
            <MoreLink to="/installation">راهنمای کامل هفت گام نصب</MoreLink>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}