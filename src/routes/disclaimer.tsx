import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/disclaimer")({
  component: DisclaimerPage,
  head: () => ({
    meta: [
      { title: "Disclaimer (Not Legal Advice) — TariffWire" },
      {
        name: "description",
        content:
          "TariffWire provides general tariff and customs information only and is not legal, customs, tax, or financial advice.",
      },
      { property: "og:title", content: "Disclaimer (Not Legal Advice) — TariffWire" },
      {
        property: "og:description",
        content:
          "TariffWire provides general tariff and customs information only and is not legal, customs, tax, or financial advice.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/disclaimer" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/disclaimer" }],
  }),
});

function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        Legal · Version 1.0 (Placeholder)
      </p>
      <h1 className="mt-2 font-serif text-3xl font-normal text-foreground sm:text-4xl">
        Disclaimer — Not Legal Advice
      </h1>

      <div className="mt-6 rounded-xl border border-border border-l-4 border-l-amber-bright bg-card px-5 py-4 text-sm text-muted-foreground">
        <strong className="font-semibold text-foreground">Placeholder legal text:</strong> Replace
        this notice with lawyer-reviewed wording before launch.
      </div>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-foreground/90">
        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">General information only</h2>
          <p className="mt-2">
            TariffWire provides general information about tariff and customs changes for
            informational purposes only. It is not legal, customs, tax, or financial advice, and
            does not create a broker, attorney, or advisory relationship.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">No warranty of completeness</h2>
          <p className="mt-2">
            Information may be incomplete, delayed, summarised, or superseded by newer official
            publications. Always verify tariff classifications, origin rules, quotas, and effective
            dates directly against the official source linked in each report and consult a licensed
            customs broker or qualified trade professional before acting.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">Limitation of liability</h2>
          <p className="mt-2">
            TariffWire and its owner cannot be held responsible or liable for any damages, duty
            assessments, customs delays, penalties, losses, or legal problems arising from your use
            of this website, its alerts, blog reports, or emails.
          </p>
        </section>

        <p className="pt-2">
          Review our{" "}
          <Link to="/terms" className="font-medium text-amber underline underline-offset-2">
            Terms and Conditions
          </Link>{" "}
          and{" "}
          <Link to="/privacy" className="font-medium text-amber underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}