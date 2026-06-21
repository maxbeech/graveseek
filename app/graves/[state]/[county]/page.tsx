import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { STATES, stateBySlug } from "@/lib/data/states";
import { countiesInState, memorialsInCemetery, fullName } from "@/lib/records";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { state: string; county: string }[] = [];
  for (const s of STATES) {
    for (const co of countiesInState(s.abbr)) {
      params.push({ state: s.slug, county: co.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ state: string; county: string }> }): Promise<Metadata> {
  const { state, county } = await params;
  const s = stateBySlug(state);
  if (!s) return {};
  const co = countiesInState(s.abbr).find((c) => c.slug === county);
  if (!co) return {};
  return {
    title: `${co.county} Cemeteries & Grave Records, ${s.name}`,
    description: `Cemeteries and burial records in ${co.county}, ${s.name}. ${co.cemeteries.length} cemeter${co.cemeteries.length === 1 ? "y" : "ies"} indexed on GraveSeek.`,
    alternates: { canonical: `/graves/${s.slug}/${co.slug}` },
  };
}

export default async function CountyGravesPage({ params }: { params: Promise<{ state: string; county: string }> }) {
  const { state, county } = await params;
  const s = stateBySlug(state);
  if (!s) notFound();
  const co = countiesInState(s.abbr).find((c) => c.slug === county);
  if (!co) notFound();

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <Breadcrumbs items={[
        { name: "Home", href: "/" },
        { name: s.name, href: `/graves/${s.slug}` },
        { name: co.county, href: `/graves/${s.slug}/${co.slug}` },
      ]} />

      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.3rem]">Cemeteries in {co.county}, {s.name}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-600">
        {co.cemeteries.length} cemeter{co.cemeteries.length === 1 ? "y" : "ies"} indexed in {co.county}. Open one to see its graves and burial records.
      </p>

      <div className="mt-8 space-y-6">
        {co.cemeteries.map((c) => {
          const records = memorialsInCemetery(c.id);
          return (
            <section key={c.id} className="border border-ink-100 bg-white">
              <div className="flex items-baseline justify-between border-b border-ink-100 px-5 py-3">
                <Link href={`/cemetery/${c.id}`} className="font-display text-lg font-semibold text-ink-900 underline-offset-4 hover:text-moss-600 hover:underline">{c.name}</Link>
                <span className="text-[12px] text-ink-400">{c.city} · {records.length} record{records.length === 1 ? "" : "s"}</span>
              </div>
              <ul className="flex flex-wrap gap-2 px-5 py-4">
                {records.slice(0, 10).map((m) => (
                  <li key={m.id}>
                    <Link href={`/memorial/${m.id}`} className="text-[13px] text-moss-600 underline-offset-4 hover:underline">{fullName(m)}</Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
