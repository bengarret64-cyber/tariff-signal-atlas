import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: "Terms and Conditions — TariffWire" },
      {
        name: "description",
        content: "Terms and Conditions governing use of TariffWire.",
      },
      { property: "og:title", content: "Terms and Conditions — TariffWire" },
      {
        property: "og:description",
        content: "Terms and Conditions governing use of TariffWire.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/terms" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
});

function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        Legal · Version 1.0 (Placeholder)
      </p>
      <h1 className="mt-2 font-serif text-3xl font-normal text-foreground sm:text-4xl">
        Terms and Conditions
      </h1>

      <div className="mt-6 rounded-xl border border-border border-l-4 border-l-amber-bright bg-card px-5 py-4 text-sm text-muted-foreground">
        <strong className="font-semibold text-foreground">Placeholder legal text:</strong> Replace
        this document with lawyer-reviewed Terms and Conditions before public launch.
      </div>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-foreground/90">
        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">1. Informational service only</h2>
          <p className="mt-2">
            TariffWire provides general summaries and commentary on customs, tariff, quota, and
            trade policy changes in the EU, US, and UK. Nothing on this website, in our alerts, or
            in our emails constitutes legal, customs brokerage, tax, or financial advice.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">2. Verification and no liability</h2>
          <p className="mt-2">
            Official tariff schedules and regulations change frequently. You are solely responsible
            for verifying tariff classifications, duty rates, and compliance obligations against the
            official government publications and with qualified professionals before making shipping
            or commercial decisions. TariffWire and its owner accept no liability for any loss,
            damage, penalties, customs holds, or legal issues arising from use of the service.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">3. Subscriptions and trials</h2>
          <p className="mt-2">
            Placeholder terms covering 7-day free trials, monthly or yearly billing cycles, seat
            limits per plan, and cancellation at any time from your account settings.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">4. Related documents</h2>
          <p className="mt-2">
            Please also review our{" "}
            <Link to="/privacy" className="font-medium text-amber underline underline-offset-2">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link to="/disclaimer" className="font-medium text-amber underline underline-offset-2">
              Disclaimer
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}