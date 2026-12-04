import type {
  AlertCategory,
  AlertFilters,
  AlertPost,
  AlertSortOption,
  ImpactLevel,
  RegionCode,
} from "@/types/tariff";

export const REGIONS: { code: RegionCode; label: string; authorityNote: string }[] = [
  { code: "EU", label: "European Union", authorityNote: "EUR-Lex, Official Journal & TARIC" },
  { code: "US", label: "United States", authorityNote: "Federal Register, CBP & USITC" },
  { code: "UK", label: "United Kingdom", authorityNote: "GOV.UK, HMRC & UK Global Tariff" },
];

export const CATEGORIES: AlertCategory[] = [
  "Duties",
  "Quotas",
  "Sanctions",
  "Trade remedies",
  "Classification",
  "Customs procedures",
  "Rules of origin",
];

export const SORT_OPTIONS: { value: AlertSortOption; label: string }[] = [
  { value: "impact-medium-high", label: "Impact: Medium to High (default)" },
  { value: "impact-high-medium", label: "Impact: High to Medium" },
  { value: "newest", label: "Newest first" },
  { value: "effective-date", label: "Effective date" },
];

export const DEFAULT_FILTERS: AlertFilters = {
  region: "ALL",
  category: "ALL",
  impact: "ALL",
  showLowImpact: false,
  dateFrom: "",
  dateTo: "",
  query: "",
  sort: "impact-medium-high",
};

const MEDIUM_TO_HIGH_RANK: Record<ImpactLevel, number> = {
  medium: 0,
  high: 1,
  low: 2,
};

const HIGH_TO_MEDIUM_RANK: Record<ImpactLevel, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export function sortAlerts(alerts: readonly AlertPost[], sort: AlertSortOption): AlertPost[] {
  return [...alerts].sort((a, b) => {
    if (sort === "impact-medium-high") {
      const rankDiff = MEDIUM_TO_HIGH_RANK[a.impactLevel] - MEDIUM_TO_HIGH_RANK[b.impactLevel];
      if (rankDiff !== 0) return rankDiff;
      return a.effectiveDate.localeCompare(b.effectiveDate);
    }

    if (sort === "impact-high-medium") {
      const rankDiff = HIGH_TO_MEDIUM_RANK[a.impactLevel] - HIGH_TO_MEDIUM_RANK[b.impactLevel];
      if (rankDiff !== 0) return rankDiff;
      return a.effectiveDate.localeCompare(b.effectiveDate);
    }

    if (sort === "newest") {
      return b.publishedAt.localeCompare(a.publishedAt);
    }

    return a.effectiveDate.localeCompare(b.effectiveDate);
  });
}

export function filterAndSortAlerts(
  alerts: readonly AlertPost[],
  filters: AlertFilters,
): AlertPost[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = alerts.filter((alert) => {
    if (alert.status !== "published") return false;
    if (filters.region !== "ALL" && alert.region !== filters.region) return false;
    if (filters.category !== "ALL" && alert.category !== filters.category) return false;

    if (filters.impact !== "ALL") {
      if (alert.impactLevel !== filters.impact) return false;
    } else if (!filters.showLowImpact && alert.impactLevel === "low") {
      return false;
    }

    if (filters.dateFrom && alert.effectiveDate < filters.dateFrom) return false;
    if (filters.dateTo && alert.effectiveDate > filters.dateTo) return false;

    if (normalizedQuery) {
      const haystack = [
        alert.title,
        alert.summary,
        alert.category,
        alert.region,
        ...(alert.hsCodes ?? []),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });

  return sortAlerts(filtered, filters.sort);
}

export function getRelatedAlerts(
  current: AlertPost,
  allAlerts: readonly AlertPost[],
  count = 3,
): AlertPost[] {
  return allAlerts
    .filter((item) => item.id !== current.id && item.status === "published")
    .sort((a, b) => {
      const scoreA =
        (a.region === current.region ? 2 : 0) + (a.category === current.category ? 1 : 0);
      const scoreB =
        (b.region === current.region ? 2 : 0) + (b.category === current.category ? 1 : 0);
      if (scoreB !== scoreA) return scoreB - scoreA;
      return a.effectiveDate.localeCompare(b.effectiveDate);
    })
    .slice(0, count);
}

export function formatEffectiveDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

const SORT_STORAGE_KEY = "tariffwire:saved-sort";

export function readSavedSort(): AlertSortOption {
  if (typeof window === "undefined") return "impact-medium-high";
  const value = window.localStorage.getItem(SORT_STORAGE_KEY);
  if (
    value === "impact-medium-high" ||
    value === "impact-high-medium" ||
    value === "newest" ||
    value === "effective-date"
  ) {
    return value;
  }
  return "impact-medium-high";
}

export function writeSavedSort(sort: AlertSortOption): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SORT_STORAGE_KEY, sort);
}