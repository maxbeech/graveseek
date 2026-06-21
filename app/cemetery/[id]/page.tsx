import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CEMETERIES, cemeteryById, memorialsInCemetery, fullName, countySlug } from "@/lib/records";
import { stateByAbbr } from "@/lib/data/states";

export const dynamicParams = false;

export function generateStaticParams() {
  return CEMETERIES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const c = cemeteryById(id);
  if (!c) return {};
  const st = stateByAbbr(c.state);
  const n = memorialsInCemetery(c.id).length;
  return {
    title: `${c.name} — ${c.city}, ${st?.name ?? c.state} | Records & Graves`,
    description: `${c.name} in ${c.city}, ${st?.name ?? c.state}. ${n} memorial${n === 1 ? "" : "s"} indexed${c.established ? `, established ${c.established}` : ""}. Find graves, burial records and GPS directions on GraveSeek.`,
    alternates: { canonical: `/cemetery/${c.id}` },
  };
}

export default async function CemeteryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const c = cemeteryById(id);
  if (!c) notFound();
  const st = stateByAbbr(c.state);
  const stateSlug = st?.slug ?? c.state.toLowerCase();
  const records = memorialsInCemetery(c.id);

  const ld = {
    "@context": "https://schema.org",
    "@type": "Cemetery",
    name: c.name,
    description: c.blurb,
    address: { "@type": "PostalAddress", addressLocality: c.city, addressRegion: c.state, addressCountry: "US" },
    geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng },
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <Breadcrumbs items={[
        { name: "Home", href: "/" },
        { name: st?.name ?? c.state, href: `/graves/${stateSlug}` },
        { name: c.county, href: `/graves/${stateSlug}/${countySlug(c.county)}` },
        { name: c.name, href: `/cemetery/${c.id}` },
      ]} />

      <p className="label text-moss-600">Cemetery · {c.city}, {c.state}</p>
      <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.5rem]">{c.name}</h1>
      <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-600">{c.blurb}</p>

      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 border-y border-ink-100 py-4 text-[13.5px]">
        <span><span className="text-ink-400">County</span> <Link href={`/graves/${stateSlug}/${countySlug(c.county)}`} className="text-ink-800 underline-offset-4 hover:text-moss-600 hover:underline">{c.county}</Link></span>
        {c.established && <span><span className="text-ink-400">Established</span> <span className="tabular text-ink-800">{c.established}</span></span>}
        <span><span className="text-ink-400">Records</span> <span className="tabular text-ink-800">{records.length}</span></span>
        <span><span className="text-ink-400">Coordinates</span> <span className="tabular text-ink-800">{c.lat.toFixed(4)}, {c.lng.toFixed(4)}</span></span>
        <a href={`https://www.google.com/maps?q=${c.lat},${c.lng}`} target="_blank" rel="noopener noreferrer" className="text-moss-600 underline-offset-4 hover:underline">Directions ↗</a>
      </div>

      <section className="mt-8">
        <h2 className="font-display text-xl font-semibold text-ink-900">Indexed graves at {c.name}</h2>
        <ul className="mt-4 grid gap-px overflow-hidden border border-ink-100 bg-ink-100 sm:grid-cols-2">
          {records.map((m) => (
            <li key={m.id}>
              <Link href={`/memorial/${m.id}`} className="flex h-full flex-col bg-paper p-4 transition hover:bg-moss-50">
                <span className="font-display text-[1.05rem] font-medium text-ink-900">{fullName(m)}</span>
                <span className="text-[12.5px] text-ink-500">{m.occupation}</span>
                <span className="tabular mt-2 text-[12.5px] text-ink-400">{m.birth} – {m.death}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[13.5px] text-ink-500">
          Buried here and not listed?{" "}
          <Link href="/contribute" className="text-moss-600 underline underline-offset-4">Add a memorial to {c.name}</Link>.
        </p>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
