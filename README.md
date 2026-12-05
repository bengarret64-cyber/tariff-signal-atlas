# TariffWire

TARIFFWIRE - FULL BUILD PROMPT FOR LOVABLE
==========================================

Build "TariffWire": a premium customs and tariff intelligence web app for importers, exporters, customs brokers and trade teams. It tracks new tariff and customs changes for the EU, US and UK, and explains each one in plain language.

Name note: the product is TariffWire (previously TariffWatch). Use "TariffWire" everywhere in the UI, page titles, metadata and emails.


1. PRODUCT SUMMARY
------------------
- Tagline: "Every tariff change. Explained before it costs you."
- Core value: weekly customs intelligence plus a live feed of alerts, each linked to an in-depth blog-style report with exact official source links.
- Regions: EU, US, UK (design the data model so more regions can be added later).
- Free 7-day trial, then paid plans (see section 9).


2. DESIGN SYSTEM (COPY THE LOOK OF THE REFERENCE SCREENSHOTS)
-------------------------------------------------------------
Match the existing app and the attached reference photos as closely as possible. Where a photo and this text disagree, follow the photo.
- Background: warm off-white (around #FAF7F2)
- Primary text, headings and primary buttons: deep navy (around #0F1E3D)
- Accent: amber (around #F2A900), used sparingly for highlights, active states, key icons and the logo bar
- Secondary surfaces: white cards with a thin soft border and very subtle shadow, generous padding, rounded corners (12-16px)
- Headline font: a refined serif (e.g. Playfair Display, Fraunces or Source Serif). Body and UI font: a clean sans-serif (e.g. Inter).
- Feel: premium, calm, editorial, trustworthy, like a financial newsletter, not a flashy dashboard. Lots of whitespace.
- Logo: icon plus wordmark. The wordmark "TariffWire" is in serif. Keep the amber vertical bar motif as a subtle nod, but the icon itself should be new and different from the old one.
- Fully responsive, mobile-first. Light mode only for now.
- Accessible: AA contrast, visible focus states, semantic HTML.

Impact badges (pill style):
- Low: soft grey/blue
- Medium: amber
- High: deep red/coral with white text


3. PAGES AND NAVIGATION
-----------------------
Top navigation: Logo | Feed | Blog | Pricing | Sign in | "Start free trial" (navy button).
Pages:
1. Landing page
2. Feed (alerts list)
3. Blog (in-depth reports index)
4. Blog post page (one per alert)
5. Pricing
6. Sign in / Sign up
7. Account / Settings (region and category preferences, email frequency, plan)
8. Admin (admin role only)


4. LANDING PAGE
---------------
- Hero: serif headline, one-sentence subheadline, primary CTA "Start your 7-day free trial", secondary CTA "See the latest alerts".
- A preview strip of the 3 latest High-impact alerts (real data from the Feed).
- "How it works" in 3 steps: We monitor official sources twice daily -> You get a clear alert -> Read the full report and act.
- Region trust row (EU, US, UK) and a line about always linking to the exact official source.
- Pricing teaser and final CTA.


5. FEED (ALERTS)
----------------
Each alert card shows:
- Title
- Region (EU / US / UK) with flag or tag
- Category (e.g. duties, quotas, sanctions, trade remedies, classification, customs procedures, rules of origin)
- Impact level badge (Low / Medium / High)
- Effective date
- Two-line summary
- "Read full report" button that opens the matching blog post
- Small "Official source" link that goes to the exact official page

Filters: Region, Category, Impact level, Effective date range, search box.

SORTING (IMPORTANT):
- Default sort: by impact level from MEDIUM to HIGH. Medium alerts first, then High alerts. Within each impact level, sort by effective date, soonest first.
- Low impact alerts appear after High (or are hidden behind a "Show low impact" toggle, default off).
- Add a sort dropdown with: "Impact: Medium to High (default)", "Impact: High to Medium", "Newest first", "Effective date".
- Remember the user's chosen sort in their settings.


6. BLOG (IN-DEPTH ALERT REPORTS)
--------------------------------
Every alert has its own blog post that gives the in-depth description. The Feed shows the short version; the blog gives the full explanation.

Blog index page:
- Magazine-style grid of posts with a featured post on top.
- Same filters as the Feed (region, category, impact) plus search.
- Same default ordering (Medium to High) with a sort dropdown.

Blog post page structure (editorial layout, readable column width, serif headings):
1. Headline and impact badge, region, category, publish date, effective date
2. "At a glance" box: what changed, who is affected, effective date, impact level
3. "What changed" - plain-language explanation
4. "Who is affected" - affected industries, HS/CN/HTS codes where relevant, trade routes
5. "What it means in practice" - cost impact, timing, compliance steps
6. "What you should do" - a short action checklist
7. "Official sources" - the exact official links (EUR-Lex, Official Journal, Federal Register, CBP, GOV.UK, TARIC, UK Global Tariff, etc.), clearly labelled and opening in a new tab
8. "Related alerts" - 3 related posts
9. Footer note: "Informational only, not legal or customs advice."
- Share buttons and a "Back to Feed" link.
- Each post has a clean URL slug (/blog/slug), SEO title, meta description and Open Graph image.
- The Feed card's "Read full report" button and any email link opens this page.


7. DATA MODEL
-------------
Alert / Post (one record serves both the Feed card and the blog post):
- id, slug, title
- region (EU | US | UK)
- category
- impact_level (low | medium | high)
- effective_date, published_at
- summary (short, for Feed card)
- body (rich text / markdown, for the blog post)
- sections: what_changed, who_is_affected, in_practice, what_to_do (or one rich body with these headings)
- hs_codes (list, optional)
- official_source_links (list of {label, url}), at least one required before publishing
- cover_image (optional)
- status (draft | published)
- created_by, updated_at

User: id, email, role (user | admin), plan, trial_ends_at, region_preferences, category_preferences, email_frequency, saved_sort.


8. ADMIN
--------
- Admin-only area with a table of all alerts and posts.
- Create, edit, delete, publish/unpublish.
- Rich text editor for the blog body, fields for all data above, image upload.
- Validation: cannot publish without at least one official source link, an impact level, a region and an effective date.
- Quick action: "Duplicate alert" to speed up similar entries.
- Preview of how the Feed card and the blog post will look before publishing.


9. PRICING AND TRIAL
--------------------
- 7-day free trial, no lock-in message, clear cancel anytime.
- Three plans (placeholder prices, easy to edit):
  - Solo - $19.99/month: for solo importers and exporters, 1 user, 1 region of choice, weekly email, full blog access
  - Team - $59.99/month: small team, up to 5 users, all regions, twice-daily alerts, saved filters
  - Business - $119.99/month: up to 20 users, all regions, priority alerts, team sharing, export
- Annual toggle with a discount badge.
- Highlight the middle plan as "Most popular".
- Make plan limits and features easy to change in one config file.


10. EMAILS (BUILD THE TEMPLATE NOW, WIRE SENDING LATER)
-------------------------------------------------------
- Branded HTML alert email template: navy and amber, serif headline, impact badge, 2-3 line summary, "Read the full report" button that links to the matching blog post, and the official source link.
- Weekly digest template: top alerts sorted Medium to High, grouped by region.
- Leave sending as a placeholder for a future Resend integration. Do not send emails automatically; alerts and emails are reviewed and sent manually by the owner.


11. AUTH AND ACCESS
-------------------
- Email and password sign-up with email verification.
- Roles: user and admin.
- Trial and plan status enforced: expired trial users see a friendly upgrade prompt; Feed and blog show a preview for non-subscribers (headline, impact, region, first paragraph) and the full content for trial/paid users.


12. QUALITY BAR
---------------
- Fast loading, clean empty states ("No alerts match your filters"), loading skeletons, friendly error messages.
- Seed 9 realistic sample alerts (3 per region, mix of Low, Medium and High impact) with full blog posts and plausible official-style source links, clearly marked as sample data so they can be deleted from Admin.
- Do not invent real legal citations; use clearly labelled placeholders for sample sources.
- Keep code organised and components reusable (AlertCard, ImpactBadge, FilterBar, BlogPostLayout).


13. LEGAL DISCLAIMERS AND CHECKOUT CONSENT
------------------------------------------
TariffWire provides general information only. It is NOT legal, customs, tax or financial advice, and the owner cannot be held liable for damages, losses or legal problems arising from use of the site, alerts, blog posts or emails. Show this clearly in several places, but keep every placement compact and visually calm so it does not clutter the design.

A) Front page footer disclaimer block (part of the landing page, near the bottom, above the site footer links)
- A slim, full-width panel with a soft amber left border on the warm off-white or white background, small readable text (not tiny), max 3-4 lines.
- Title: "Important notice"
- Suggested copy (keep short):
  "TariffWire provides general information about tariff and customs changes for informational purposes only. It is not legal, customs, tax or financial advice. Information may be incomplete, delayed or out of date, so always verify with the official source and a qualified professional before acting. TariffWire and its owner accept no liability for any loss, damage or legal issue arising from use of this site or its content."
- Link inside the panel to the full Terms and Conditions and Disclaimer pages.

B) Repeated short reminders (one line each, small muted text)
- Under each alert card in the Feed: "Informational only, not legal advice. Verify with the official source."
- At the end of every blog post, inside a compact bordered note: "This report is for general information only and is not legal or customs advice. We are not liable for decisions made based on it. Always check the official sources linked above."
- At the bottom of every email template (alert and weekly digest): one-line disclaimer plus links to Terms and Privacy Policy.
- On the Pricing page, under the plan cards: one line saying the service is informational and not professional advice.
- In the site footer on every page: "Not legal advice" with links to Terms, Privacy and Disclaimer.

C) Legal pages (create all as simple, readable pages linked from the footer and checkout)
- Terms and Conditions
- Privacy Policy
- Disclaimer ("Not legal advice")
Use clearly marked placeholder text for these pages that the owner will replace with lawyer-reviewed wording. Include a visible note in the Admin area: "Replace placeholder legal text with lawyer-reviewed documents before launch."

