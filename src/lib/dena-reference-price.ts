export const DENA_REFERENCE_PRODUCT_URL =
  "https://iranturbo1.com/product/کارتریج-توربو-شارژ-دنا-پلاس/";

export function parseDenaReferencePrice(html: string): number | null {
  const text = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;|&#xA0;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[\u200c\u200f\u202a-\u202e]/g, " ")
    .replace(/\s+/g, " ");

  if (!text.includes("کارتریج توربو شارژ دنا پلاس")) return null;

  const productId = text.match(/شناسه(?: محصول)?\s*4770\b/i);
  if (!productId || productId.index === undefined) return null;

  const afterProductId = text.slice(productId.index + productId[0].length);
  const descriptionIndex = afterProductId.indexOf("توضیحات");
  const productDetails = afterProductId.slice(0, descriptionIndex >= 0 ? descriptionIndex : 500);
  const priceMatch = productDetails.match(/([\d,٬.]+)\s*تومان/i);
  const rawPrice = priceMatch?.[1];
  if (!rawPrice) return null;

  const price = Number(rawPrice.replace(/[^\d]/g, ""));
  return Number.isSafeInteger(price) && price >= 1_000_000 && price <= 500_000_000
    ? price
    : null;
}
