import { Link } from "@tanstack/react-router";
import { TariffWireLogo } from "@/components/TariffWireLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <TariffWireLogo size="sm" />
            <p className="text-xs text-muted-foreground">
              Every tariff change. Explained before it costs you.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link to="/feed" className="text-muted-foreground transition-colors hover:text-foreground">
              Feed
            </Link>
            <Link to="/blog" className="text-muted-foreground transition-colors hover:text-foreground">
              Blog
            </Link>
            <Link to="/terms" className="text-muted-foreground transition-colors hover:text-foreground">
              Terms
            </Link>
            <Link to="/privacy" className="text-muted-foreground transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link to="/disclaimer" className="text-muted-foreground transition-colors hover:text-foreground">
              Disclaimer
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            Not legal advice. Informational only — always verify with the official customs authority.{" "}
            <Link to="/terms" className="underline underline-offset-2 hover:text-foreground">
              Terms
            </Link>
            {" · "}
            <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">
              Privacy
            </Link>
            {" · "}
            <Link to="/disclaimer" className="underline underline-offset-2 hover:text-foreground">
              Disclaimer
            </Link>
          </p>
          <p>© {new Date().getFullYear()} TariffWire</p>
        </div>
      </div>
    </footer>
  );
}