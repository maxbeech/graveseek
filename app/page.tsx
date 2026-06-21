import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { SITE } from "@/lib/site";
import { STATES, CEMETERIES, ALL_MEMORIALS, STATS, fullName, cemeteryCount } from "@/lib/records";
import { HOME_FAQ } from "@/lib/faq";

const stateOptions = STATES.map((s) => ({ abbr: s.abbr, name: s.name }));
const featured = ALL_MEMORIALS.slice().sort((a, b) => a.deathYear - b.deathYear).slice(0, 8);
const statesWithRecords = STATES.filter((s) => cemeteryCount(s.abbr) > 0);

export default function Home() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const siteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }} />

      {/* Hero + search */}
      <section className="quarry border-b border-ink-100">
        <div className="mx-auto max-w-4xl px-6 pb-12 pt-14 text-center sm:pt-20">
          <p className="label text-moss-600">Gravestone finder &amp; cemetery records</p>
          <h1 className="mx-auto mt-3 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink-900 sm:text-[3.3rem]">
            Find a grave, a cemetery, and the story on the stone.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-600">
            Search burial records by name, cemetery, city or state. Free to use, no account needed —
            and open for anyone to add a memorial or a photograph.
          </p>
          <div className="mx-auto mt-7 max-w-2xl text-left">
            <SearchBox states={stateOptions} autofocus />
          </div>
          <p className="mt-3 text-[13px] text-ink-400">
            Try{" "}
            {["Lincoln", "Dickinson", "Tubman", "Disney"].map((n, i) => (
              <span key={n}>
                {i > 0 && ", "}
                <Link href={`/names`} className="text-moss-600 underline underline-offset-4">{n}</Link>
              </span>
            ))}
            {" "}— or browse by state below.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-ink-100">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-ink-100 px-6 sm:grid-cols-4">
          {[
            { n: STATS.memorials.toLocaleString(), l: "Memorials indexed" },
            { n: STATS.cemeteries.toLocaleString(), l: "Cemeteries" },
            { n: STATS.states.toLocaleString(), l: "States covered" },
            { n: STATS.surnames.toLocaleString(), l: "Surnames" },
          ].map((s) => (
            <div key={s.l} className="px-3 py-6 text-center">
              <div className="font-display text-3xl font-semibold tabular text-ink-900">{s.n}</div>
              <div className="mt-1 text-[12px] uppercase tracking-wide text-ink-400">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured memorials */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900">Notable records in the archive</h2>
          <Link href="/names" className="text-[13px] text-moss-600 underline-offset-4 hover:underline">All names →</Link>
        </div>
        <div className="mt-6 grid gap-px overflow-hidden border border-ink-100 bg-ink-100 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((m) => (
            <Link key={m.id} href={`/memorial/${m.id}`} className="group bg-paper p-5 transition hover:bg-moss-50">
              <div className="font-display text-[1.15rem] font-medium text-ink-900 group-hover:text-moss-700">{fullName(m)}</div>
              <div className="mt-0.5 text-[13px] text-ink-500">{m.occupation}</div>
              <div className="tabular mt-3 text-[13px] text-ink-400">{m.birth} – {m.death}</div>
              <div className="mt-1 text-[12.5px] text-ink-400">{m.cemetery.name}, {m.cemetery.city} {m.cemetery.state}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="border-y border-ink-100 bg-stone/40">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 sm:grid-cols-3">
          {[
            { h: "Built for the way people search", p: "Independent forename and surname matching, state and year filters, and a clean page for every record. Spelling drifted over the centuries — the search forgives it." },
            { h: "Machine-readable by design", p: "Every memorial ships schema.org Person data and a breadcrumb trail; the site publishes an /llms.txt so search engines and AI assistants can cite burial facts directly." },
            { h: "A community archive", p: "Seeded with documented historical burials and extended by public-domain records and your submissions. Add a name, fix a date, or upload a gravestone photo." },
          ].map((c) => (
            <div key={c.h}>
              <h3 className="font-display text-lg font-semibold text-ink-900">{c.h}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-600">{c.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Browse by state */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900">Browse cemeteries by state</h2>
        <p className="mt-2 max-w-2xl text-[14px] text-ink-500">Open a state to see its counties, cemeteries and the records held in each.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {statesWithRecords.map((s) => (
            <Link key={s.abbr} href={`/graves/${s.slug}`}
              className="border border-ink-200 bg-paper px-3 py-1.5 text-sm text-ink-600 transition hover:border-moss-500 hover:text-ink-900">
              {s.name} <span className="text-ink-400">· {cemeteryCount(s.abbr)}</span>
            </Link>
          ))}
          <Link href="/states" className="border border-dashed border-ink-300 bg-paper px-3 py-1.5 text-sm text-moss-600 transition hover:border-moss-500">
            All 51 states &amp; DC →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink-100 bg-stone/40">
        <div className="mx-auto max-w-3xl px-6 py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-900">Questions</h2>
          <dl className="mt-6 divide-y divide-ink-200">
            {HOME_FAQ.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-display text-[1.05rem] font-medium text-ink-900">{f.q}</dt>
                <dd className="mt-2 text-[14.5px] leading-relaxed text-ink-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-900">Know a grave we&apos;re missing?</h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] text-ink-600">Every record you add shortens the next person&apos;s search. Contributing takes a minute and is always free.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/contribute" className="bg-moss-600 px-6 py-3 text-[14px] font-semibold text-paper transition hover:bg-moss-700">Add a memorial</Link>
          <Link href="/pricing" className="border border-ink-300 px-6 py-3 text-[14px] font-semibold text-ink-700 transition hover:border-moss-500 hover:text-ink-900">See plans</Link>
        </div>
      </section>
    </>
  );
}
