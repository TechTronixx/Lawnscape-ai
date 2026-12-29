import { describe, expect, it } from "vitest";
import { costsFor, type Purchase } from "./costs";

const base: Purchase = { price: 2_000_000, stage: "ready", loan: "none", payAllRegistration: true };

describe("costsFor", () => {
  it("adds up a ready home bought with cash", () => {
    // 80,000 + 20 + 250 + 250 + 4,200
    expect(costsFor(base).fees).toBe(84_720);
    expect(costsFor(base).cashNeeded).toBe(2_084_720);
  });

  it("uses the smaller partner fee under AED 500,000", () => {
    // 9,800 + 20 + 500 + 2,100
    expect(costsFor({ ...base, price: 490_000, payAllRegistration: false }).fees).toBeCloseTo(12_420);
  });

  it("leaves out ready-home fees for off-plan", () => {
    expect(costsFor({ ...base, stage: "off-plan" }).fees).toBe(80_020);
  });

  it.each([
    [5_000_000, "ready", "first-home", 4_000_000],
    [5_000_001, "ready", "first-home", 3_500_001],
    [2_000_000, "ready", "investment", 1_200_000],
    [2_000_000, "off-plan", "first-home", 1_000_000],
  ] as const)("caps the loan for AED %i, %s, %s", (price, stage, loan, maxLoan) => {
    const result = costsFor({ ...base, price, stage, loan });
    expect(result.maxLoan).toBe(maxLoan);
    expect(result.deposit).toBe(price - maxLoan);
    expect(result.lines.at(-1)!.amount).toBe(maxLoan * 0.0025);
  });
});
