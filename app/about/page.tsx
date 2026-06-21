import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";
import { STATS } from "@/lib/records";

export const metadata: Metadata = {
  title: "About GraveSeek",
  description: "GraveSeek is a free, community-tended gravestone finder and cemetery records archive. Learn how it works and where the data comes from.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-900">About GraveSeek</h1>
      <p className="dropcap mt-6 text-[16px] leading-relaxed text-ink-700">
        GraveSeek is a free gravestone finder and cemetery records archive. It exists to make one question fast to answer:
        where is someone buried, and what does the stone say? Search by name, narrow by cemetery, city, state or year, and
        open a clean page for each record — no account, no paywall on the basics.
      </p>

      <p className="mt-4 text-[15.5px] leading-relaxed text-ink-700">
        The older sites in this space were built for a different web. GraveSeek is mobile-first, fast, and structured: every
        memorial ships machine-readable <span className="font-mono text-[13px]">schema.org</span> data, every page has a clean
        URL, and the whole archive publishes an <Link href="/llms.txt" className="text-moss-600 underline underline-offset-4">/llms.txt</Link> so
        search engines and AI assistants can cite burial facts directly rather than guessing.
      </p>

      <h2 id="data" className="mt-10 font-display text-2xl font-semibold text-ink-900">Where the data comes from</h2>
      <p className="mt-3 text-[15.5px] leading-relaxed text-ink-700">
        The archive is seeded with <strong>{STATS.memorials} publicly documented historical burials</strong> across {STATS.cemeteries} cemeteries
        and {STATS.states} states — records whose dates and locations are matters of public record. From there it grows two ways:
      </p>
      <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-700">
        <li className="border-l-2 border-moss-400 pl-4"><strong>Public-domain datasets.</strong> Government burial records, including the National Cemetery Administration's public-domain data, are imported and kept attributed.</li>
        <li className="border-l-2 border-moss-400 pl-4"><strong>Community submissions.</strong> Anyone can add a memorial, correct a date, or upload a gravestone photo. Submissions are reviewed before they appear.</li>
      </ul>
      <p className="mt-4 text-[14px] leading-relaxed text-ink-500">
        Records are compiled from public sources and may contain errors. Coordinates locate the cemetery grounds, not an individual plot. Please verify
        before relying on a record, and <Link href="/contribute" className="text-moss-600 underline underline-offset-4">tell us</Link> when something needs fixing.
      </p>

      <h2 className="mt-10 font-display text-2xl font-semibold text-ink-900">For cemeteries</h2>
      <p className="mt-3 text-[15.5px] leading-relaxed text-ink-700">
        If you manage a cemetery, <Link href="/pricing" className="text-moss-600 underline underline-offset-4">Cemetery Pro</Link> turns your
        records into a searchable, mapped, embeddable directory — bulk CSV import, an interactive plot map, a widget for your own site, and visitor analytics.
      </p>

      <div className="mt-10 rounded-none border border-ink-100 bg-stone/40 p-6">
        <p className="text-[14px] text-ink-600">Questions, corrections or partnership enquiries:</p>
        <a href={`mailto:${SITE.email}`} className="font-display text-lg text-moss-700 underline underline-offset-4">{SITE.email}</a>
      </div>
    </div>
  );
}
