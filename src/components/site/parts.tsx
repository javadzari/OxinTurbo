import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowLeft, ArrowUpLeft, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { CONTACT, whatsappInquiry } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Photo, type PhotoName } from "./Photo";

export const cta = cva(
  "inline-flex h-12 items-center justify-center gap-2.5 px-6 text-[15px] font-semibold transition-colors duration-200",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-glow hover:shadow-glow",
        outline: "border border-line text-foreground hover:border-primary hover:text-primary",
        quiet: "h-auto px-0 text-primary hover:text-primary-glow",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);
export type CtaVariant = VariantProps<typeof cta>["variant"];

export type PagePath =
  | "/services"
  | "/technologies"
  | "/guide"
  | "/troubleshooting"
  | "/about"
  | "/contact"
  | "/installation"
  | "/mistakes"
  | "/diagnosis"
  | "/faq"
  | "/glossary"
  | "/turbo-diagnostics-library"
  | "/foton-tunland-diesel-turbo-diagnostics"
  | "/repair-gallery"
  | "/turbo-selector"
  | "/turbocharger";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto w-full max-w-[82rem] px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

/** Small section label: optional mono code tag plus a Persian label. */
export function Eyebrow({ code, children }: { code?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm font-medium text-steel">
      {code ? (
        <span className="tech border border-primary px-2 py-0.5 text-xs leading-5 text-primary">
          {code}
        </span>
      ) : (
        <span aria-hidden="true" className="h-0.5 w-6 bg-primary" />
      )}
      <span>{children}</span>
    </p>
  );
}

