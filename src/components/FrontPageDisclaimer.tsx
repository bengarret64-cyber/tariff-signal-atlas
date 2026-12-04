import { Link } from "@tanstack/react-router";

export function FrontPageDisclaimer() {
  return (
    <section aria-label="Important legal notice" className="border-t border-border bg-background py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border border-l-4 border-l-amber-bright bg-card px-6 py-5">
          <h2 className="font-serif text-base font-semibold text-foreground">Important notice</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            TariffWire provides general information about tariff and customs changes for
            informational purposes only. It is not legal, customs, tax or financial advice.
            Information may be incomplete, delayed or out of date, so always verify with the
            official source and a qualified professional before acting. TariffWire and its owner
            accept no liability for any loss, damage or legal issue arising from use of this site or
            its content.{" "}
            <Link
              to="/terms"
              className="font-medium text-foreground underline underline-offset-2 hover:text-amber"
            >
              Terms and Conditions
            </Link>
            {" · "}
            <Link
              to="/disclaimer"
              className="font-medium text-foreground underline underline-offset-2 hover:text-amber"
            >
              Full Disclaimer
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}