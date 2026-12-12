import { describe, expect, it } from "vitest";
import { CONTACT } from "./site";

describe("supplied contact data", () => {
  it("keeps the phone number and its call link", () => {
    expect(CONTACT.phoneDisplay).toBe("0912 894 3068");
    expect(CONTACT.tel).toBe("tel:+989128943068");
  });
  it("keeps the WhatsApp link", () => {
    expect(CONTACT.whatsapp).toBe("https://wa.me/989128943068");
  });
  it("keeps the Instagram link", () => {
    expect(CONTACT.instagram).toBe("https://instagram.com/iranturbo");
  });
  it("keeps the map link", () => {
    expect(CONTACT.map).toBe(
      "https://www.google.com/maps/search/?api=1&query=31.3337691%2C48.6301097",
    );
  });
});

describe("WhatsApp inquiry link", () => {
  it("is built on the supplied WhatsApp link", async () => {
    const { whatsappInquiry } = await import("./site");
    expect(whatsappInquiry().startsWith("https://wa.me/989128943068?text=")).toBe(true);
  });
});