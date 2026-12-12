// Contact data supplied by the business. Do not alter without the owner's confirmation.
export const CONTACT = {
  phoneDisplay: "0912 894 3068",
  tel: "tel:+989128943068",
  whatsapp: "https://wa.me/989128943068",
  instagram: "https://instagram.com/iranturbo",
  instagramHandle: "iranturbo",
  address: "اهواز، میدان انقلاب، سه‌راه خرمشهر",
  map: "https://www.google.com/maps/search/?api=1&query=31.3337691%2C48.6301097",
  coordinates: "31.3337691, 48.6301097",
} as const;

/** WhatsApp link with a prefilled inquiry, built on the supplied WhatsApp link. */
export function whatsappInquiry(topic = "توربوی خودرو") {
  const text = `سلام، دربارهٔ ${topic} راهنمایی می‌خواهم.\\nخودرو و مدل موتور:\\nنشانه یا کد خطا:`;
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Three primary destinations shown in the desktop and mobile main navigation. */
export const MAIN_NAV = [
  { to: "/turbo-diagnostics-library", label: "اطلس خرابی‌ها" },
  { to: "/repair-gallery", label: "نمونه تعمیرات" },
  { to: "/turbo-selector", label: "انتخاب توربو" },
] as const;

/** All site sections remain discoverable in the footer. */
export const NAV = [
  { to: "/turbocharger", label: "توربو شارژ چیست" },
  { to: "/services", label: "توانمندی‌ها" },
  { to: "/technologies", label: "انواع توربو" },
  { to: "/guide", label: "راهنمای فنی" },
  { to: "/troubleshooting", label: "عیب‌یابی" },
  ...MAIN_NAV,
  { to: "/about", label: "درباره ما" },
  { to: "/contact", label: "تماس" },
] as const;

/** Deeper reference pages, listed in the footer and the guide hub. */
export const GUIDE_NAV = [
  { to: "/installation", label: "راهنمای نصب توربو" },
  { to: "/mistakes", label: "خطاهای رایج نصب" },
  { to: "/diagnosis", label: "تشخیص چشمی خرابی" },
  { to: "/faq", label: "پرسش‌های متداول" },
  { to: "/glossary", label: "واژه‌نامه" },
] as const;

export const BRAND = "OxinTurbo";
export const SITE_NAME = "اکسین توربو";
