import { createFileRoute } from "@tanstack/react-router";

import { CaseList, Notice, SymptomIndex } from "@/components/site/blocks";
import {
  ContactBand,
  Container,
  MoreLink,
  PageHeader,
  PointList,
  SectionHeading,
} from "@/components/site/parts";
import {
  CASES_NOTICE,
  DIFFERENTIALS,
  FAULT_CODES,
  SYMPTOMS,
  SYMPTOM_NOTICE,
  pad,
} from "@/lib/content";

const TITLE = "عیب‌یابی توربو شارژ؛ علائم خرابی و روش تشخیص | اکسین‌توربو";
const DESCRIPTION =
  "راهنمای عیب‌یابی توربوشارژر؛ بررسی دود، روغن‌ریزی، افت بوست، صدای سوت، خرابی عملگر و کدهای خطا، همراه با نمونه‌های واقعی تعمیرات اکسین‌توربو.";

export const Route = createFileRoute("/troubleshooting")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://oxinturbo.ir/troubleshooting" },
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
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/troubleshooting" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHeader
        code="04"
        eyebrow="عیب‌یابی"
        title="از نشانه شروع کنید، نه از تعویض توربو"
        lead="نشانه‌ای را که می‌بینید انتخاب کنید. برای هر کدام علت‌های احتمالی، بررسی‌های لازم و گام بعدی عیب‌یابی آمده است."
        facts={[
          { label: "نشانه‌ها", value: "دود، بوست، صدا، روغن، کد خطا" },
          { label: "برای هر نشانه", value: "علت، بررسی، گام بعدی" },
        ]}
      />

      <section aria-label="راهنماهای تخصصی خودروها" className="border-b border-border">
        <Container className="py-8 sm:py-10">
          <div className="border-r-2 border-primary bg-card px-5 py-5 sm:px-7">
            <p className="tech text-xs text-primary">راهنمای تخصصی خودرو</p>
            <h2 className="mt-2 text-lg font-extrabold sm:text-xl">
              عیب‌یابی توربوشارژر فوتون تونلند دیزل
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-7 text-muted-foreground">
              راهنمای مرحله‌به‌مرحله بررسی افت بوست، نشتی روغن، عملگر برقی VGT و سیستم تهویه کارتر (CCV)، همراه با چک‌لیست عیب‌یابی.
            </p>
            <div className="mt-4">
              <MoreLink to="/foton-tunland-diesel-turbo-diagnostics">
                ورود به راهنمای کامل فوتون تونلند دیزل
              </MoreLink>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="index" className="sheet">
        <Container className="py-14 sm:py-20">
          <Notice title="نشانه، اثبات خرابی توربو نیست">{SYMPTOM_NOTICE}</Notice>
          <h2 id="index" className="mt-12 text-sm font-semibold text-steel">
            نشانه را انتخاب کنید
          </h2>
          <SymptomIndex className="mt-5" />
        </Container>
      </section>

      <section aria-label="شرح نشانه‌ها" className="border-b border-border">
        <Container className="py-16 sm:py-24">
          <div className="space-y-6">
            {SYMPTOMS.map((s, i) => (
              <article
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="reveal scroll-mt-24 border border-border bg-card target:border-primary"
              >
                <header className="grid gap-4 border-b border-border p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <p className="tech text-xs text-primary">
                      {pad(i + 1)} · {s.tag}
                    </p>
                    <h2 id={`${s.id}-title`} className="mt-2 text-2xl font-black sm:text-3xl">
                      {s.title}
                    </h2>
                  </div>
                  <p className="text-muted-foreground sm:text-lg lg:col-span-8">{s.what}</p>
                </header>
                <div className="grid md:grid-cols-2">
                  <div className="p-6 sm:p-8">
                    <h3 className="text-sm font-semibold text-steel">علت‌های احتمالی</h3>
                    <div className="mt-4">
                      <PointList items={s.causes} />
                    </div>
                  </div>
                  <div className="border-t border-border p-6 sm:p-8 md:border-r md:border-t-0">
                    <h3 className="text-sm font-semibold text-steel">چه چیزی بررسی شود</h3>
                    <div className="mt-4">
                      <PointList items={s.checks} strong />
                    </div>
                  </div>
                </div>
                <p className="flex items-start gap-4 border-t border-border bg-background px-6 py-5 text-[15px] sm:px-8">
                  <span className="tech mt-1 shrink-0 border border-primary px-1.5 text-xs leading-5 text-primary">
                    NEXT
                  </span>
                  <span>
                    <span className="font-bold">گام بعدی: </span>
                    {s.next}
                  </span>
                </p>
                {s.id === "codes" ? (
                  <div className="border-t border-border p-6 sm:p-8">
                    <h3 className="text-sm font-semibold text-steel">معنای عمومی چند کد پرتکرار</h3>
                    <dl className="mt-5 grid gap-px border border-border bg-border md:grid-cols-2">
                      {FAULT_CODES.map((c) => (
                        <div key={c.code} className="bg-card p-5">
                          <dt className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                            <span className="tech text-lg font-medium text-primary">{c.code}</span>
                            {c.code === "شرح متنی" ? (
                              <a
                                href="/foton-tunland-diesel-turbo-diagnostics"
                                className="font-bold text-primary underline-offset-4 hover:underline"
                              >
                                {c.name}
                              </a>
                            ) : (
                              <span className="font-bold">{c.name}</span>
                            )}
                            <span className="text-xs text-muted-foreground">({c.kind})</span>
                          </dt>
                          <dd className="mt-2 text-[15px] text-muted-foreground">
                            نخست بررسی شود: {c.check}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="differential" className="sheet">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="differential"
            eyebrow="بررسی‌های افتراقی"
            title="پیش از نتیجه‌گیری دربارهٔ توربو"
            lead="این هشت مورد می‌توانند همان نشانه‌هایی را بسازند که به توربو نسبت داده می‌شود."
          />
          <ol className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIALS.map((d, i) => (
              <li key={d.title} className="bg-background p-6">
                <p className="tech text-xs text-primary">{pad(i + 1)}</p>
                <h3 className="mt-2 text-lg font-extrabold">{d.title}</h3>
                <p className="mt-2 text-[15px] text-muted-foreground">{d.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="cases" aria-labelledby="cases-title" className="scroll-mt-24 border-b border-border">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            id="cases-title"
            eyebrow="نمونه‌های کارگاهی"
            title="چند نمونه از خودروهای بررسی‌شده"
          />
          <Notice title="نمونه است، نه قاعده" className="mt-8 max-w-3xl">
            {CASES_NOTICE}
          </Notice>
          <CaseList className="mt-10" />
          <div className="mt-12">
            <MoreLink to="/diagnosis">تشخیص چشمی: ظاهر قطعهٔ آسیب‌دیده چه می‌گوید</MoreLink>
            <div className="mt-4">
              <MoreLink to="/foton-tunland-diesel-turbo-diagnostics">
                راهنمای کامل عیب‌یابی توربوشارژر فوتون تونلند دیزل
              </MoreLink>
            </div>
          </div>
        </Container>
      </section>

      <ContactBand />
    </>
  );
}
