# GraveSeek

Free gravestone finder and cemetery records archive. Search burial locations by
name, cemetery, city or state; open a clean page for every record; contribute
memorials and photos. Built mobile-first with a machine-readable structured-data
layer so search engines and AI assistants can cite burial facts directly.

- **Live:** https://graveseek.vercel.app
- **Stack:** Next.js 16 (App Router, TypeScript) · Tailwind CSS v4 · Vercel
- **Optional:** Neon Postgres + Drizzle ORM (community submissions, Cemetery Pro) · Stripe (premium tiers)

## How it works

The public directory renders **statically from bundled, typed records** in
`lib/data/*` — a curated seed of publicly documented historical burials. This
keeps the build deterministic and fast and means the site has no runtime data
dependency: it cannot half-fail on a database outage.

The data shapes mirror `lib/db/schema.ts` (Drizzle). When a Neon Postgres
instance is provisioned, the same shapes back community submissions, photo
requests and the Cemetery Pro portal — see **Upgrade path** below.

### Routes

| Route | Purpose |
| --- | --- |
| `/` | Hero + live search (`/api/search`) |
| `/memorial/[id]` | Individual memorial (schema.org `Person` + `Grave`) |
| `/cemetery/[id]` | Cemetery page (schema.org `Cemetery`) |
| `/graves/[state]` | State directory (counties + cemeteries) |
| `/graves/[state]/[county]` | County directory |
| `/states`, `/cemeteries`, `/names` | A–Z indexes |
| `/names/[surname]` | "Find [surname] graves" landing |
| `/journal`, `/journal/[slug]` | Guides (schema.org `Article`) |
| `/contribute`, `/pricing`, `/about` | Conversion + info |
| `/llms.txt`, `/sitemap.xml`, `/robots.txt` | GEO + SEO artifacts |

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # tsc --noEmit
npm test             # data + search + seo suites
```

## Environment

All optional. Without them the site is fully functional (search, directory,
contribute form acknowledges receipt, premium tiers show "early access").

| Var | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon Postgres connection (enables submission storage) |
| `STRIPE_SECRET_KEY` | Stripe API key (enables checkout) |
| `STRIPE_PRICE_PREMIUM` / `STRIPE_PRICE_PRO` | Stripe price IDs per tier |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL for checkout redirects |

## Upgrade path: live database

1. Provision Neon via the Vercel Marketplace integration (injects `DATABASE_URL`).
2. `npx drizzle-kit push` to apply `lib/db/schema.ts`.
3. Seed from `lib/data/*` and wire the insert in `app/api/submit/route.ts`.
4. Swap the static record helpers in `lib/records.ts` for Drizzle queries.

## Data & accuracy

Seed records are publicly documented historical burials; epitaphs appear only
where the marker wording itself is documented. Coordinates locate the cemetery
grounds, not the individual plot. Records are community-contributed and
public-domain — verify before relying on them, and submit corrections at
`/contribute`.
