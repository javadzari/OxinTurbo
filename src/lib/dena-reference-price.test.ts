import { describe, expect, it } from "vitest";

import { parseDenaReferencePrice } from "./dena-reference-price";

describe("parseDenaReferencePrice", () => {
  it("reads the price only from the matching Dena Plus product", () => {
    const html =
      "<h1>کارتریج توربو شارژ دنا پلاس</h1><p>شناسه <br/> 4770</p><p>34,000,000&nbsp;تومان</p><p>توضیحات کامل</p>";

    expect(parseDenaReferencePrice(html)).toBe(34_000_000);
  });

  it("supports Persian digits", () => {
    const html =
      "<h1>کارتریج توربو شارژ دنا پلاس</h1><p>شناسه 4770</p><p>۳۴,۰۰۰,۰۰۰ تومان</p><p>توضیحات</p>";

    expect(parseDenaReferencePrice(html)).toBe(34_000_000);
  });

  it("rejects a different product identifier", () => {
    const html =
      "<h1>کارتریج توربو شارژ دنا پلاس</h1><p>شناسه 4771</p><p>34,000,000 تومان</p>";

    expect(parseDenaReferencePrice(html)).toBeNull();
  });

  it("rejects pages without a valid price", () => {
    const html =
      "<h1>کارتریج توربو شارژ دنا پلاس</h1><p>شناسه 4770</p><p>تماس بگیرید</p>";

    expect(parseDenaReferencePrice(html)).toBeNull();
  });
});
