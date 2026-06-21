# Changelog

## 0.1.0 — 2026-06-21

Initial release of GraveSeek — a free gravestone finder and cemetery records archive.

### Added
- **Search.** Live name search with state filter, backed by `/api/search` over a
  deterministic in-memory index (`lib/search.ts`). Forename/surname matched
  independently with relevance ranking.
- **Directory.** Programmatic pages for memorials, cemeteries, states, counties
  and surnames, with A–Z indexes. All statically generated.
- **Seed dataset.** 41 publicly documented historical burials across 19
  cemeteries and 8 states (`lib/data/*`).
- **Structured data (GEO).** schema.org `Person`, `Grave`, `Cemetery`,
  `BreadcrumbList`, `FAQPage` and `Article` JSON-LD; `/llms.txt`, `sitemap.xml`,
  `robots.txt`.
- **Contribute flow.** Community submission form (`/contribute`) posting to
  `/api/submit`, which acknowledges receipt and stores to Postgres when wired.
- **Monetisation.** `/pricing` with Free / Premium / Cemetery Pro tiers; Stripe
  checkout via `/api/checkout`, env-gated and degrading to "early access".
- **Journal.** Three long-form guides on finding graves, reading headstones and
  genealogy research.
- **Brand & design system.** "The Archive" — limestone paper, slate ink,
  verdigris and brass accents; custom headstone mark, favicon and OG image.
- **Upgrade path.** Drizzle/Neon schema (`lib/db/schema.ts`) documented for
  swapping the seed arrays for a live database.
- **Tests.** `data`, `search` and `seo` suites covering referential integrity,
  search correctness and the SEO surface.
