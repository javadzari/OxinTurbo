import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";

import { Container, Eyebrow } from "@/components/site/parts";
import { getCatalogProduct } from "@/lib/catalog";
import { useDenaReferencePrice } from "@/lib/use-dena-reference-price";
import { CONTACT, whatsappInquiry } from "@/lib/site";

export const Route = createFileRoute("/catalog/$slug")({
  head: ({ params }) => {
    const product = getCatalogProduct(params.slug);
    const title = product
      ? product.name + " | کاتالوگ اکسین‌توربو"
      : "محصول پیدا نشد | اکسین‌توربو";
    const description = product
      ? product.description + " استعلام قیمت و امکان تأمین از اکسین‌توربو اهواز."
      : "محصول موردنظر در کاتالوگ اکسین‌توربو پیدا نشد.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: "https://oxinturbo.ir/catalog/" + params.slug }],
      scripts: product
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "WebPage",
                name: title,
                description,
                url: "https://oxinturbo.ir/catalog/" + params.slug,
                inLanguage: "fa-IR",
                breadcrumb: {
                  "@type": "BreadcrumbList",
                  itemListElement: [
                    {
                      "@type": "ListItem",
                      position: 1,
                      name: "خانه",
                      item: "https://oxinturbo.ir/",
                    },
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: "کاتالوگ قطعات",
                      item: "https://oxinturbo.ir/catalog",
                    },
                    {
                      "@type": "ListItem",
                      position: 3,
                      name: product.name,
                      item: "https://oxinturbo.ir/catalog/" + params.slug,
                    },
                  ],
                },
              }),
            },
          ]
        : [],
    };
  },
  component: CatalogProductPage,
});

function CatalogProductPage() {
  const { slug } = Route.useParams();
  const product = getCatalogProduct(slug);
  const [activeImage, setActiveImage] = useState(0);
  const images = product?.images ?? [];
  const referencePrice = useDenaReferencePrice(slug === "cartridge-dena-plus");

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl font-black">این محصول در کاتالوگ پیدا نشد.</h1>
        <Link to="/catalog" className="mt-6 inline-flex items-center gap-2 text-primary">
          بازگشت به کاتالوگ <ArrowRight className="size-4" />
        </Link>
      </Container>
    );
  }

  const inquiry = whatsappInquiry("استعلام " + product.name);
  const displayPrice =
    product.slug === "cartridge-dena-plus" ? referencePrice.priceToman : product.priceToman;

  return (
    <>
      <header className="border-b border-border bg-grid">
        <Container className="py-8 sm:py-12">
          <nav aria-label="مسیر صفحه" className="text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              خانه
            </Link>
            <span className="mx-2">/</span>
            <Link to="/catalog" className="hover:text-primary">
              کاتالوگ قطعات
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
          <div className="mt-10 max-w-4xl">
            <Eyebrow code="PRODUCT / INQUIRY">{product.categoryLabel}</Eyebrow>
            <h1 className="mt-5 text-3xl font-black leading-[1.5] sm:text-5xl">{product.name}</h1>
            <p className="mt-5 text-lg leading-9 text-muted-foreground">{product.description}</p>
          </div>
        </Container>
      </header>
      <section className="sheet">
        <Container className="grid gap-8 py-12 lg:grid-cols-2 lg:py-20">
          <div className="min-w-0">
            {images.length ? (
              <>
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border border-border bg-white p-3">
                  <img
                    src={images[activeImage]}
                    alt={product.name + " - تصویر " + (activeImage + 1)}
                    className="h-full w-full object-contain"
                    fetchPriority="high"
                  />
                </div>
                {images.length > 1 && (
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {images.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        aria-label={"نمایش تصویر " + (index + 1) + " از " + product.name}
                        aria-pressed={activeImage === index}
                        className={
                          "flex aspect-square items-center justify-center overflow-hidden border bg-white p-1 transition-colors " +
                          (activeImage === index
                            ? "border-primary"
                            : "border-border hover:border-primary/60")
                        }
                      >
                        <img
                          src={image}
                          alt=""
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center border border-border bg-grid bg-background">
                <p className="text-sm text-muted-foreground">
                  تصویر واقعی این محصول به‌زودی اضافه می‌شود.
                </p>
              </div>
            )}
          </div>
          <div className="flex flex-col justify-center">
            <Eyebrow code="SPEC / CHECK">اطلاعات و تطبیق فنی</Eyebrow>
            <h2 className="mt-4 text-2xl font-extrabold">خودروهای مرتبط</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {product.vehicles.map((vehicle) => (
                <span key={vehicle} className="border border-line bg-card px-3 py-2 text-sm">
                  {vehicle}
                </span>
              ))}
            </div>
            <h2 className="mt-8 text-xl font-extrabold">نکته پیش از سفارش</h2>
            <p className="mt-3 leading-8 text-muted-foreground">{product.note}</p>
            <div className="mt-8 border border-primary/50 bg-background p-5">
              <p className="text-xs text-muted-foreground">قیمت و امکان تأمین</p>
              {displayPrice ? (
                <>
                  <p className="mt-2 text-2xl font-black text-primary">
                    {displayPrice.toLocaleString("fa-IR")} تومان
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    قیمت مرجع بازار؛ تطبیق کد فنی و مشخصات قطعه پیش از سفارش الزامی است.
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-2 text-xl font-black text-primary">
                    جهت استعلام قیمت تماس بگیرید
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    قیمت پس از بررسی شماره فنی، کیفیت و موجودی قابل تأمین اعلام می‌شود.
                  </p>
                </>
              )}
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={inquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 bg-primary px-5 font-bold text-primary-foreground hover:bg-primary-glow"
              >
                <MessageCircle className="size-4" /> استعلام در واتساپ
              </a>
              <a
                href={CONTACT.tel}
                className="inline-flex h-12 items-center justify-center gap-2 border border-line px-5 font-bold hover:border-primary hover:text-primary"
              >
                <Phone className="size-4" /> تماس تلفنی
              </a>
            </div>
            <Link
              to="/catalog"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
            >
              <ArrowRight className="size-4" /> بازگشت به همه محصولات
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
