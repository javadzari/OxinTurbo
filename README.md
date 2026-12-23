# اکسین‌توربو

وب‌سایت فنی و خدماتی اکسین‌توربو؛ ساخته‌شده با TanStack Start، React و TypeScript و مستقر روی Node.js در SakooCloud.

## زیرساخت و مسئولیت سرویس‌ها

- **IRNIC:** ثبت و مالکیت دامنهٔ `oxinturbo.ir`.
- **ابرآروان:** سرویس‌های DNS و زیرساخت لبه، فقط مطابق تنظیمات فعال حساب و بدون وابستگی در کد برنامه.
- **SakooCloud:** میزبانی برنامهٔ Node.js، Build، اجرای سرور، دامنهٔ سفارشی و SSL.
- **GitHub:** نگهداری کد و اجرای کنترل کیفیت؛ GitHub Actions فقط Build و تست را بررسی می‌کند و مستقیماً روی سرویس میزبانی دیگری Deploy نمی‌کند.

## توسعه و ساخت

- Node.js نسخهٔ 22 یا بالاتر
- نصب وابستگی‌ها: `npm ci`
- اجرای توسعه: `npm run dev`
- ساخت Production: `npm run build`
- بررسی TypeScript: `npm run typecheck`
- اجرای تست‌ها: `npm test`
- اجرای سرور Production: `npm run start`

## استقرار در SakooCloud

تنظیمات برنامه در SakooCloud باید از نوع Node.js باشد:

- Build command: `npm ci --no-audit --no-fund && npm run build`
- Start command: `npm run start`
- Node.js: نسخهٔ 22
- خروجی سرور: `.output/server/index.mjs`

پس از Build موفق، انتشار نسخه از پنل SakooCloud انجام می‌شود. اتصال دامنه، DNS و SSL باید در پنل سرویس‌های مربوطه مدیریت شود و داخل کد برنامه قرار نمی‌گیرد.

## دارایی‌های تصویری

فایل‌های تصویری اصلی پروژه باید در `src/assets/photos/` قرار بگیرند. نام‌ها و اندازه‌های مورد انتظار در `src/components/site/Photo.tsx` تعریف شده‌اند. بدون این فایل‌ها کد صفحات منتقل شده، اما تصاویر سایت کامل نخواهند بود.

## ساختار

- `src/routes/`: صفحات سایت
- `src/components/site/`: اجزای رابط و نمایش تصاویر
- `src/lib/content.ts`: محتوای آموزشی و فنی
- `src/styles.css`: استایل‌ها
