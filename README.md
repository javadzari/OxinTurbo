# OxinTurbo

وب‌سایت فنی و خدماتی اکسین توربو؛ ساخته‌شده با TanStack Start، React و TypeScript و آمادهٔ میزبانی روی Cloudflare Workers.

## توسعه محلی

- Node.js نسخهٔ 22 یا بالاتر
- نصب وابستگی‌ها: `npm install`
- اجرای توسعه: `npm run dev`
- ساخت و بررسی TypeScript: `npm run build`

## انتشار روی Cloudflare Workers

1. مخزن را در GitHub به Cloudflare Workers متصل کنید یا از Wrangler استفاده کنید.
2. وارد حساب Cloudflare شوید: `npx wrangler login`
3. اجرا: `npm run deploy`

پیکربندی Worker در `wrangler.jsonc` قرار دارد.

## دارایی‌های تصویری

فایل‌های تصویری اصلی پروژه باید در `src/assets/photos/` قرار بگیرند. نام‌ها و اندازه‌های مورد انتظار در `src/components/site/Photo.tsx` تعریف شده‌اند. بدون این فایل‌ها کد صفحات منتقل شده، اما تصاویر سایت کامل نخواهند بود.

## ساختار

- `src/routes/`: صفحات سایت
- `src/components/site/`: اجزای رابط و نمایش تصاویر
- `src/lib/content.ts`: محتوای آموزشی و فنی
- `src/styles.css`: استایل‌ها
