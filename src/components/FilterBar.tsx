import { Search, RotateCcw } from "lucide-react";
import { CATEGORIES, REGIONS, SORT_OPTIONS } from "@/lib/alerts";
import type { AlertCategory, AlertFilters, AlertSortOption, ImpactLevel, RegionCode } from "@/types/tariff";

interface FilterBarProps {
  filters: AlertFilters;
  onChange: (next: AlertFilters) => void;
  onReset: () => void;
  showDateRange?: boolean;
  totalCount: number;
}

const IMPACT_OPTIONS: { value: ImpactLevel | "ALL"; label: string }[] = [
  { value: "ALL", label: "All impacts" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "low", label: "Low" },
];

export function FilterBar({
  filters,
  onChange,
  onReset,
  showDateRange = true,
  totalCount,
}: FilterBarProps) {
  const hasActiveFilters =
    filters.region !== "ALL" ||
    filters.category !== "ALL" ||
    filters.impact !== "ALL" ||
    filters.showLowImpact ||
    Boolean(filters.dateFrom) ||
    Boolean(filters.dateTo) ||
    Boolean(filters.query.trim());

  return (
    <aside aria-label="Alert filters" className="editorial-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-widest text-muted-foreground uppercase">
          Filter
        </span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-amber hover:opacity-80"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <div className="relative mt-4">
        <Search
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          type="search"
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
          placeholder="Search alerts or HS codes"
          aria-label="Search alerts"
          className="w-full rounded-lg border border-input bg-background py-2 pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
        />
      </div>

      <div className="mt-5">
        <label htmlFor="sort-select" className="block text-xs font-medium text-foreground">
          Sort order
        </label>
        <select
          id="sort-select"
          value={filters.sort}
          onChange={(e) => onChange({ ...filters, sort: e.target.value as AlertSortOption })}
          className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-ring focus:outline-none"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <p className="text-xs font-medium text-foreground">Region</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onChange({ ...filters, region: "ALL" })}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              filters.region === "ALL"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-secondary"
            }`}
          >
            All
          </button>
          {REGIONS.map((region) => {
            const active = filters.region === region.code;
            return (
              <button
                key={region.code}
                type="button"
                onClick={() => onChange({ ...filters, region: region.code as RegionCode })}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                {region.code}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <p className="text-xs font-medium text-foreground">Impact level</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {IMPACT_OPTIONS.map((opt) => {
            const active = filters.impact === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...filters, impact: opt.value })}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {filters.impact === "ALL" && (
          <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
            <input
              type="checkbox"
              checked={filters.showLowImpact}
              onChange={(e) => onChange({ ...filters, showLowImpact: e.target.checked })}
              className="h-4 w-4 rounded border-input accent-primary"
            />
            Show low impact alerts
          </label>
        )}
      </div>

      <div className="mt-5">
        <p className="text-xs font-medium text-foreground">Category</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onChange({ ...filters, category: "ALL" })}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              filters.category === "ALL"
                ? "border-primary bg-primary font-medium text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-secondary"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((category) => {
            const active = filters.category === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onChange({ ...filters, category: category as AlertCategory })}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  active
                    ? "border-primary bg-primary font-medium text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {showDateRange && (
        <div className="mt-5 space-y-2.5 border-t border-border pt-4">
          <p className="text-xs font-medium text-foreground">Effective date range</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <label htmlFor="date-from" className="block text-[11px] text-muted-foreground">
                From
              </label>
              <input
                id="date-from"
                type="date"
                value={filters.dateFrom}
                onChange={(e) => onChange({ ...filters, dateFrom: e.target.value })}
                className="mt-1 w-full rounded-lg border border-input bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-ring focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="date-to" className="block text-[11px] text-muted-foreground">
                To
              </label>
              <input
                id="date-to"
                type="date"
                value={filters.dateTo}
                onChange={(e) => onChange({ ...filters, dateTo: e.target.value })}
                className="mt-1 w-full rounded-lg border border-input bg-background px-2.5 py-1.5 text-xs text-foreground focus:border-ring focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      <p className="mt-5 border-t border-border pt-3 text-xs text-muted-foreground">
        Showing {totalCount} {totalCount === 1 ? "alert" : "alerts"}
      </p>
    </aside>
  );
}