D) Required consent before checkout (and before starting the paid plan after the trial)
- On the checkout step, before the pay or subscribe button is enabled, the user must tick ALL of the following unticked-by-default checkboxes:
  1. "I have read and agree to the Terms and Conditions" (link, opens in new tab)
  2. "I have read and agree to the Privacy Policy" (link, opens in new tab)
  3. "I understand that TariffWire is for general information only, is not legal, customs, tax or financial advice, and that TariffWire and its owner cannot be held responsible or liable for any damages, losses or legal problems arising from my use of the service or its content."
- The pay/subscribe button stays disabled until all three are ticked, with a short inline message if the user tries to proceed without them.
- Store a record of each acceptance: user id, timestamp, and the version of the Terms, Privacy Policy and Disclaimer accepted. Show this in the Admin area per user.
- Show the same three agreements (unticked) at sign-up for the free trial, and require them before the account is created.
- If the legal documents are updated, ask existing users to re-accept at next login.

14. DELIVERY ORDER
------------------
1) Design system and layout shell
2) Data model and seed content
3) Feed with filters and Medium-to-High default sorting
4) Blog index and blog post pages linked from every alert
5) Legal pages, footer disclaimer block and short reminders
6) Admin
7) Landing, pricing, auth, sign-up and checkout consent
8) Email templates

