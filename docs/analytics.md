# Analytics

Phase 11. A small, honest measurement layer for a personal-brand site —
not a marketing platform. If a number here can't be explained in one
sentence to a visitor, it doesn't belong.

## Philosophy

This site measures **behavior**, not **people**. No cookies, no personal
data, no cross-site identifiers, no fabricated business KPIs (no
"conversion rate," no "revenue," no "pipeline" — this isn't a store). The
measurement model exists to answer five real questions:

| Layer | Question |
|---|---|
| **Visibility** | How do people find the site? (referrer / source data — built into the analytics platform's own dashboard, not custom code) |
| **Engagement** | Do visitors actually explore beyond the homepage? (pageviews per session, entry/exit pages — platform-native) |
| **Content** | Which ideas attract attention? (pageviews by URL under `/ideas/*`, `/videos/`, `/books/`, in each language — platform-native) |
| **Authority** | Do visitors consume deeper professional material? (`article_engagement` — the one custom signal this phase adds) |
| **Conversion** | Do visitors take a meaningful next action? (`cta_click`, parameterized by the existing `data-cta` value) |

Two custom events cover Authority and Conversion. Everything else —
Visibility, Engagement, Content — comes for free from the analytics
platform's own automatic pageview tracking, segmented by URL. Building a
separate `article_open` / `project_open` / `expertise_open` event for
"someone loaded this page" would just duplicate what a pageview already
tells you (with better tooling — referrer, session path, entry/exit —
attached by the platform itself). That's a deliberate omission, not an
oversight.

## Chosen platform: Umami (Umami Cloud)

| | GA4 | Plausible | **Umami (chosen)** |
|---|---|---|---|
| Personal-brand fit | Overbuilt — ecommerce/funnel tooling this site doesn't need | Good | Good |
| Implementation | One script + cookie consent work | One script, cookieless | One script, cookieless |
| Performance | ~45KB, multiple requests | <1KB | ~2KB, single deferred request |
| Privacy | Cookies, cross-site ID, needs a consent banner in the EU | No cookies, no PII | No cookies, no PII |
| Reporting quality | Extensive but built for funnels/ecommerce | Clean, simple | Clean, simple |
| Cost | Free | Paid hosted plan (no free tier) | **Free hosted tier**, sufficient for this site's traffic |
| Future scalability | High ceiling, wrong shape for this site | Good, but costs from day one | Good; can self-host later without changing the event model |

GA4 was ruled out first: it's built for ecommerce funnels this site
doesn't have, its script is far heavier, and it would force a cookie
consent banner — something Phase 11 explicitly says not to build unless
genuinely required. Plausible is philosophically identical to Umami but
has no free hosted tier, which matters for a site with no revenue model
attached. **Umami Cloud's free tier** gives the same privacy and
performance profile at zero cost, so it's the one platform installed.

## Switching it on (one-time, Milad)

1. Create a free account at <https://cloud.umami.is> and choose
   **Add website**: name `miladebrahimi.me`, domain `miladebrahimi.me`.
2. Open the website's settings and copy its **Website ID** (a UUID).
3. Put the id in **one** of these places (it is public, not a secret):
   - `ANALYTICS.umamiWebsiteId` in `src/lib/site.ts` (commit and deploy), or
   - a GitHub repository **variable** `PUBLIC_UMAMI_WEBSITE_ID`
     (Settings → Secrets and variables → Actions → Variables). The deploy
     workflow passes it to the build; when set it overrides `site.ts`.
4. Deploy. The next build adds the tracker to every page in all three
   languages and switches the privacy page (en/fa/ar) to its Umami
   paragraph automatically.

While no id is set, nothing ships: no script, no listener, no request, and
the privacy page says the site runs no visitor analytics. Local builds and
previews are never counted either way: the tracker carries
`data-domains="miladebrahimi.me"`, so Umami ignores any other host.

## Implementation

- **`src/lib/site.ts`** — `ANALYTICS` (website id + domain) and
  `umamiWebsiteId()`, the single place every component asks whether
  analytics is on.
- **`src/components/Analytics.astro`** — rendered once in `<head>` by
  `BaseLayout.astro`, so every page (English, `/fa/`, `/ar/`) gets it.
  Two scripts, both only when an id is set:
  1. Umami's tracker (`defer`, ~2KB, cookieless, auto-tracks pageviews).
  2. One delegated click listener that reads the existing `data-cta`
     attribute and calls `umami.track('cta_click', { cta, path })`.
- **`src/components/pages/ArticlePage.astro`** — on article pages only,
  one `IntersectionObserver` on `#article-engagement-marker` (the author
  block after the body) fires `article_engagement` once when a reader
  reaches the end, then disconnects. No scroll-percentage tracking.
- **`src/env.d.ts`** — types `PUBLIC_UMAMI_WEBSITE_ID` and `window.umami`.

No npm dependency: the tracker loads from Umami's CDN.

## Event taxonomy

| Event | Trigger | Parameters |
|---|---|---|
| *(pageview)* | Every page load (automatic) | platform-native: URL, referrer, country, device |
| `cta_click` | Click on any element with `data-cta` | `cta` (the `data-cta` value), `path` |
| `article_engagement` | Reader reaches the author block at the end of an article | `path` |

**Languages.** The `data-cta` values are the same on the English, Persian
and Arabic version of a page (e.g. `home-hero-videos` everywhere); the
language is in `path` (`/fa/…`, `/ar/…`, or neither for English). So in
Umami: filter pages by `/fa/` or `/ar/` to see each language, and break a
`cta_click` down by `path` to compare languages for the same button.

**CTA naming.** Lowercase kebab-case, `{context}-{action}`, for example
`home-hero-worksheet`, `home-hero-videos`, `coaching-apply`,
`coaching-workshop`, `contact-email`, `wheel-download`, `wheel-mecoach`,
`mecoach-launch-home`, `article-worksheet`, `article-share-linkedin`,
`header-worksheet`, `footer-youtube`. A new button only needs a
`data-cta` attribute; `cta_click` picks it up with no other work.

Deliberately not built: separate event names per button (one `cta_click`
with a `cta` value instead), `article_open`-style events (a pageview
already says that), and scroll-depth percentages.

## Privacy

- No cookies are set by this integration.
- No personal data (name, email, IP, form contents) is collected by
  custom code. Umami itself does not use cookies or persistent
  identifiers and does not store personally identifying information.
- No consent banner is implemented. One was deliberately **not** built:
  Umami's cookieless, non-personal-data model doesn't trigger the legal
  requirement a banner exists to satisfy, and Phase 11 explicitly warns
  against building one "unless genuinely required."
- The contact form/links on `/contact` are unaffected — no data typed or
  submitted there is read by this integration.

## Performance

- Zero JavaScript ships when `PUBLIC_UMAMI_WEBSITE_ID` is unset (local
  dev by default).
- When configured: one `defer`red ~2KB script + one ~6-line inline
  listener sitewide, plus one small `IntersectionObserver` script on
  article pages only. Nothing blocks rendering, nothing hydrates a
  framework component, nothing runs on the main thread before paint.
- No new npm dependency, no build-time cost.

## How to verify

1. After the deploy that adds the id, open <https://miladebrahimi.me/>
   and check the Network tab for `cloud.umami.is/script.js` and a `send`
   request; the visit appears in Umami's **Realtime** view.
2. Click a button (for example "Get the free Balance Wheel") and confirm a
   `cta_click` event with the right `cta` value in Umami's **Events**.
3. Open an article in any language, scroll to the author block, and
   confirm one `article_engagement` event.
4. Open `/privacy/` (and `/fa/privacy/`, `/ar/privacy/`): the visitor
   statistics paragraph should now name Umami.

## Future measurement opportunities (not built now)

- Once there are more articles and some traffic, revisit whether `article_engagement`'s single threshold is still the
  right signal, or whether a second checkpoint (e.g., reaching the TOC's
  last heading) adds real insight.
- If a genuine services/booking offering is ever added, a real
  conversion funnel (not fabricated) could be layered on top of the
  existing `cta_click` data — no restructuring needed, since `cta` values
  already map cleanly to funnel stages.
- Self-hosting Umami is a drop-in swap (same event API) if Umami Cloud's
  free tier is ever outgrown.
