import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle, Search, Wrench } from "lucide-react";

import { Container, Eyebrow, PageHeader, SectionHeading } from "@/components/site/parts";
import { CATALOG_CATEGORIES, CATALOG_PRODUCTS, type CatalogCategory } from "@/lib/catalog";
import { CONTACT, whatsappInquiry } from "@/lib/site";
import { useDenaReferencePrice } from "@/lib/use-dena-reference-price";

const TITLE = "کاتالوگ قطعات توربو شارژ | اکسین‌توربو";
const DESCRIPTION =
  "کاتالوگ تخصصی توربو شارژ کامل، کارتریج و مغزی، قطعات جانبی و توربو ماشین سنگین؛ مشاهده محصولات و استعلام تلفنی از اکسین‌توربو اهواز.";

function normalizeSearchText(value: string) {
  return value
    .toLocaleLowerCase("fa")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[ـ\u200c\u200f]/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function matchesCatalogSearch(product: (typeof CATALOG_PRODUCTS)[number], query: string) {
  const aliases: Record<string, string[]> = {
    "cartridge-dena-plus": ["دنا توربو", "دنا پلاس توربو", "dena turbo", "dena plus", "ef7 turbo"],
    "cartridge-shahin": ["شاهین توربو", "shahin turbo"],
    "cartridge-jac-s5": ["جک اس فایو", "جک اس ۵", "jac s5", "جک s5"],
    "complete-turbo-passenger": ["توربو کامل", "توربوشارژ کامل", "turbocharger"],
    "heavy-duty-turbo": ["فوتون دیزل", "توربو دیزل", "ماشین سنگین"],
    "turbo-parts-accessories": ["لوازم توربو", "قطعات توربو", "اکچویتور", "واشر توربو"],
  };
  const searchable = normalizeSearchText(
    [product.name, ...product.vehicles, ...product.tags, ...(aliases[product.slug] ?? [])].join(
      " ",
    ),
  );
  const tokens = normalizeSearchText(query).split(" ").filter(Boolean);
  return tokens.every((token) => searchable.includes(token));
}

export const Route = createFileRoute("/catalog/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://oxinturbo.ir/catalog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: TITLE,
          description: DESCRIPTION,
          url: "https://oxinturbo.ir/catalog",
          inLanguage: "fa-IR",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: CATALOG_PRODUCTS.map((product, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: product.name,
              url: "https://oxinturbo.ir/catalog/" + product.slug,
            })),
          },
        }),
      },
    ],
  }),
  component: CatalogPage,
});

function formatCatalogPrice(
  product: { slug: string; priceToman?: number },
  denaReferencePrice: number,
) {
  const price = product.slug === "cartridge-dena-plus" ? denaReferencePrice : product.priceToman;
  return price ? price.toLocaleString("fa-IR") + " تومان" : "جهت استعلام قیمت تماس بگیرید";
}