Start with steps 1-5 and show me the result before continuing.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/600f89bb-91cc-4fff-bf2b-5f6742e0a64d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Phase 2 database checkpoint

Lovable Cloud is connected. All nine existing demonstration reports were imported into `alerts` with `is_sample = true`. Landing, feed, blog and report previews now read Cloud data; there is no fallback to hardcoded reports on a failed request.

Public reads use a bounded, explicitly projected `public_alert_previews` function. Anonymous clients cannot read full `alerts` rows. Signed-in clients need an active subscription, a valid trial, or the three-day failed-payment grace period; staff can also read drafts. Subscriber full-report loading will be wired with the authentication screens in the next checkpoint.

The database contains profiles, separate roles, subscriptions, teams, invites, watchlists, bookmarks, assignments, preferences, legal/consent records, contacts and protected integration/audit records. Creating these structures does not mean their screens or external-service flows are implemented. Signup, checkout, admin, digest sending and owner-only invitation acceptance remain unfinished; see `roadmap.md`.

`/pricing` currently renders the existing cards and comparison matrix without taking payments. The existing monthly prices, seat counts, monthly/yearly switch and 17% discount are unchanged. Stripe prices, checkout, FAQ and billing portal remain pending. Legal documents remain placeholders requiring qualified legal review.

### Environment configuration

- Browser: generated `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID` in the managed `.env` (public configuration, committed for publish).
- Server: managed `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`; never copy these into browser code or logs.
- Stripe, email sender and Slack credentials are not connected or used yet. Add them through Lovable's integration setup at their implementation checkpoints; no private key belongs in this repository.

### Verification

```sh
bunx vitest run src/test/database-access.test.ts src/test/alerts-sorting.test.ts src/test/app-routing.test.tsx src/test/plans-pricing.test.ts --maxWorkers=2
```

Database integration tests require the managed server environment; they skip when those credentials are absent. They create and remove a temporary verified test account and subscription, compare all nine sample reports to the original content, test direct anonymous/free/subscriber reads and role escalation, and reject invalid publication attempts. Browser checks cover Cloud-fed pages, two-paragraph previews, yearly pricing and mobile overflow.
