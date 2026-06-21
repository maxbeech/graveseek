import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { STATES, stateBySlug } from "@/lib/data/states";
import { cemeteriesInState, countiesInState, memorialsInState, countySlug, fullName } from "@/lib/records";

export const dynamicParams = false;

export function generateStaticParams() {
  return STATES.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state } = await params;
  const s = stateBySlug(state);
  if (!s) return {};
  const n = cemeteriesInState(s.abbr).length;
  return {
    title: `Cemeteries & Grave Records in ${s.name}`,
    description: `Find cemeteries and burial records across ${s.name}. ${n} cemeter${n === 1 ? "y" : "ies"} indexed, browsable by county. Search graves by name on GraveSeek.`,
    alternates: { canonical: `/graves/${s.slug}` },
  };
}

export default async function StateGravesPage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const s = stateBySlug(state);
  if (!s) notFound();

  const counties = countiesInState(s.abbr);
  const cemeteries = cemeteriesInState(s.abbr);
  const records = memorialsInState(s.abbr);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "States", href: "/states" }, { name: s.name, href: `/graves/${s.slug}` }]} />

      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.5rem]">Cemeteries &amp; grave records in {s.name}</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-600">
        {cemeteries.length > 0
          ? `${cemeteries.length} cemeter${cemeteries.length === 1 ? "y" : "ies"} and ${records.length} memorial${records.length === 1 ? "" : "s"} indexed across ${counties.length} count${counties.length === 1 ? "y" : "ies"} in ${s.name}. Browse by county, or open a cemetery to see its records.`
          : `No ${s.name} cemeteries are indexed yet. This page grows as the community contributes — be the first to add a ${s.name} memorial.`}
      </p>

      {counties.length > 0 ? (
        <div className="mt-8 space-y-8">
          {counties.map((co) => (
            <section key={co.slug}>
              <h2 className="flex items-baseline justify-between font-display text-xl font-semibold text-ink-900">
                <Link href={`/graves/${s.slug}/${co.slug}`} className="underline-offset-4 hover:text-moss-600 hover:underline">{co.county}</Link>
                <span className="text-[12px] font-normal text-ink-400">{co.cemeteries.length} cemeter{co.cemeteries.length === 1 ? "y" : "ies"}</span>
              </h2>
              <ul className="mt-3 grid gap-px overflow-hidden border border-ink-100 bg-ink-100 sm:grid-cols-2">
                {co.cemeteries.map((c) => (
                  <li key={c.id}>
                    <Link href={`/cemetery/${c.id}`} className="block h-full bg-paper p-4 transition hover:bg-moss-50">
                      <span className="font-display text-[1.05rem] font-medium text-ink-900">{c.name}</span>
                      <span className="mt-0.5 block text-[12.5px] text-ink-500">{c.city}, {c.state}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-ink-300 bg-stone/30 p-8 text-center">
          <p className="text-[15px] text-ink-600">Help start the {s.name} archive.</p>
          <Link href="/contribute" className="mt-4 inline-block bg-moss-600 px-5 py-2.5 text-[14px] font-semibold text-paper transition hover:bg-moss-700">Add a {s.name} memorial</Link>
        </div>
      )}

      {records.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold text-ink-900">Notable {s.name} graves</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {records.slice(0, 16).map((m) => (
              <li key={m.id}>
                <Link href={`/memorial/${m.id}`} className="border border-ink-200 bg-paper px-3 py-1.5 text-[13px] text-ink-600 transition hover:border-moss-500 hover:text-ink-900">{fullName(m)}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
