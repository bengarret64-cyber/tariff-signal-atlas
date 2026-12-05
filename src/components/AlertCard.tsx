import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImpactBadge } from "@/components/ImpactBadge";
import { formatEffectiveDate } from "@/lib/alerts";
import type { AlertPost } from "@/types/tariff";

interface AlertCardProps {
  alert: AlertPost;
  compact?: boolean;
  showDisclaimer?: boolean;
}

export function AlertCard({ alert, compact = false, showDisclaimer = true }: AlertCardProps) {
  const primarySource = alert.officialSourceLinks[0];

  return (
    <article className="editorial-card flex flex-col justify-between p-6 transition-shadow hover:shadow-sm">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <ImpactBadge level={alert.impactLevel} />
            <span className="inline-flex items-center rounded-full bg-region-bg px-2.5 py-0.5 text-xs font-medium tracking-wide text-region-fg">
              {alert.region}
            </span>
            <span className="text-xs text-muted-foreground">{alert.category}</span>
          </div>
          {alert.isSample && (
            <span className="text-[11px] font-medium tracking-widest text-muted-foreground uppercase">
              Sample
            </span>
          )}
        </div>

        <h3 className="mt-4 font-serif text-xl leading-snug font-semibold text-foreground">
          <Link
            to="/blog/$slug"
            params={{ slug: alert.slug }}
            className="transition-colors hover:text-amber focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {alert.title}
          </Link>
        </h3>

        {!compact && alert.isLocked && !alert.summary ? (
          <div className="mt-2.5 flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
            <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <Button asChild variant="link" className="h-auto whitespace-normal p-0 text-left text-sm text-muted-foreground">
              <Link to="/pricing">Subscribe to read the full alert</Link>
            </Button>
          </div>
        ) : !compact && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {alert.summary}
          </p>
        )}
      </div>

      <div className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <span className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
            Effective {formatEffectiveDate(alert.effectiveDate)}
          </span>

          {primarySource && (
            <a
              href={primarySource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-amber transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {primarySource.authority}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {!compact && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/blog/$slug"
              params={{ slug: alert.slug }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Read full report
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <span className="text-xs text-muted-foreground">Official source linked</span>
          </div>
        )}

        {showDisclaimer && (
          <p className="mt-3.5 text-[11px] leading-snug text-muted-foreground">
            Informational only, not legal advice. Verify with the official source.
          </p>
        )}
      </div>
    </article>
  );
}