export function PageHeader({
  code,
  eyebrow,
  title,
  lead,
  facts,
}: {
  code: string;
  eyebrow: string;
  title: string;
  lead: string;
  facts?: readonly { label: string; value: string }[];
}) {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div aria-hidden="true" className="bg-ember absolute inset-0" />
      <Container className="relative pb-14 pt-10 sm:pb-20 sm:pt-14">
        <nav aria-label="مسیر صفحه" className="text-sm text-muted-foreground">
          <ol className="flex items-center gap-2.5">
            <li>
              <Link to="/" className="transition-colors hover:text-primary">
                خانه
              </Link>
            </li>
            <li aria-hidden="true" className="text-line">
              /
            </li>
            <li aria-current="page" className="text-steel">
              {eyebrow}
            </li>
          </ol>
        </nav>
        <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-end">
          <div className="rise lg:col-span-8">
            <Eyebrow code={code}>{eyebrow}</Eyebrow>
            <h1 className="mt-6 text-[2.35rem] font-black leading-[1.3] sm:text-5xl sm:leading-[1.3] lg:text-[4.25rem] lg:leading-[1.22]">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl sm:leading-[1.9]">
              {lead}
            </p>
          </div>
          {facts ? (
            <dl
              className="rise grid grid-cols-2 gap-px border border-border bg-border lg:col-span-4 lg:grid-cols-1"
              style={{ "--delay": "120ms" } as React.CSSProperties}
            >
              {facts.map((f) => (
                <div key={f.label} className="bg-background px-5 py-4">
                  <dt className="text-xs text-muted-foreground">{f.label}</dt>
                  <dd className="mt-1 font-semibold text-steel">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </Container>
    </header>
  );
}

export function SectionHeading({
  code,
  eyebrow,
  title,
  lead,
  id,
}: {
  code?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
}) {
  return (
    <div className="max-w-3xl">
      {code ? <Eyebrow code={code}>{eyebrow}</Eyebrow> : <Eyebrow>{eyebrow}</Eyebrow>}
      <h2\n        id={id}\n        className="mt-5 text-3xl font-black sm:text-[2.75rem] sm:leading-[1.3] lg:text-5xl lg:leading-[1.3]"\n      >
        {title}
      </h2>
      {lead ? <p className="mt-5 text-muted-foreground sm:text-lg">{lead}</p> : null}
    </div>
  );
}

export function MoreLink({ to, children }: { to: PagePath; children: ReactNode }) {
  return (
    <Link to={to} className={cn(cta({ variant: "quiet" }), "group")}>
      {children}
      <ArrowLeft
        aria-hidden="true"
        className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
      />
    </Link>
  );
}

export function PhoneNumber({ className }: { className?: string }) {
  return (
    <span dir="ltr" className={cn("tech", className)}>
      {CONTACT.phoneDisplay}
    </span>
  );
}

/** Framed photo with a caption line and a mono figure code. */
export function Figure({
  name,
  alt,
  sizes,
  caption,
  code,
  className,
}: {
  name: PhotoName;
  alt: string;
  sizes: string;
  caption: string;
  code: string;
  className?: string;
}) {
  return (
    <figure className={cn("reveal", className)}>
      <div className="overflow-hidden border border-border bg-card shadow-plate">
        <Photo name={name} alt={alt} sizes={sizes} className="block h-auto w-full" />
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs text-muted-foreground">
        <span>{caption}</span>
        <span className="tech shrink-0">{code}</span>
      </figcaption>
    </figure>
  );
}

/** Bullet list with hairline markers, used for inspection points. */
export function PointList({ items, strong }: { items: readonly string[]; strong?: boolean }) {
  return (
    <ul className="space-y-3 text-[15px]">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className={cn("mt-[0.95em] h-px w-3 shrink-0", strong ? "bg-primary" : "bg-line")}
          />
          <span className={strong ? "text-foreground" : "text-muted-foreground"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ContactRow({
  href,
  external,
  icon,
  label,
  children,
}: {
  href: string;
  external?: boolean;
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-5 py-5 transition-colors hover:text-primary"
    >
      <span className="flex size-11 shrink-0 items-center justify-center border border-line text-primary transition-colors group-hover:border-primary">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="mt-0.5 text-lg font-bold">{children}</span>
      </span>
      <ArrowUpLeft
        aria-hidden="true"
        className="size-5 shrink-0 text-line transition-colors group-hover:text-primary"
      />
    </a>
  );
}

/** Closing block with the direct ways to reach the workshop. */
export function ContactBand() {
  return (
    <section aria-labelledby="contact-band" className="relative overflow-hidden bg-surface">
      <div aria-hidden="true" className="bg-ember absolute inset-0" />
      <div aria-hidden="true" className="bg-ticks relative h-2 opacity-60" />
      <Container className="relative grid gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Eyebrow>تماس و مراجعه</Eyebrow>
          <h2\n            id="contact-band"\n            className="mt-5 text-3xl font-extrabold sm:text-[2.6rem] sm:leading-[1.35]"\n          >
            دربارهٔ توربوی خودروی خود سؤال دارید؟
          </h2>
          <p className="mt-5 max-w-xl text-muted-foreground sm:text-lg">
            برای تعمیر، خرید یا عیب‌یابی توربوشارژر، خودرو، نوع موتور و نشانه یا کد خطا را در واتساپ
            بفرستید یا مستقیم تماس بگیرید.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappInquiry()}
              target="_blank"
              rel="noopener noreferrer"
              className={cta()}
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              استعلام در واتساپ
            </a>
            <a href={CONTACT.tel} className={cta({ variant: "outline" })}>
              <Phone aria-hidden="true" className="size-4" />
              تماس تلفنی
            </a>
          </div>
          <p className="mt-6">
            <Link to="/contact" className={cta({ variant: "quiet" })}>
              همهٔ راه‌های تماس
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
          </p>
        </div>
        <ul className="divide-y divide-border border-y border-border lg:col-span-6 lg:self-center">
          <li>
            <ContactRow
              href={CONTACT.tel}
              icon={<Phone aria-hidden="true" className="size-5" />}
              label="تلفن"
            >
              <PhoneNumber />
            </ContactRow>
          </li>
          <li>
            <ContactRow
              href={CONTACT.whatsapp}
              external
              icon={<MessageCircle aria-hidden="true" className="size-5" />}
              label="واتساپ"
            >
              ارسال پیام
            </ContactRow>
          </li>
          <li>
            <ContactRow
              href={CONTACT.map}
              external
              icon={<MapPin aria-hidden="true" className="size-5" />}
              label="نشانی کارگاه · مسیر روی نقشه"
            >
              {CONTACT.address}
            </ContactRow>
          </li>
        </ul>
      </Container>
    </section>
  );
}
