import { Link } from "@tanstack/react-router";
import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

import { BRAND, CONTACT, GUIDE_NAV, NAV } from "@/lib/site";
import { Container, PhoneNumber } from "./parts";

const linkClass =
  "inline-flex items-start gap-3 text-muted-foreground transition-colors hover:text-primary";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background pb-14 lg:pb-0">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p dir="ltr" className="text-right text-3xl font-black leading-none">
            {BRAND.slice(0, 4)}
            <span className="text-primary">{BRAND.slice(4)}</span>
          </p>
          <p className="mt-3 text-sm text-steel">اکسین توربو</p>
          <p className="mt-5 max-w-sm text-sm text-muted-foreground">
            فروش، تعمیر و عیب‌یابی توربوشارژر در اهواز. مطالب این وب‌سایت راهنمای عمومی است و جایگزین
            دستورالعمل سازندهٔ خودرو یا بازرسی حضوری قطعه نیست.
          </p>
        </div>

        <nav aria-label="ناوبری پایین صفحه" className="md:col-span-2">
          <h2 className="tech text-right text-xs text-primary">INDEX</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="راهنماها" className="md:col-span-2">
          <h2 className="tech text-right text-xs text-primary">GUIDES</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {GUIDE_NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="tech text-right text-xs text-primary">CONTACT</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={CONTACT.tel} className={linkClass}>
                <Phone aria-hidden="true" className="mt-1.5 size-4 shrink-0" />
                <PhoneNumber />
              </a>
            </li>
            <li>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <MessageCircle aria-hidden="true" className="mt-1.5 size-4 shrink-0" />
                واتساپ
              </a>
            </li>
            <li>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <Instagram aria-hidden="true" className="mt-1.5 size-4 shrink-0" />
                <span className="tech">@{CONTACT.instagramHandle}</span>
              </a>
            </li>
            <li>
              <a href={CONTACT.map} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <MapPin aria-hidden="true" className="mt-1.5 size-4 shrink-0" />
                {CONTACT.address}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-border">
        <Container className="flex flex-col items-stretch gap-3 py-5 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p>اکسین توربو — فروش، تعمیر و عیب‌یابی توربوشارژر</p>
            <p className="tech">{CONTACT.coordinates}</p>
          </div>
          <div className="space-y-2 border-t border-border/60 pt-3 leading-6">
            <p dir="ltr" className="tech text-left">
              © 2026 OxinTurbo. All Rights Reserved.
            </p>
            <p>
              کلیه حقوق مادی و معنوی محتوای اختصاصی این وب‌سایت، شامل متون تخصصی، مقالات آموزشی،
              تصاویر اختصاصی، ویدئوها، طراحی‌های گرافیکی، هویت بصری و کدهای اختصاصی متعلق به
              اکسین‌توربو است یا بر اساس مجوزهای معتبر مورد استفاده قرار می‌گیرد.
            </p>
            <p>
              هرگونه کپی‌برداری، بازنشر، تکثیر، انتشار، اقتباس یا بهره‌برداری تجاری از تمام یا بخشی
              از محتوای اختصاصی سایت، بدون کسب اجازه کتبی از مالک حقوق، ممنوع بوده و حق پیگیری
              قانونی و مطالبه خسارات ناشی از نقض حقوق محفوظ است.
            </p>
            <p>
              استفاده از اطلاعات عمومی و محتوای دارای مجوز، تابع قوانین و شرایط مربوط به آن خواهد
              بود.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