function CatalogPage() {
  const [category, setCategory] = useState<"all" | CatalogCategory>("all");
  const [search, setSearch] = useState("");
  const denaReferencePrice = useDenaReferencePrice();
  const products = useMemo(() => {
    return CATALOG_PRODUCTS.filter((product) => {
      const inCategory = category === "all" || product.category === category;
      return inCategory && (!search.trim() || matchesCatalogSearch(product, search));
    });
  }, [category, search]);

  return (
    <>
      <PageHeader
        code="CATALOG / 01"
        eyebrow="کاتالوگ تخصصی قطعات"
        title="قطعه درست، با تطبیق فنی"
        lead="توربو شارژ کامل، کارتریج و مغزی و قطعات جانبی را بر اساس نوع قطعه یا خودروی خود پیدا کنید. برای هر محصول، قیمت و امکان تأمین پس از بررسی مشخصات اعلام می‌شود."
        facts={[
          { label: "روش سفارش", value: "تماس و استعلام مستقیم" },
          { label: "پرداخت آنلاین", value: "ندارد" },
        ]}
      />
      <section className="border-b border-border">
        <Container className="py-8 sm:py-12">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <Eyebrow code="FIND / 01">جست‌وجوی قطعه</Eyebrow>
              <label htmlFor="catalog-search" className="mt-3 block text-sm font-semibold">
                نام خودرو یا قطعه را وارد کنید
              </label>
              <div className="relative mt-2 max-w-2xl">
                <Search
                  aria-hidden="true"
                  className="absolute right-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="catalog-search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="مثلاً دنا پلاس، شاهین، جک S5، کارتریج..."
                  className="h-14 w-full border border-line bg-card pr-12 pl-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
                />
                {search.trim() && (
                  <div
                    className="absolute inset-x-0 top-full z-20 mt-1 border border-border bg-card shadow-xl"
                    role="listbox"
                    aria-label="نتایج جست‌وجو"
                  >
                    {products.length ? (
                      products.slice(0, 5).map((product) => (
                        <Link
                          key={product.slug}
                          to="/catalog/$slug"
                          params={{ slug: product.slug }}
                          className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 text-sm last:border-b-0 hover:bg-muted"
                          role="option"
                          aria-selected="false"
                        >
                          <span className="font-semibold">{product.name}</span>
                          <span className="shrink-0 text-xs text-primary">
                            {product.categoryLabel}
                          </span>
                        </Link>
                      ))
                    ) : (
                      <p className="px-4 py-3 text-sm text-muted-foreground">
                        موردی پیدا نشد؛ نام خودرو یا قطعه را ساده‌تر وارد کنید.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              برای انتخاب دقیق، مدل موتور و کد فنی توربو بررسی می‌شود.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-2" aria-label="فیلتر دسته‌بندی محصولات">
            {CATALOG_CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                aria-pressed={category === item.id}
                className={
                  category === item.id
                    ? "border border-primary bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
                    : "border border-line bg-card px-4 py-2 text-sm font-semibold text-muted-foreground hover:border-primary hover:text-foreground"
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </Container>
      </section>
      <section className="sheet">
        <Container className="py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              code="CATALOG / 02"
              eyebrow="محصولات قابل استعلام"
              title="فهرست قطعات"
              lead="این فهرست برای شروع کاتالوگ است. تصاویر واقعی، شماره فنی و جزئیات تأییدشده پس از دریافت اطلاعات هر قطعه تکمیل می‌شوند."
            />
            <p className="tech text-sm text-primary">
              {String(products.length).padStart(2, "0")} ITEMS
            </p>
          </div>
          {products.length ? (
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
              {products.map((product, index) => (
                <article
                  key={product.slug}
                  className="group flex min-w-0 flex-col border border-border bg-card transition-colors hover:border-primary/70"
                >
                  <Link to="/catalog/$slug" params={{ slug: product.slug }} className="block">
                    <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-border bg-white">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-contain p-3 transition-transform group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-grid bg-background" />
                          <div className="absolute inset-0 bg-ember opacity-60" />
                          <div className="relative flex size-20 items-center justify-center border border-line bg-card text-primary transition-transform group-hover:scale-105">
                            <Wrench aria-hidden="true" className="size-9" />
                          </div>
                          <span className="absolute bottom-3 right-4 text-[11px] text-muted-foreground">
                            تصویر محصول به‌زودی
                          </span>
                        </>
                      )}
                      <span className="tech absolute left-4 top-4 bg-white/90 px-2 py-1 text-xs text-muted-foreground">
                        OT / {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <p className="text-xs font-semibold text-primary">{product.categoryLabel}</p>
                    <h2 className="mt-2 text-base font-extrabold leading-7 sm:text-xl sm:leading-8">
                      <Link
                        to="/catalog/$slug"
                        params={{ slug: product.slug }}
                        className="transition-colors hover:text-primary"
                      >
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted-foreground sm:text-sm sm:leading-7">
                      {product.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {product.vehicles.slice(0, 3).map((vehicle) => (
                        <span
                          key={vehicle}
                          className="border border-border px-2 py-1 text-[11px] text-muted-foreground"
                        >
                          {vehicle}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                      <span className="text-xs font-bold leading-5 text-foreground sm:text-sm">
                        {formatCatalogPrice(product, denaReferencePrice.priceToman)}
                      </span>
                      <Link
                        to="/catalog/$slug"
                        params={{ slug: product.slug }}
                        aria-label={"جزئیات " + product.name}
                        className="flex size-10 shrink-0 items-center justify-center border border-line text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <ArrowLeft aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-border bg-card px-6 py-12 text-center">
              <p className="font-semibold">محصولی با این عبارت پیدا نشد.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("all");
                }}
                className="mt-4 text-sm font-semibold text-primary"
              >
                پاک کردن فیلترها
              </button>
            </div>
          )}
        </Container>
      </section>
      <section className="border-b border-border">
        <Container className="grid gap-8 py-14 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow code="ORDER / 03">استعلام و تطبیق قطعه</Eyebrow>
            <h2 className="mt-4 text-3xl font-black">قبل از سفارش، قطعه را دقیق تطبیق می‌دهیم.</h2>
            <p className="mt-4 text-muted-foreground">
              نام خودرو به‌تنهایی برای انتخاب قطعه کافی نیست. عکس پلاک توربو، شماره فنی، مدل موتور و
              تصویر قطعه فعلی را ارسال کنید تا امکان تأمین و قیمت بررسی شود.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a
              href={whatsappInquiry("استعلام قطعه از کاتالوگ اکسین‌توربو")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 bg-primary px-6 font-bold text-primary-foreground hover:bg-primary-glow"
            >
              <MessageCircle aria-hidden="true" className="size-4" /> استعلام در واتساپ
            </a>
            <a
              href={CONTACT.tel}
              className="inline-flex h-12 items-center justify-center border border-line px-6 font-bold hover:border-primary hover:text-primary"
            >
              تماس تلفنی
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
