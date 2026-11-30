# Product export for miladebrahimi.me

> **برای میلاد:** این فایل را در جلسه‌ای که محصول را آنجا می‌سازید بدهید و بگویید:
> «این فایل را بخوان و برای این محصول یک خروجی طبق همین قالب بساز.»
> خروجی یک فایل `product-export-<slug>.md` است، به‌علاوهٔ یک پوشهٔ عکس. هر دو را به
> جلسهٔ سایت بیاورید تا صفحهٔ محصول به سه زبان ساخته شود. آن جلسه به سایت دست نمی‌زند.

This file tells a product session (ME.Coach, ME.English, ME.Studio, a course,
a planner…) how to describe its product for the website. The website session
turns the export into `/products/<slug>/` in English, Persian and Arabic and
lists it on `/products/` under its category.

## Rules

1. **Hand-off only.** Do not change the website, its repository or the
   `public_html` folders from the product session. The export is the only
   thing that moves.
2. **Only what is true today.** No invented numbers, users, ratings,
   testimonials, results or dates. A price or a launch date only if Milad has
   confirmed it for public use.
3. **For visitors, not for the team.** Plain language about what the product
   does for the person using it. No internal notes, admin or staging links,
   keys, passwords, customer data or private emails.
4. **English.** The website session writes the Persian and Arabic versions.
   If the product already has its own Persian or Arabic wording (for example
   its app interface), add it under "Own translations" so the site matches.

## Format

Copy everything from the line below into `product-export-<slug>.md` and fill
it in. Leave a field empty rather than guessing.

---

```markdown
---
title: ""            # product name as people see it, e.g. "ME.Coach"
slug: ""             # its address: "me-coach" → miladebrahimi.me/products/me-coach/
tagline: ""          # one line, under 60 characters
description: ""      # 1–2 sentences, under 160 characters (shown by Google)
category: ""         # apps | print | digital | courses
status: ""           # available | free | coming-soon | beta
launchDate: ""       # YYYY-MM-DD, only for coming-soon with a confirmed date
url: ""              # where people get or use it (full URL, or a /path on the same host)
urlFa: ""            # the Persian version of that link, if there is one
urlAr: ""            # the Arabic version of that link, if there is one
cta: ""              # button text, e.g. "Start the free trial"
price: ""            # only if Milad confirmed it, exactly as it should appear
platforms: []        # e.g. ["Web", "iOS", "Android"]
languages: []        # languages of the product itself, e.g. ["English", "Persian"]
pillar: ""           # time-engineering | self-coaching | balance (or empty)
book: ""             # self-coaching-blueprint | time-engineering | the-balance-book (or empty)
features:            # 3–6 short lines: what it does for the person
  - ""
audience: ""         # one sentence: who it is made for
---

## About the product

Two to four short paragraphs: what it is, the problem it solves, how a
person uses it in a normal day or week, and how it connects to the books or
the Balance Wheel if it does.

## Images

One line per file in the images folder: `file-name.png`: what it shows.
That line becomes the image's description for screen readers and Google.

- Main image: at least 1600 px wide, PNG or WebP. Avoid text that only one
  language can read, if possible.
- Screenshots: up to 6, same format.

## Own translations (optional)

The product's own Persian and Arabic wording for its name, tagline, button
or key terms, if it has them.

## Notes for Milad (not published)

Anything the website session should ask Milad before publishing.
```

## What the website session does with it

1. Checks the export against the rules above and asks Milad about anything
   unclear (and every price or date).
2. Copies the images to `public/images/products/<slug>/`.
3. Writes `src/content/products/<slug>.md` (fields as above; `urlFa`/`urlAr`
   go into the translations) and the Persian and Arabic versions in
   `src/content/products-i18n/{fa,ar}/<slug>.md`.
4. Builds, runs every check, shows Milad the page, and publishes only after
   his approval.
