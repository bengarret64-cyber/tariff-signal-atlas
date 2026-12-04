import { describe, expect, it } from "vitest";
import {
  getAnnualMonthlyPrice,
  PRICING_PLANS,
  YEARLY_DISCOUNT_PERCENT,
} from "@/data/plans";

describe("TariffWire screenshot pricing plans", () => {
  it("matches the reference screenshot monthly prices and seat limits", () => {
    expect(PRICING_PLANS.map((p) => [p.id, p.monthlyPrice, p.seats])).toEqual([
      ["solo", 19.99, 1],
      ["team", 49.99, 25],
      ["business", 89.99, 100],
    ]);
    expect(YEARLY_DISCOUNT_PERCENT).toBe(17);
  });

  it("applies the 17% yearly discount accurately", () => {
    expect(getAnnualMonthlyPrice(19.99)).toBe("16.59");
    expect(getAnnualMonthlyPrice(49.99)).toBe("41.49");
    expect(getAnnualMonthlyPrice(89.99)).toBe("74.69");
  });
});