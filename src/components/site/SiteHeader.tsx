import { Link, useRouterState } from "@tanstack/react-router";
import { MapPin, Menu, MessageCircle, Phone, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";

import { BRAND, CONTACT, GUIDE_NAV, NAV, whatsappInquiry } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Container, PhoneNumber, cta } from "./parts";

function Wordmark() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="OxinTurbo — صفحهٔ اصلی">
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-9 text-primary" fill="none">
        <rect
          x="0.75"
          y="0.75"
          width="30.5"
          height="30.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="16" cy="16" r="2.6" fill="currentColor" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path
            key={a}
            d="M16 12.6c1.4-2.8 4-4.6 7.2-4.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            transform={`rotate(${a} 16 16)`}
          />
        ))}
      </svg>
      <span dir="ltr" className="text-[1.35rem] font-black leading-none">
        {BRAND.slice(0, 4)}
        <span className="text-primary">{BRAND.slice(4)}</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Wordmark />

        <nav
          aria-label="ناوبری اصلی"
          className="hidden h-full flex-1 items-center justify-center lg:flex"
        >
          <ul className="flex h-full items-stretch justify-center gap-0">
            {NAV.map((item) => (
              <li key={item.to} className="flex">
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  className="relative flex h-full shrink-0 items-center whitespace-nowrap px-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{
                    className:
                      "text-foreground after:absolute after:inset-x-1.5 after:bottom-0 after:h-0.5 after:bg-primary",
                    "aria-current": "page",
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/catalog"
            aria-label="ورود به کاتالوگ قطعات"
            title="کاتالوگ قطعات"
            className="inline-flex size-10 items-center justify-center border border-red-500/50 text-red-500 transition-colors hover:bg-red-500 hover:text-white"
          >
            <ShoppingCart aria-hidden="true" className="size-5" />
          </Link>
          <a
            href={whatsappInquiry()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(cta(), "hidden h-10 whitespace-nowrap px-4 text-sm lg:inline-flex")}
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            استعلام در واتساپ
          </a>
          <button
            type="button"
            className="inline-flex h-10 items-center gap-2 border border-line px-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
            {open ? "بستن" : "منو"}
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fade absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
      >
        <Container className="flex min-h-full flex-col pb-24 pt-2">
          <nav aria-label="ناوبری موبایل">
            <ul className="divide-y divide-border">
              {NAV.map((item, i) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    activeOptions={{ exact: true }}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-5 py-3.5 text-xl font-bold text-foreground"
                    activeProps={{ className: "text-primary", "aria-current": "page" }}
                  >
                    <span className="tech text-xs font-normal text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 border-t border-border pt-6">
              {GUIDE_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="block py-1.5 text-sm text-muted-foreground hover:text-primary"
                    activeProps={{ className: "text-primary", "aria-current": "page" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
            <a href={CONTACT.tel} className="flex items-center gap-3 hover:text-primary">
              <Phone aria-hidden="true" className="size-4 text-primary" />
              <PhoneNumber />
            </a>
            <a
              href={CONTACT.map}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-primary"
            >
              <MapPin aria-hidden="true" className="size-4 text-primary" />
              {CONTACT.address}
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}
