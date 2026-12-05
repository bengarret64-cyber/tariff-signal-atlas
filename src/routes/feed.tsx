import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { AlertCard } from "@/components/AlertCard";
import { FilterBar } from "@/components/FilterBar";
import { alertPreviewsOptions } from "@/lib/alerts.queries";
import {
  DEFAULT_FILTERS,
  filterAndSortAlerts,
  readSavedSort,
  writeSavedSort,
} from "@/lib/alerts";
import type { AlertFilters } from "@/types/tariff";

export const Route = createFileRoute("/feed")({
  loader: ({ context }) => context.queryClient.ensureQueryData(alertPreviewsOptions()),
  component: FeedPage,
  head: () => ({
    meta: [
      { title: "Tariff Alerts Feed — TariffWire" },
      {
        name: "description",
        content:
          "Live feed of EU, US, and UK customs and tariff alerts, sorted Medium to High impact with official source links.",
      },
      { property: "og:title", content: "Tariff Alerts Feed — TariffWire" },
      {
        property: "og:description",
        content:
          "Live feed of EU, US, and UK customs and tariff alerts, sorted Medium to High impact with official source links.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/feed" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/feed" }],
  }),
});

function FeedPage() {
  const { data: alerts } = useSuspenseQuery(alertPreviewsOptions());
  const [filters, setFilters] = useState<AlertFilters>(DEFAULT_FILTERS);

  useEffect(() => {
    const savedSort = readSavedSort();
    if (savedSort !== DEFAULT_FILTERS.sort) {
      setFilters((prev) => ({ ...prev, sort: savedSort }));
    }
  }, []);

  function handleFiltersChange(next: AlertFilters) {
    if (next.sort !== filters.sort) {
      writeSavedSort(next.sort);
    }
    setFilters(next);
  }

  function handleReset() {
    setFilters({ ...DEFAULT_FILTERS, sort: filters.sort });
  }

  const visibleAlerts = useMemo(
    () => filterAndSortAlerts(alerts, filters),
    [alerts, filters],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Live intelligence feed
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal text-foreground sm:text-4xl">
            Tariff &amp; Customs Alerts
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Sorted Medium to High impact by default, soonest effective date first. Toggle low-impact
            notices in the filter panel anytime.
          </p>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[270px_1fr]">
        <FilterBar
          filters={filters}
          onChange={handleFiltersChange}
          onReset={handleReset}
          totalCount={visibleAlerts.length}
        />

        <section aria-label="Alert results">
          {visibleAlerts.length === 0 ? (
            <div className="editorial-card px-6 py-16 text-center">
              <h2 className="font-serif text-xl font-semibold text-foreground">
                No alerts match your filters
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Try clearing your search, switching region, or enabling low-impact alerts.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {visibleAlerts.map((alert) => (
                <AlertCard key={alert.id} alert={alert} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}