import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";
import { ALL_MEMORIALS, memorialById, memorialsInCemetery, fullName, surnameSlug } from "@/lib/records";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_MEMORIALS.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const m = memorialById(id);
  if (!m) return {};
  const name = fullName(m);
  return {
    title: `${name} (${m.birth}–${m.death}) — Grave & Memorial`,
    description: `${name}, ${m.occupation}, is buried at ${m.cemetery.name} in ${m.cemetery.city}, ${m.stateName}. Find the burial location, dates and gravestone details on GraveSeek.`,
    alternates: { canonical: `/memorial/${m.id}` },
    openGraph: { title: `${name} — Grave & Memorial`, type: "profile" },
  };
}

export default async function MemorialPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = memorialById(id);
  if (!m) notFound();

  const name = fullName(m);
  const others = memorialsInCemetery(m.cemeteryId).filter((x) => x.id !== m.id).slice(0, 8);

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    givenName: m.first,
    familyName: m.last,
    birthDate: m.birthYear,
    deathDate: m.deathYear,
    description: m.note,
    jobTitle: m.occupation,
    ...(m.epitaph ? { award: m.epitaph } : {}),
  };
  const graveLd = {
    "@context": "https://schema.org",
    "@type": "Grave",
    name: `Grave of ${name}`,
    containedInPlace: {
      "@type": "Cemetery",
      name: m.cemetery.name,
      address: { "@type": "PostalAddress", addressLocality: m.cemetery.city, addressRegion: m.cemetery.state, addressCountry: "US" },
      geo: { "@type": "GeoCoordinates", latitude: m.cemetery.lat, longitude: m.cemetery.lng },
    },
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Breadcrumbs items={[
        { name: "Home", href: "/" },
        { name: m.stateName, href: `/graves/${m.stateSlug}` },
        { name: m.cemetery.name, href: `/cemetery/${m.cemetery.id}` },
        { name, href: `/memorial/${m.id}` },
      ]} />

      <article>
        <div className="flex items-start gap-5">
          {/* Headstone figure */}
          <svg viewBox="0 0 80 96" className="h-24 w-20 shrink-0" aria-hidden="true">
            <path d="M14 92 L14 38 C14 18 26 10 40 10 C54 10 66 18 66 38 L66 92 Z" className="fill-stone stroke-ink-300" strokeWidth="1.5" />
            <line x1="24" y1="34" x2="56" y2="34" className="stroke-ink-300" strokeWidth="1.4" />
            <text x="40" y="52" textAnchor="middle" className="fill-ink-500" style={{ fontSize: 8, fontFamily: "var(--font-mono)" }}>{m.first.slice(0, 1)}{m.last.slice(0, 1)}</text>
            <text x="40" y="66" textAnchor="middle" className="fill-ink-400" style={{ fontSize: 6 }}>{m.birthYear}</text>
            <text x="40" y="76" textAnchor="middle" className="fill-ink-400" style={{ fontSize: 6 }}>{m.deathYear}</text>
          </svg>
          <div>
            <p className="label text-moss-600">{m.occupation}</p>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.5rem]">{name}</h1>
            <p className="tabular mt-1 text-[15px] text-ink-500">{m.birth} – {m.death}</p>
          </div>
        </div>

        {m.epitaph && (
          <blockquote className="mt-6 border-l-2 border-brass-400 bg-brass-100/40 px-5 py-3 font-display text-lg italic text-ink-700">
            “{m.epitaph}”
            <span className="mt-1 block text-[12px] not-italic text-ink-400">Inscribed on the marker</span>
          </blockquote>
        )}

        <p className="dropcap mt-6 text-[16px] leading-relaxed text-ink-700">{m.note}</p>

        {/* Burial location */}
        <div className="mt-8 border border-ink-100 bg-white">
          <div className="border-b border-ink-100 px-5 py-3">
            <p className="label text-ink-400">Burial location</p>
          </div>
          <dl className="grid gap-px bg-ink-100 sm:grid-cols-2">
            {[
              { k: "Cemetery", v: <Link href={`/cemetery/${m.cemetery.id}`} className="text-moss-600 underline-offset-4 hover:underline">{m.cemetery.name}</Link> },
              { k: "City", v: m.cemetery.city },
              { k: "County", v: m.cemetery.county },
              { k: "State", v: <Link href={`/graves/${m.stateSlug}`} className="text-moss-600 underline-offset-4 hover:underline">{m.stateName}</Link> },
              { k: "Coordinates", v: <span className="tabular">{m.cemetery.lat.toFixed(4)}, {m.cemetery.lng.toFixed(4)}</span> },
              { k: "Map", v: <a href={`https://www.google.com/maps?q=${m.cemetery.lat},${m.cemetery.lng}`} target="_blank" rel="noopener noreferrer" className="text-moss-600 underline-offset-4 hover:underline">Open in Maps ↗</a> },
            ].map((row) => (
              <div key={row.k} className="bg-paper px-5 py-3">
                <dt className="text-[12px] uppercase tracking-wide text-ink-400">{row.k}</dt>
                <dd className="mt-0.5 text-[14.5px] text-ink-800">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-[13px]">
          <Link href={`/names/${surnameSlug(m.last)}`} className="border border-ink-200 px-3 py-1.5 text-ink-600 transition hover:border-moss-500 hover:text-ink-900">More graves named {m.last} →</Link>
          <Link href="/contribute" className="border border-ink-200 px-3 py-1.5 text-ink-600 transition hover:border-moss-500 hover:text-ink-900">Request a photo / suggest an edit</Link>
        </div>

        {others.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-xl font-semibold text-ink-900">Others at {m.cemetery.name}</h2>
            <ul className="mt-3 divide-y divide-ink-100 border-y border-ink-100">
              {others.map((o) => (
                <li key={o.id}>
                  <Link href={`/memorial/${o.id}`} className="flex items-baseline justify-between gap-4 py-2.5 transition hover:text-moss-700">
                    <span className="text-[15px] text-ink-800">{fullName(o)}</span>
                    <span className="tabular shrink-0 text-[13px] text-ink-400">{o.birth}–{o.death}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-10 border-t border-ink-100 pt-4 text-[12px] leading-relaxed text-ink-400">
          Record compiled from public sources for {name}. Spotted an error?{" "}
          <Link href="/contribute" className="text-moss-600 underline underline-offset-4">Suggest a correction</Link>. Coordinates locate the cemetery grounds, not the individual plot.
        </p>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graveLd) }} />
    </div>
  );
}
