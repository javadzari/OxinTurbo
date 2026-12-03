import { describe, expect, it } from "vitest";
import {
  CASES,
  FAQ,
  FIELD_CASES,
  GLOSSARY,
  MISTAKES,
  SERVICES,
  STEPS,
  SYMPTOMS,
  TECHNOLOGIES,
} from "./content";

describe("educational content", () => {
  it("covers the six turbo technologies", () => {
    expect(TECHNOLOGIES.map((t) => t.id)).toEqual([
      "wastegate",
      "vgt",
      "twin-scroll",
      "twin-turbo",
      "e-turbo",
      "ball-bearing",
    ]);
  });
  it("keeps the two diagnostic cases", () => {
    expect(CASES.map((c) => c.photo)).toEqual(["damage-compressor", "damage-shaft"]);
  });
  it("runs the installation guide as seven steps, starting with root-cause diagnosis", () => {
    expect(STEPS).toHaveLength(7);
    expect(STEPS[0].short).toBe("ریشه‌یابی خرابی قبلی");
  });
  it("gives no universal torque or pressure values in the installation steps", () => {
    expect(JSON.stringify(STEPS)).not.toMatch(/نیوتن|N·?m|bar|psi|\d+\s*(دقیقه|ثانیه|کیلومتر)/i);
  });
  it("covers every symptom in the troubleshooting hub", () => {
    expect(SYMPTOMS.map((s) => s.id)).toEqual([
      "blue-smoke",
      "black-smoke",
      "white-smoke",
      "oil-compressor",
      "oil-turbine",
      "underboost",
      "overboost",
      "noise",
      "oil-leak",
      "actuator",
      "codes",
    ]);
    for (const s of SYMPTOMS) {
      expect(s.causes.length).toBeGreaterThan(2);
      expect(s.checks.length).toBeGreaterThan(2);
      expect(s.next.length).toBeGreaterThan(10);
    }
  });
  it("keeps the six supplied case studies and links each to a real symptom", () => {
    expect(FIELD_CASES.map((c) => c.vehicle)).toEqual([
      "سورن با موتور EF7",
      "آریزو ۵",
      "شاهین",
      "سورن",
      "جک S5",
      "فوتون تونلند دیزل",
    ]);
    const ids: string[] = SYMPTOMS.map((s) => s.id);
    for (const c of FIELD_CASES) if (c.symptom) expect(ids).toContain(c.symptom);
  });
  it("offers the three capabilities", () => {
    expect(SERVICES.map((s) => s.id)).toEqual(["repair", "sales", "diagnosis"]);
  });
  it("does not bring back the unsupported 80% statistic", () => {
    const all = JSON.stringify([TECHNOLOGIES, CASES, STEPS, MISTAKES, SYMPTOMS, FIELD_CASES, FAQ, GLOSSARY]);
    expect(all).not.toMatch(/80\s*[%٪]|۸۰\s*[%٪]|هشتاد درصد/);
  });
});