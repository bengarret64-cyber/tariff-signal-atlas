# TariffWire Roadmap

## Phase 1 (Steps 1–5 — complete)
- [x] 1. Design system and layout shell (warm off-white, navy, amber, serif + sans, custom TariffWire logo, header, footer)
- [x] 2. Data model, centralized screenshot pricing config ($19.99 / $49.99 / $89.99, -17% yearly), and 9 sample alerts (3 EU, 3 US, 3 UK)
- [x] 3. Feed page (`/feed`) with filters, search, Medium-to-High default sorting, low-impact toggle, saved sort, and alert cards
- [x] 4. Blog index (`/blog`) and Blog post pages (`/blog/$slug`) with editorial layout, official sources, related alerts, and SEO metadata
- [x] 5. Landing page (`/`) with hero, 3 High-impact alerts preview, how it works, region trust row, front-page disclaimer block, plus Legal pages (`/terms`, `/privacy`, `/disclaimer`) and short reminders

## Phase 2 — numbered delivery order
- [x] 1. Database, RLS, seed migration and live landing/feed/blog reads; 15 tests passed and desktop/mobile checked
- [ ] 2. Authentication, profiles, separate roles, signup consent and account settings
- [ ] 3. Stripe products, checkout consent, billing webhooks and customer portal — requires Stripe connection
- [ ] 4. Central entitlements and paid access checks
- [ ] 5. Role-protected admin, alert publishing, revisions, consents and legal documents
- [ ] 6. Branded emails, digest scheduling and urgent delivery — requires verified sender domain
- [ ] 7. Search/report upgrades, timeline, trends and RSS; dark mode awaiting appearance decision
- [ ] 8. Watchlists, owner-only teams/invites, assignments, Slack, webhooks and exports
- [ ] 9. Compliance pages, cookie preferences, SEO, analytics, abuse controls and QA

### Release requirements
- Existing Phase 1 appearance and screenshot prices remain unchanged.
- Sample alerts remain explicitly labelled; no invented report is presented as real.
- No payment, email, role or team flow is considered complete until checked end-to-end.
- Legal text remains a placeholder pending qualified legal review.

### Current delivery checkpoint
- Cloud and the core/product schema are connected; all nine sample reports were imported with matching paragraphs, checklists and sources.
- Visitors see bounded public report previews. Full report rows are denied to visitors/free accounts and allowed for active subscribers by RLS.
- `/pricing` currently offers the existing plan cards and comparison matrix, not a payment flow; FAQ and checkout belong to step 3.
- Authentication screens and subscriber full-report hydration are next; no end-user signup, billing, admin, email or team-management flow is claimed complete.
- Stripe is not connected, no sender domain is configured, and the appearance question remains open; those dependencies must be resolved for their respective steps.