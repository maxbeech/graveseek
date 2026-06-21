import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import CheckoutButton from "@/components/CheckoutButton";

export const metadata: Metadata = {
  title: "Plans & Pricing",
  description: "GraveSeek is free to search. Premium adds photo requests and family-tree export; Cemetery Pro adds bulk import, plot maps and analytics for cemetery administrators.",
  alternates: { canonical: "/pricing" },
};

const tiers = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    cadence: "forever",
    blurb: "Everything most people need to find a grave.",
    features: ["Unlimited record search", "Memorial & cemetery pages", "Browse by state, county & surname", "GPS directions to the cemetery", "Add memorials & corrections"],
    cta: { kind: "link" as const, href: "/", label: "Start searching" },
    highlight: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: "$7.99",
    cadence: "per month",
    blurb: "For active family-history researchers.",
    features: ["Everything in Free", "Photo requests from local volunteers", "Family-tree CSV export", "Memorial watch alerts", "Ad-free experience"],
    cta: { kind: "checkout" as const, tier: "premium", label: "Get Premium" },
    highlight: true,
  },
  {
    id: "pro",
    name: "Cemetery Pro",
    price: "$49",
    cadence: "per month",
    blurb: "For cemetery offices and associations.",
    features: ["Bulk CSV / Excel record import", "Interactive plot-map builder", "Embeddable search widget", "Visitor analytics", "Admin portal & API access"],
    cta: { kind: "checkout" as const, tier: "pro", label: "Start Cemetery Pro" },
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Pricing", href: "/pricing" }]} />
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-900">Plans &amp; pricing</h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-ink-700">
          Searching graves is free and always will be. Paid tiers add tools for serious researchers and the cemeteries that hold the records.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.id} className={`flex flex-col border bg-paper p-6 ${t.highlight ? "border-brass-400 ring-1 ring-brass-300" : "border-ink-200"}`}>
            {t.highlight && <span className="mb-3 inline-block w-fit bg-brass-400 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink-900">Most popular</span>}
            <h2 className="font-display text-xl font-semibold text-ink-900">{t.name}</h2>
            <p className="mt-1 text-[13.5px] text-ink-500">{t.blurb}</p>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="font-display text-4xl font-semibold text-ink-900">{t.price}</span>
              <span className="text-[13px] text-ink-400">{t.cadence}</span>
            </div>
            <ul className="mt-5 flex-1 space-y-2.5">
              {t.features.map((f) => (
                <li key={f} className="flex gap-2 text-[14px] text-ink-700">
                  <svg className="mt-0.5 h-4 w-4 shrink-0 stroke-moss-500" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              {t.cta.kind === "link" ? (
                <Link href={t.cta.href} className="block border border-ink-300 px-4 py-2.5 text-center text-[14px] font-semibold text-ink-800 transition hover:border-moss-500 hover:text-ink-900">{t.cta.label}</Link>
              ) : (
                <CheckoutButton tier={t.cta.tier} label={t.cta.label}
                  className={`w-full px-4 py-2.5 text-center text-[14px] font-semibold transition ${t.highlight ? "bg-brass-500 text-ink-950 hover:bg-brass-600" : "bg-moss-600 text-paper hover:bg-moss-700"}`} />
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-[13px] text-ink-400">
        Prices in USD. Premium and Cemetery Pro are billed through Stripe. Cancel anytime. Cemeteries with public-record obligations should contact us about bulk arrangements.
      </p>
    </div>
  );
}
