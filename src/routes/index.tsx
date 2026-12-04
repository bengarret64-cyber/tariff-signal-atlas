import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { AlertCard } from "@/components/AlertCard";
import { FrontPageDisclaimer } from "@/components/FrontPageDisclaimer";
import { PRICING_PLANS, YEARLY_DISCOUNT_PERCENT } from "@/data/plans";
import { SAMPLE_ALERTS } from "@/data/sample-alerts";
import { REGIONS, sortAlerts } from "@/lib/alerts";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      { title: "TariffWire — Every tariff change. Explained before it costs you." },
      {
        name: "description",
        content:
          "Customs and tariff intelligence for the EU, US, and UK. Plain-language alerts and full editorial reports linked to the exact official source.",
      },
      {
        property: "og:title",
        content: "TariffWire — Every tariff change. Explained before it costs you.",
      },
      {
        property: "og:description",
        content:
          "Customs and tariff intelligence for the EU, US, and UK. Plain-language alerts and full editorial reports linked to the exact official source.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "We monitor official sources twice daily",
    body: "EUR-Lex, the Official Journal, Federal Register, CBP, GOV.UK and UK Global Tariff notices are reviewed continuously so nothing slips past your team.",
  },
  {
    step: "02",
    title: "You get a clear alert",
    body: "Every alert is scored by impact level, tagged by region and category, and summarised in plain language without legal jargon.",
  },
  {
    step: "03",
    title: "Read the full report and act",
    body: "Open the linked report for affected HS codes, cost and timing implications, a short action checklist, and the exact official source link.",
  },
];

function LandingPage() {
  const highImpactAlerts = sortAlerts(
    SAMPLE_ALERTS.filter((alert) => alert.impactLevel === "high" && alert.status === "published"),
    "effective-date",
  ).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-24 lg:px-8">
        <p className="text-xs font-medium tracking-[0.22em] text-muted-foreground uppercase">
          Weekly customs intelligence · EU · US · UK
        </p>

        <h1 className="mx-auto mt-5 max-w-4xl font-serif text-5xl leading-[1.06] font-normal tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Every tariff change. <span className="text-amber">Explained</span> before it costs you.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          TariffWire tracks import duty, quota, sanctions, and customs procedure changes across the
          EU, US, and UK — turning dense official notices into plain-language reports you can act on
          early.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/feed"
            className="inline-flex items-center gap-2.5 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            See the latest alerts
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/blog"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Read full reports
          </Link>
        </div>
      </section>

      {/* 3 latest High-impact alerts preview strip */}
      <section aria-label="Latest high-impact alerts" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {highImpactAlerts.map((alert) => (
            <AlertCard key={alert.id} alert={alert} compact showDisclaimer={false} />
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground">
          Three latest high-impact sample alerts from the live Feed.{" "}
          <Link to="/feed" className="font-medium text-foreground underline underline-offset-2 hover:text-amber">
            Browse all alerts →
          </Link>
        </p>
      </section>

      {/* How it works */}
      <section className="border-t border-border bg-card/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            How it works
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-foreground sm:text-4xl">
            Built for trade teams, not trade lawyers.
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="border-t border-primary/80 pt-5">
                <span className="font-mono text-xs font-semibold text-amber">{item.step}</span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Region trust row */}
      <section className="border-t border-border bg-background py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {REGIONS.map((region) => (
              <div key={region.code} className="editorial-card p-6">
                <span className="inline-flex items-center rounded-full bg-region-bg px-3 py-1 text-xs font-semibold tracking-wider text-region-fg">
                  {region.code}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-foreground">
                  {region.label}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{region.authorityNote}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Every alert and report links directly to the exact official government notice so your
            team can verify before acting.
          </p>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="border-t border-border bg-card/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Plans
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-foreground sm:text-4xl">
              Every region, every category. Pick how much of it you need.
            </h2>
            <p className="mt-3 text-sm text-muted-foreground">
              7-day free trial available · Save {YEARLY_DISCOUNT_PERCENT}% with yearly billing ·
              Cancel anytime.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`editorial-card flex flex-col justify-between p-6 ${
                  plan.mostPopular ? "border-amber ring-1 ring-amber/30" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                      {plan.name}
                    </span>
                    {plan.mostPopular && (
                      <span className="rounded-full bg-amber px-2.5 py-0.5 text-[11px] font-medium text-amber-foreground">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{plan.tagline}</p>
                  <p className="mt-4 font-serif text-4xl font-normal text-foreground">
                    ${plan.monthlyPrice.toFixed(2)}
                    <span className="font-sans text-sm text-muted-foreground"> / month</span>
                  </p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground uppercase">
                    {plan.seats} {plan.seats === 1 ? "seat" : "seats"}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm text-foreground/90">
                    {plan.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FrontPageDisclaimer />
    </div>
  );
}
