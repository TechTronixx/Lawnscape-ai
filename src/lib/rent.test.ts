import { describe, expect, it } from "vitest";
import { replyFor } from "./reply";
import { averageNeeded, capsFor, checkRent, type RentCase } from "./rent";

const base: RentCase = {
  current: 60_000,
  asked: 72_000,
  contractEnd: "2027-04-30",
  toldOn: "2027-01-20",
  index: { kind: "unknown" },
};
const check = (change: Partial<RentCase>) => checkRent({ ...base, ...change });

it.each([
  [-5, 0, 0], [10, 0, 0], [10.5, 0, 5], [11, 5, 5], [20, 5, 5], [20.5, 5, 10], [21, 10, 10],
  [30, 10, 10], [30.5, 10, 15], [31, 15, 15], [40, 15, 15], [40.1, 20, 20], [70, 20, 20],
])("limits a rent %d%% below the average to %d%% (or %d%%)", (below, low, high) => {
  expect(capsFor(below)).toEqual([low, high]);
});

describe("the amount", () => {
  it("matches the example in the DLD's own tenancy guide", () => {
    // Average 80,000, rent 60,000: 25% below, so up to 10%, which is 66,000
    const index = { kind: "average", value: 80_000 } as const;
    expect(check({ index }).amount).toMatchObject({ verdict: "too-high", below: 25, cap: 10, highestRent: 66_000 });
    expect(check({ index, asked: 66_000 }).amount.verdict).toBe("allowed");
    expect(check({ index, asked: 66_001 }).amount.verdict).toBe("too-high");
  });

  it("uses the percentage from the index", () => {
    expect(check({ index: { kind: "percent", value: 0 }, asked: 60_001 }).amount).toMatchObject({
      verdict: "too-high",
      highestRent: 60_000,
    });
    expect(check({ index: { kind: "percent", value: 20 } }).amount.verdict).toBe("allowed");
  });

  it("only rules out more than 20% when the index isn't known", () => {
    expect(check({ asked: 72_001 }).amount.verdict).toBe("too-high");
    const unknown = check({}).amount;
    expect(unknown.verdict).toBe("unknown");
    expect(unknown.averageNeeded).toBeCloseTo(100_000);
  });

  it("says so when the decree leaves a gap", () => {
    // 10.45% below: the decree covers "up to 10%" and "11% to 20%"
    const index = { kind: "average", value: 67_000 } as const;
    expect(check({ index, asked: 62_000 }).amount.verdict).toBe("borderline");
    expect(check({ index, asked: 64_000 }).amount.verdict).toBe("too-high");
  });

  it("has nothing to check when the rent stays or drops", () => {
    expect(check({ asked: 60_000 }).amount.verdict).toBe("no-increase");
  });

  it.each([3, 8, 12, 18])("finds the average that allows %d%%", (percent) => {
    const value = averageNeeded(100_000, percent) + 1;
    const asked = 100_000 + percent * 1000;
    expect(checkRent({ ...base, current: 100_000, asked, index: { kind: "average", value } }).amount.verdict).toBe("allowed");
    const lower = { kind: "average", value: value * 0.98 } as const;
    expect(checkRent({ ...base, current: 100_000, asked, index: lower }).amount.verdict).not.toBe("allowed");
  });
});

describe("the notice", () => {
  it.each([
    ["2027-01-30", "on-time", 90],
    ["2027-01-31", "late", 89],
    ["2027-05-02", "late", -2],
  ])("told on %s is %s", (toldOn, verdict, days) => {
    expect(check({ toldOn }).notice).toEqual({ verdict, days, lastDay: "2027-01-30" });
  });

  it("gives the last day when the notice date isn't known", () => {
    expect(check({ toldOn: "" }).notice).toEqual({ verdict: "unknown", lastDay: "2027-01-30" });
    expect(check({ toldOn: "", contractEnd: "" }).notice).toEqual({ verdict: "unknown" });
  });
});

describe("the reply", () => {
  const indexes = [{ kind: "unknown" }, { kind: "percent", value: 5 }, { kind: "percent", value: 0 }, { kind: "average", value: 80_000 }] as const;
  const cases = indexes.flatMap((index) =>
    [61_000, 72_000, 80_000].flatMap((asked) =>
      ["", "2027-01-20", "2027-03-01", "2027-05-02"].map((toldOn) => ({ ...base, index, asked, toldOn }))
    )
  );

  it.each(["en", "ar"] as const)("never leaves a hole in the %s text", (language) => {
    for (const rentCase of cases) {
      const text = replyFor(rentCase, checkRent(rentCase), language);
      expect(text).not.toMatch(/undefined|NaN|null|Invalid/);
      expect(text).toContain("60,000");
    }
  });

  it("asks for the same rent when the notice was late", () => {
    const rentCase = { ...base, toldOn: "2027-03-01" };
    expect(replyFor(rentCase, checkRent(rentCase), "en")).toContain("renew on the same terms, at AED 60,000");
  });
});
