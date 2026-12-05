import { createFileRoute } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";
import { PricingSection } from "@/components/PricingSection";
import { PLAN_COMPARISON_ROWS, PRICING_PLANS } from "@/data/plans";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [
    { title: "Plans and Pricing — TariffWire" },
    { name: "description", content: "Compare TariffWire Solo, Team and Business plans, seats and features. Save 17% with yearly billing." },
    { property: "og:title", content: "Plans and Pricing — TariffWire" },
    { property: "og:description", content: "Customs intelligence plans from $19.99 per month. Compare seats, watchlists and alert delivery." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PricingPage,
});

function PricingPage() {
  return <>
    <header className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-foreground">TariffWire plans</h1>
      <p className="mt-3 text-sm text-muted-foreground">Subscriptions opening soon. No payment is taken at this stage.</p>
    </header>
    <PricingSection />
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="mb-6 font-serif text-3xl text-foreground">Compare the plans</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead><tr className="border-b border-border"><th scope="col" className="py-4">Included</th>{PRICING_PLANS.map(plan => <th key={plan.id} scope="col" className="px-4 py-4 font-serif text-xl">{plan.name}</th>)}</tr></thead>
          <tbody>{PLAN_COMPARISON_ROWS.map(row => <tr key={row.label} className="border-b border-border"><th scope="row" className="py-4 font-medium">{row.label}</th>{PRICING_PLANS.map(plan => <td key={plan.id} className="px-4 py-4">{typeof row[plan.id] === "boolean" ? row[plan.id] ? <Check className="h-4 w-4 text-amber" aria-label="Included" /> : <Minus className="h-4 w-4 text-muted-foreground" aria-label="Not included" /> : row[plan.id]}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-6 text-xs text-muted-foreground">Informational only, not legal, customs, tax or financial advice. Verify with official sources.</p>
    </section>
  </>;
}