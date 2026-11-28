import { MapPin, MessageCircle, Phone } from "lucide-react";

import { CONTACT } from "@/lib/site";

const item =
  "flex h-14 flex-1 items-center justify-center gap-2 text-sm font-semibold transition-colors";

/** Thumb-reach contact shortcuts on small screens. */
export function MobileActionBar() {
  return (
    <nav
      aria-label="تماس سریع"
      className="fixed inset-x-0 bottom-0 z-40 flex divide-x divide-x-reverse divide-border border-t border-border bg-background pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <a href={CONTACT.tel} className={`${item} bg-primary text-primary-foreground`}>
        <Phone aria-hidden="true" className="size-4" />
        تماس
      </a>
      <a
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} text-foreground hover:text-primary`}
      >
        <MessageCircle aria-hidden="true" className="size-4" />
        واتساپ
      </a>
      <a
        href={CONTACT.map}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} text-foreground hover:text-primary`}
      >
        <MapPin aria-hidden="true" className="size-4" />
        نقشه
      </a>
    </nav>
  );
}