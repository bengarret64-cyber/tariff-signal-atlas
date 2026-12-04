import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import {
  getAnnualMonthlyPrice,
  PRICING_PLANS,
  YEARLY_DISCOUNT_PERCENT,
} from "@/data/plans";

type BillingCycle = "monthly" | "yearly";

export function PricingSection() {
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const isYearly = billing === "yearly";

  return (
    <section id="pricing" className="border-t border-border bg-card/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Pricing
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-foreground sm:text-4xl">
            Every region, every category. Pick how much of it you need.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            All three plans include the full archive and a weekly email. Higher plans add seats,
            faster alerts and more items per email.
          </p>
        </div>

        {/* Monthly / Yearly pill switch matching reference screenshot */}
        <div className="mt-9 flex flex-col items-center">
          <div
            role="group"
            aria-label="Billing frequency"
            className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1.5 shadow-xs"
          >
            <button
              type="button"
              aria-pressed={!isYearly}
              onClick={() => setBilling("monthly")}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                !isYearly
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={isYearly}
              onClick={() => setBilling("yearly")}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                isYearly
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Yearly</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  isYearly
                    ? "bg-amber-bright text-primary"
                    : "bg-impact-medium-bg text-impact-medium-fg"
                }`}
              >
                -{YEARLY_DISCOUNT_PERCENT}%
              </span>
            </button>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Switch to yearly and get two months free ({YEARLY_DISCOUNT_PERCENT}% off).
          </p>
        </div>

        {/* Plan cards */}
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const displayPrice = isYearly
              ? getAnnualMonthlyPrice(plan.monthlyPrice)
              : plan.monthlyPrice.toFixed(2);
            const yearlyTotal = (Number(displayPrice) * 12).toFixed(2);

            const ctaClass = plan.mostPopular
              ? "bg-amber text-amber-foreground hover:opacity-90"
              : plan.id === "business"
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "border border-border bg-card text-foreground hover:bg-secondary";

            return (
              <div
                key={plan.id}
                className={`editorial-card relative flex flex-col justify-between p-7 ${
                  plan.mostPopular
                    ? "border-amber/60 shadow-sm md:-mt-2 md:mb-2"
                    : ""
                }`}
              >
                {plan.mostPopular && (
                  <span className="absolute -top-3.5 left-6 rounded-full bg-amber px-3.5 py-1 text-[11px] font-semibold tracking-wider text-amber-foreground uppercase">
                    Most popular
                  </span>
                )}

                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                    {plan.name}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{plan.tagline}</p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="font-serif text-4xl font-normal tracking-tight text-foreground sm:text-[2.6rem]">
                      ${displayPrice}
                    </span>
                    <span className="text-sm text-muted-foreground">per month</span>
                  </div>

                  <p className="mt-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {plan.seats} {plan.seats === 1 ? "seat" : "seats"}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {isYearly ? `billed yearly ($${yearlyTotal}/yr)` : "billed monthly"}
                  </p>

                  {plan.highlightNote && (
                    <p className="mt-3 text-xs leading-relaxed font-medium text-amber">
                      {plan.highlightNote}
                    </p>
                  )}

                  <Link
                    to="/feed"
                    className={`mt-6 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${ctaClass}`}
                  >
                    {plan.ctaLabel}
                  </Link>

                  <ul className="mt-6 space-y-3 border-t border-border pt-6 text-sm text-foreground/90">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Prices in US dollars. Cancel anytime. TariffWire is an informational service and is not
          legal, customs, tax, or financial advice.
        </p>
      </div>
    </section>
  );
}