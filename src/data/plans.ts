export interface PricingPlan {
  id: "solo" | "team" | "business";
  name: string;
  tagline: string;
  monthlyPrice: number;
  seats: number;
  mostPopular?: boolean;
  highlightNote?: string;
  ctaLabel: string;
  features: string[];
}

export interface PlanComparisonRow {
  label: string;
  solo: string | boolean;
  team: string | boolean;
  business: string | boolean;
}

export const YEARLY_DISCOUNT_PERCENT = 17;
export const TRIAL_DAYS = 7;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "solo",
    name: "Solo",
    tagline: "For one seller running a single storefront.",
    monthlyPrice: 19.99,
    seats: 1,
    ctaLabel: "Buy Solo",
    features: [
      "Every region and category",
      "Weekly email, up to 10 matching items",
      "Full feed and searchable archive",
      "Billed monthly or yearly",
    ],
  },
  {
    id: "team",
    name: "Team",
    tagline: "For a team splitting the work.",
    monthlyPrice: 49.99,
    seats: 25,
    mostPopular: true,
    highlightNote: "One shared watchlist, so the whole team sees the same changes.",
    ctaLabel: "Buy Team",
    features: [
      "Everything in Solo",
      "25 seats included",
      "Weekly email, up to 25 matching items",
      "Urgent same-day alerts",
      "Impact filters and one shared watchlist",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For teams shipping into several markets.",
    monthlyPrice: 89.99,
    seats: 100,
    ctaLabel: "Start your 7-day free trial",
    features: [
      "7-day free trial included",
      "Everything in Team",
      "100 seats included",
      "No cap on the weekly email",
      "Urgent alerts plus Slack and webhooks",
      "Archive and CSV export",
      "Team assignment and priority support",
    ],
  },
];

export const PLAN_COMPARISON_ROWS: PlanComparisonRow[] = [
  { label: "Seats", solo: "1", team: "25", business: "100" },
  { label: "Regions and categories", solo: "All", team: "All", business: "All" },
  { label: "Items in the weekly email", solo: "Up to 10", team: "Up to 25", business: "No cap" },
  { label: "Urgent same-day alerts", solo: false, team: true, business: true },
  { label: "Impact filters", solo: false, team: true, business: true },
  { label: "Shared watchlist", solo: false, team: true, business: true },
  { label: "Slack and webhooks", solo: false, team: false, business: true },
  { label: "Archive and CSV export", solo: false, team: false, business: true },
  { label: "Team assignment", solo: false, team: false, business: true },
  { label: "Priority support", solo: false, team: false, business: true },
];

export function getAnnualMonthlyPrice(monthlyPrice: number): string {
  return (monthlyPrice * (1 - YEARLY_DISCOUNT_PERCENT / 100)).toFixed(2);
}