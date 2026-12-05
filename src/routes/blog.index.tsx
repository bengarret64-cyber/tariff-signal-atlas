import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AlertCard } from "@/components/AlertCard";
import { FilterBar } from "@/components/FilterBar";
import { ImpactBadge } from "@/components/ImpactBadge";
import { alertPreviewsOptions } from "@/lib/alerts.queries";
import {
  DEFAULT_FILTERS,
  filterAndSortAlerts,
  formatEffectiveDate,
  readSavedSort,
  writeSavedSort,
} from "@/lib/alerts";
import type { AlertFilters } from "@/types/tariff";

export const Route = createFileRoute("/blog/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(alertPreviewsOptions()),
  component: BlogIndexPage,
  head: () => ({
    meta: [
      { title: "In-Depth Tariff Reports — TariffWire Blog" },
      {
        name: "description",
        content:
          "Editorial, plain-language customs and tariff reports explaining what changed, who is affected, HS codes, and official sources.",
      },
      { property: "og:title", content: "In-Depth Tariff Reports — TariffWire Blog" },
      {
        property: "og:description",
        content:
          "Editorial, plain-language customs and tariff reports explaining what changed, who is affected, HS codes, and official sources.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/blog" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
});

function BlogIndexPage() {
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

  const visiblePosts = useMemo(
    () => filterAndSortAlerts(alerts, filters),
    [alerts, filters],
  );

  const [featuredPost, ...remainingPosts] = visiblePosts;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 border-b border-border pb-6">
        <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Editorial analysis
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal text-foreground sm:text-4xl">
          In-Depth Tariff Reports
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Every alert in the Feed pairs with a full briefing covering affected HS codes, practical
          cost impact, action steps, and official government links.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[270px_1fr]">
        <FilterBar
          filters={filters}
          onChange={handleFiltersChange}
          onReset={handleReset}
          showDateRange={false}
          totalCount={visiblePosts.length}
        />

        <section aria-label="Blog reports">
          {!featuredPost ? (
            <div className="editorial-card px-6 py-16 text-center">
              <h2 className="font-serif text-xl font-semibold text-foreground">
                No alerts match your filters
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Try widening your filters or toggling low-impact alerts.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Featured magazine-style lead report */}
              <article className="editorial-card border-l-4 border-l-amber-bright p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold tracking-widest text-amber uppercase">
                    Featured report
                  </span>
                  <span className="text-border">·</span>
                  <ImpactBadge level={featuredPost.impactLevel} />
                  <span className="inline-flex items-center rounded-full bg-region-bg px-2.5 py-0.5 text-xs font-medium text-region-fg">
                    {featuredPost.region}
                  </span>
                  <span className="text-xs text-muted-foreground">{featuredPost.category}</span>
                </div>

                <h2 className="mt-4 font-serif text-2xl leading-snug font-semibold text-foreground sm:text-3xl">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: featuredPost.slug }}
                    className="transition-colors hover:text-amber"
                  >
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {featuredPost.summary || featuredPost.sections.whatChanged[0]}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                  <div className="flex flex-wrap items-center gap-4 text-xs tracking-wider text-muted-foreground uppercase">
                    <span>Effective {formatEffectiveDate(featuredPost.effectiveDate)}</span>
                    {featuredPost.officialSourceLinks[0] && (
                      <a
                        href={featuredPost.officialSourceLinks[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium tracking-normal text-amber normal-case hover:opacity-80"
                      >
                        {featuredPost.officialSourceLinks[0].authority}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <Link
                    to="/blog/$slug"
                    params={{ slug: featuredPost.slug }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Read full report
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {remainingPosts.length > 0 && (
                <div className="grid gap-5 md:grid-cols-2">
                  {remainingPosts.map((post) => (
                    <AlertCard key={post.id} alert={post} showDisclaimer={false} />
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}