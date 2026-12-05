import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, CheckSquare, Copy, Share2 } from "lucide-react";
import { AlertCard } from "@/components/AlertCard";
import { ImpactBadge } from "@/components/ImpactBadge";
import { Button } from "@/components/ui/button";
import { formatEffectiveDate } from "@/lib/alerts";
import type { AlertPost } from "@/types/tariff";

interface BlogPostLayoutProps {
  post: AlertPost;
  related: AlertPost[];
}

export function BlogPostLayout({ post, related }: BlogPostLayoutProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const mailtoHref = `mailto:?subject=${encodeURIComponent(`TariffWire: ${post.title}`)}&body=${encodeURIComponent(
    `${post.title}\n\n${post.summary}\n\nRead the full report on TariffWire.`,
  )}`;

  return (
    <div className="bg-background py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/feed"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Feed
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {copied ? "Link copied" : "Copy link"}
            </button>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>

        <article className="mt-8">
          <header>
            <div className="flex flex-wrap items-center gap-2">
              <ImpactBadge level={post.impactLevel} />
              <span className="inline-flex items-center rounded-full bg-region-bg px-2.5 py-0.5 text-xs font-medium tracking-wide text-region-fg">
                {post.region}
              </span>
              <span className="text-xs font-medium text-muted-foreground">{post.category}</span>
              {post.isSample && (
                <span className="ml-auto rounded-full border border-border bg-secondary px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                  Sample alert
                </span>
              )}
            </div>

            <h1 className="mt-5 font-serif text-3xl leading-tight font-semibold text-foreground sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-xs tracking-wide text-muted-foreground uppercase">
              <span>Published {formatEffectiveDate(post.publishedAt.slice(0, 10))}</span>
              <span className="font-semibold text-foreground">
                Effective {formatEffectiveDate(post.effectiveDate)}
              </span>
            </div>
          </header>

          {!post.isLocked && <section
            aria-label="At a glance"
            className="editorial-card mt-8 border-l-4 border-l-amber-bright p-6"
          >
            <h2 className="font-serif text-lg font-semibold text-foreground">At a glance</h2>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  What changed
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {post.atAGlance.whatChanged}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Who is affected
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-foreground">
                  {post.atAGlance.whoIsAffected}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Effective date
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {formatEffectiveDate(post.effectiveDate)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Impact level
                </dt>
                <dd className="mt-1">
                  <ImpactBadge level={post.impactLevel} />
                </dd>
              </div>
            </dl>
          </section>}

          <div className="mt-10 space-y-10 text-base leading-relaxed text-foreground/90">
            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground">What changed</h2>
              <div className="mt-3 space-y-4">
                {post.sections.whatChanged.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {!post.isLocked && <><section>
              <h2 className="font-serif text-2xl font-semibold text-foreground">Who is affected</h2>
              <div className="mt-3 space-y-4">
                {post.sections.whoIsAffected.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              {post.hsCodes && post.hsCodes.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Illustrative HS / CN / HTS codes:
                  </span>
                  {post.hsCodes.map((code) => (
                    <span
                      key={code}
                      className="rounded-md border border-border bg-card px-2.5 py-0.5 font-mono text-xs text-foreground"
                    >
                      {code}
                    </span>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                What it means in practice
              </h2>
              <div className="mt-3 space-y-4">
                {post.sections.inPractice.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                What you should do
              </h2>
              <ul className="mt-4 space-y-3">
                {post.sections.whatToDo.map((step, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm leading-relaxed text-foreground"
                  >
                    <CheckSquare
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            </>}

            {post.isLocked && <section className="border-y border-border py-8">
              <h2 className="font-serif text-2xl text-foreground">Read the complete report</h2>
              <p className="mt-3 text-sm text-muted-foreground">Subscribe for affected HS codes, cost and timing analysis, and the full action checklist.</p>
              <Button asChild className="mt-5"><Link to="/pricing">Compare plans</Link></Button>
            </section>}

            <section>
              <h2 className="font-serif text-2xl font-semibold text-foreground">Official sources</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                Always verify final tariff rates, codes, and dates directly against the published
                government text.
              </p>
              <ul className="mt-4 space-y-2.5">
                {post.officialSourceLinks.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-card flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:border-amber"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground">{source.label}</p>
                        <p className="text-xs text-muted-foreground">{source.authority}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside
            aria-label="Legal disclaimer"
            className="mt-10 rounded-xl border border-border bg-card px-5 py-4 text-xs leading-relaxed text-muted-foreground"
          >
            This report is for general information only and is not legal or customs advice. We are
            not liable for decisions made based on it. Always check the official sources linked
            above.{" "}
            <Link to="/disclaimer" className="underline underline-offset-2 hover:text-foreground">
              Read full disclaimer
            </Link>
          </aside>
        </article>
      </div>

      {related.length > 0 && (
        <section
          aria-label="Related alerts"
          className="mx-auto mt-16 max-w-6xl border-t border-border px-4 pt-12 sm:px-6 lg:px-8"
        >
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-serif text-2xl font-semibold text-foreground">Related alerts</h2>
            <Link to="/blog" className="text-sm font-medium text-amber hover:opacity-80">
              All reports →
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <AlertCard key={item.id} alert={item} compact showDisclaimer={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}