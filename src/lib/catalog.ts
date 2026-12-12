// Product data is intentionally inquiry-only; exact fitment is confirmed before supply.
export type CatalogCategory = "complete" | "cartridge" | "parts" | "heavy-duty";

export type CatalogProduct = {
  slug: string;
  name: string;
  category: CatalogCategory;
  categoryLabel: string;
  description: string;
  vehicles: readonly string[];
  tags: readonly string[];
  note: string;
  priceToman?: number;
  images?: readonly string[];
};

export const CATALOG_CATEGORIES: readonly { id: "all" | CatalogCategory; label: string }[] = [
  { id: "all", label: "همه محصولات" },
  { id: "complete", label: "توربو شارژ کامل" },
  { id: "cartridge", label: "کارتریج و مغزی" },
  { id: "parts", label: "قطعات و متعلقات" },
  { id: "heavy-duty", label: "سنگین و دیزل" },
];

export const CATALOG_PRODUCTS: readonly CatalogProduct[] = [
  {
    slug: "cartridge-dena-plus",
    name: "کارتریج توربو دنا پلاس",
    category: "cartridge",
    categoryLabel: "کارتریج و مغزی",
    description:
      "کارتریج توربو دنا پلاس با پره کمپرسور دایکاست؛ تطابق قطعه باید با کد فنی و مشخصات نمونه فعلی کنترل شود.",
    vehicles: ["دنا پلاس", "EF7 توربو"],
    tags: ["دنا", "دنا پلاس", "EF7", "کارتریج"],
    note: "نوع موتور، کد توربو و وضعیت قطعه فعلی هنگام استعلام بررسی می‌شود.",
    priceToman: 34000000,
    images: [
      "https://s3.sakoostorage.ir/oxinturbo-images/Cartridge-dena-turbo3.webp",
      "https://s3.sakoostorage.ir/oxinturbo-images/Cartridge-dena-turbo2.webp",
      "https://s3.sakoostorage.ir/oxinturbo-images/Cartridge-dena-turbo1.webp",
    ],
  },
  {
    slug: "cartridge-shahin",
    name: "کارتریج توربو شاهین",
    category: "cartridge",
    categoryLabel: "کارتریج و مغزی",
    description:
      "صفحه استعلام کارتریج توربوشارژ شاهین؛ پیش از پیشنهاد قطعه، کد و نسخه دقیق توربو باید تطبیق داده شود.",
    vehicles: ["شاهین", "شاهین G"],
    tags: ["شاهین", "کارتریج", "مغزی توربو"],
    note: "سازگاری نهایی بر اساس شماره فنی و مشخصات قطعه تأیید می‌شود.",
  },
  {
    slug: "cartridge-jac-s5",
    name: "کارتریج توربو جک S5",
    category: "cartridge",
    categoryLabel: "کارتریج و مغزی",
    description:
      "برای استعلام مغزی و کارتریج توربو جک S5؛ تفاوت نسخه‌ها و کدهای فنی پیش از سفارش بررسی می‌شود.",
    vehicles: ["جک S5"],
    tags: ["جک", "JAC", "S5", "کارتریج"],
    note: "مدل خودرو و کد درج‌شده روی توربو را برای تطبیق ارسال کنید.",
  },
  {
    slug: "complete-turbo-passenger",
    name: "توربو شارژ کامل خودروهای سواری",
    category: "complete",
    categoryLabel: "توربو شارژ کامل",
    description:
      "مسیر استعلام توربوشارژر کامل برای خودروهای سواری؛ انتخاب قطعه به مدل موتور، شماره فنی و آرایش اتصالات وابسته است.",
    vehicles: ["دنا و سورن", "شاهین", "جک S5", "هایما", "KMC"],
    tags: ["توربو کامل", "سواری", "توربوشارژر"],
    note: "برای جلوگیری از انتخاب اشتباه، خرید فقط پس از تطبیق فنی انجام می‌شود.",
  },
  {
    slug: "heavy-duty-turbo",
    name: "توربو شارژ ماشین سنگین و دیزل",
    category: "heavy-duty",
    categoryLabel: "سنگین و دیزل",
    description:
      "استعلام توربوشارژر خودروهای دیزلی و ماشین‌آلات؛ مدل موتور، سازنده و شماره فنی قطعه مبنای بررسی است.",
    vehicles: ["فوتون", "کامیون و کامیونت", "ماشین‌آلات دیزلی"],
    tags: ["دیزل", "سنگین", "VGT", "توربو"],
    note: "مدل موتور و پلاک مشخصات توربو را هنگام تماس آماده داشته باشید.",
  },
  {
    slug: "turbo-parts-accessories",
    name: "قطعات و متعلقات توربو شارژ",
    category: "parts",
    categoryLabel: "قطعات و متعلقات",
    description:
      "مسیر استعلام قطعات جانبی و اجزای مرتبط با توربوشارژر؛ نوع قطعه و کاربرد آن باید با نمونه موردنیاز تطبیق داده شود.",
    vehicles: ["خودروهای سواری", "خودروهای دیزلی"],
    tags: ["اکچویتور", "واشر", "لوله روغن", "متعلقات"],
    note: "تصویر قطعه و مشخصات خودرو به شناسایی دقیق‌تر کمک می‌کند.",
  },
];

export function getCatalogProduct(slug: string) {
  return CATALOG_PRODUCTS.find((product) => product.slug === slug);
}
