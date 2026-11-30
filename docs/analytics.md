# Analytics and Search Console

A small, honest measurement layer for a personal-brand site: Google
Analytics 4 for what visitors do on the site, Google Search Console for how
people find it in Google. Both in English, Persian (`/fa/`) and Arabic
(`/ar/`).

Milad chose Google's tools (Nov 2026). Umami was considered earlier and is
not used: its strengths are aimed at European/US privacy rules, while
Milad's audience is mainly in Iran, Oman and the Gulf, and he already uses
Search Console.

## What it answers

| Question | Where |
|---|---|
| How do people find the site? | Search Console (queries, pages, countries) and GA4 → Acquisition |
| Which pages and articles are read? | GA4 → Pages and screens |
| Which language do visitors use? | GA4 → filter or break down by **Content group** (`en`, `fa`, `ar`) |
| Which buttons do people press? | GA4 event `cta_click`, by its `cta` value |
| Do people read articles to the end? | GA4 event `article_engagement` |

## Status

**On since 30 November 2026.** Property `miladebrahimi.me` (time zone Oman,
currency OMR), web stream Measurement ID `G-53Y9C6S3WS` in
`ANALYTICS.gaMeasurementId`. Search Console is linked, event data is kept
14 months, and the `CTA` custom dimension exists (steps 1–5 below, done by
Milad).

## Switching GA4 on (one-time, Milad)

1. In <https://analytics.google.com>: Admin → Create → Property
   `miladebrahimi.me` (time zone Muscat), then a **Web** data stream for
   `https://miladebrahimi.me`.
2. Copy the stream's **Measurement ID** (`G-…`).
3. Put it in **one** of these places (it is public, not a secret):
   - `ANALYTICS.gaMeasurementId` in `src/lib/site.ts` (commit and deploy), or
   - a GitHub repository **variable** `PUBLIC_GA_MEASUREMENT_ID`
     (Settings → Secrets and variables → Actions → Variables). The deploy
     workflow passes it to the build and it overrides `site.ts`.
4. Deploy. Every page in all three languages gets the tag, and the privacy
   page (en/fa/ar) switches to its Google Analytics paragraph by itself.
5. To see the button names in reports: GA4 → Admin → Custom definitions →
   Create custom dimension, scope **Event**, event parameter `cta`, name
   `CTA`. (Content group needs no setup; it is a built-in dimension.)

While no id is set, nothing ships: no script, no listener, no cookie, and
the privacy page says the site runs no visitor analytics. An id that is not
shaped like `G-…` is ignored rather than put into the page.

## Implementation

- **`src/lib/site.ts`**: `ANALYTICS` (`gaMeasurementId`, `domain`,
  `googleSiteVerification`) and `gaMeasurementId()`, the single check every
  component uses.
- **`src/components/Analytics.astro`**: rendered once in `<head>` by
  `BaseLayout.astro`. A small inline script loads `gtag.js` **only when the
  page is on `miladebrahimi.me`** (or `www.`), so local previews and copies
  of the site are never counted. Config: `content_group` = page language,
  Google signals and ad personalization off. A delegated click listener
  sends `cta_click` for any element with `data-cta`.
- **`src/components/pages/ArticlePage.astro`**: on article pages, one
  `IntersectionObserver` on `#article-engagement-marker` (the author block
  after the body) sends `article_engagement` once when a reader reaches the
  end.
- **`.github/workflows/main.yml`**: passes `vars.PUBLIC_GA_MEASUREMENT_ID`
  to the build.

## Events

| Event | Trigger | Parameters |
|---|---|---|
| `page_view` | Every page load (automatic) | GA4 standard, plus `content_group` (`en`/`fa`/`ar`) |
| `cta_click` | Click on any element with `data-cta` | `cta` (the `data-cta` value) |
| `article_engagement` | Reader reaches the author block at the end of an article | (page is attached by GA4) |

`data-cta` values are the same on the English, Persian and Arabic version
of a page (e.g. `home-hero-videos`); the language comes from Content group
or the page path. Names are kebab-case `{context}-{action}`, for example
`home-hero-worksheet`, `coaching-apply`, `coaching-workshop`,
`contact-email`, `wheel-download`, `wheel-mecoach`, `mecoach-launch-home`,
`article-worksheet`, `header-worksheet`, `footer-youtube`. A new button only
needs a `data-cta` attribute.

## Search Console

The `miladebrahimi.me` property is already verified (not through a tag in
this site's code, so redeploys can't break it). What the site provides:

- **Sitemap**: `https://miladebrahimi.me/sitemap-index.xml` (also in
  `robots.txt`). Every URL lists its English, Persian and Arabic versions
  (`xhtml:link hreflang`). Old redirected addresses and the Persian/Arabic
  404 pages are left out.
- **hreflang** in each page's `<head>`, English as `x-default`.
- **Canonical** URL on every page, pointing to itself.
- `noindex` on 404 pages.

One-time checks in Search Console (Milad):

1. Sitemaps → submit `sitemap-index.xml` if it isn't listed yet, and check
   that the discovered page count grows to about 66.
2. URL inspection → `https://miladebrahimi.me/fa/` and
   `https://miladebrahimi.me/ar/` → Request indexing.
3. Settings → Associations → link the property to the GA4 property, so
   search queries also show inside GA4.

If Search Console ever asks for the HTML-tag method, put the tag's
`content` value in `ANALYTICS.googleSiteVerification`; the tag is then
added to every page.

## Privacy

GA4 sets analytics cookies and sends visit details to Google. Google
signals and ad personalization are off; nothing is used for advertising.
The privacy page says this in all three languages once GA4 is on. There is
no consent banner: Milad's audience is mainly outside the EU/UK. If the
site starts targeting the EU/UK, add a consent step (GA4 Consent Mode)
before relying on the data there.

## How to verify after switching on

1. Open <https://miladebrahimi.me/fa/>; GA4 → Reports → Realtime shows the
   visit within a minute, with Content group `fa`.
2. Click a button; Realtime → Events shows `cta_click`.
3. Read an article to the end; `article_engagement` appears once.
4. `/privacy/` (and `/fa/privacy/`, `/ar/privacy/`) names Google Analytics.
