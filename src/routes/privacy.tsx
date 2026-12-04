import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: "Privacy Policy — TariffWire" },
      {
        name: "description",
        content: "How TariffWire handles visitor analytics, cookies, and account information.",
      },
      { property: "og:title", content: "Privacy Policy — TariffWire" },
      {
        property: "og:description",
        content: "How TariffWire handles visitor analytics, cookies, and account information.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
});

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
        Legal · Version 1.0 (Placeholder)
      </p>
      <h1 className="mt-2 font-serif text-3xl font-normal text-foreground sm:text-4xl">
        Privacy Policy
      </h1>

      <div className="mt-6 rounded-xl border border-border border-l-4 border-l-amber-bright bg-card px-5 py-4 text-sm text-muted-foreground">
        <strong className="font-semibold text-foreground">Placeholder legal text:</strong> Replace
        the general account and contact clauses below with lawyer-reviewed wording before launch.
      </div>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-foreground/90">
        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">1. Visitor analytics</h2>
          <p className="mt-2">
            We use Lovable&apos;s built-in visitor analytics to understand how people use TariffWire.
            It uses no cookies, stores nothing on your device, does not keep IP addresses, and does
            not identify visitors. Lovable collects this data for us.{" "}
            <a
              href="https://lovable.dev/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-amber underline underline-offset-2"
            >
              Lovable&apos;s privacy policy
            </a>{" "}
            explains how it handles it.
          </p>
          <p className="mt-2">
            It records the pages visited, where visitors came from, their country, browser,
            operating system and device type, how long they stay, how fast pages load, errors, and
            clicks. Detailed data is kept for 90 days and daily summaries for a year.
          </p>
          <p className="mt-2">
            We record clicks and other actions for every visitor, unless your browser sends a Global
            Privacy Control signal. We count basic visit statistics for every visitor: pages
            visited, time on page, page speed and errors. This uses no cookies and doesn&apos;t
            identify you.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">2. Hosting cookie</h2>
          <p className="mt-2">
            Our hosting provider sets one strictly necessary cookie. It makes sure every page you
            load comes from the same version of the site. It holds no information about you and
            expires within 7 days.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">
            3. Local preferences &amp; fonts
          </h2>
          <p className="mt-2">
            Your browser stores your preferred Feed sort order locally so it stays selected on your
            next visit. Typography stylesheets are loaded from Google Fonts.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-foreground">
            4. Account and subscription data (Placeholder)
          </h2>
          <p className="mt-2">
            Placeholder section: Detail here how account email addresses, alert preferences,
            billing records, and legal-acceptance timestamps will be stored, retained, and deleted
            on request once accounts are enabled.
          </p>
          <p className="mt-3">
            See also our{" "}
            <Link to="/terms" className="font-medium text-amber underline underline-offset-2">
              Terms and Conditions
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