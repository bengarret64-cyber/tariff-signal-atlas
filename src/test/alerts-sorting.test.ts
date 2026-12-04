import { describe, expect, it } from "vitest";
import { SAMPLE_ALERTS } from "@/data/sample-alerts";
import { DEFAULT_FILTERS, filterAndSortAlerts } from "@/lib/alerts";

describe("TariffWire alert sorting and filtering", () => {
  it("sorts Medium impact before High impact by default, soonest effective date first, and hides Low impact", () => {
    const results = filterAndSortAlerts(SAMPLE_ALERTS, DEFAULT_FILTERS);

    expect(results.length).toBe(7);
    expect(results.some((a) => a.impactLevel === "low")).toBe(false);

    const impacts = results.map((a) => a.impactLevel);
    const firstHighIndex = impacts.indexOf("high");
    const lastMediumIndex = impacts.lastIndexOf("medium");
    expect(lastMediumIndex).toBeLessThan(firstHighIndex);

    const mediumDates = results
      .filter((a) => a.impactLevel === "medium")
      .map((a) => a.effectiveDate);
    expect(mediumDates).toEqual([...mediumDates].sort());

    const highDates = results.filter((a) => a.impactLevel === "high").map((a) => a.effectiveDate);
    expect(highDates).toEqual([...highDates].sort());
  });

  it("includes Low impact alerts after High when showLowImpact is toggled on", () => {
    const results = filterAndSortAlerts(SAMPLE_ALERTS, {
      ...DEFAULT_FILTERS,
      showLowImpact: true,
    });

    expect(results.length).toBe(9);
    expect(results.slice(-2).every((a) => a.impactLevel === "low")).toBe(true);
  });

  it("sorts High before Medium when impact-high-medium is selected", () => {
    const results = filterAndSortAlerts(SAMPLE_ALERTS, {
      ...DEFAULT_FILTERS,
      sort: "impact-high-medium",
    });

    expect(results[0]?.impactLevel).toBe("high");
    expect(results.at(-1)?.impactLevel).toBe("medium");
  });

  it("filters by region and HS code search query", () => {
    const euOnly = filterAndSortAlerts(SAMPLE_ALERTS, {
      ...DEFAULT_FILTERS,
      region: "EU",
      showLowImpact: true,
    });
    expect(euOnly.length).toBe(3);
    expect(euOnly.every((a) => a.region === "EU")).toBe(true);

    const hsMatch = filterAndSortAlerts(SAMPLE_ALERTS, {
      ...DEFAULT_FILTERS,
      query: "7318.15",
    });
    expect(hsMatch.length).toBe(1);
    expect(hsMatch[0]?.id).toBe("sample-eu-2");
  });
});