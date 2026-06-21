import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { surnameIndex, memorialsBySurnameSlug, fullName } from "@/lib/records";

export const dynamicParams = false;

export function generateStaticParams() {
  return surnameIndex().map((n) => ({ surname: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ surname: string }> }): Promise<Metadata> {
  const { surname } = await params;
  const records = memorialsBySurnameSlug(surname);
  if (records.length === 0) return {};
  const last = records[0].last;
  return {
    title: `Find ${last} Graves & Memorials`,
    description: `Burial records for the surname ${last}: ${records.length} indexed grave${records.length === 1 ? "" : "s"} with cemeteries, dates and locations on GraveSeek.`,
    alternates: { canonical: `/names/${surname}` },
  };
}

export default async function SurnamePage({ params }: { params: Promise<{ surname: string }> }) {
  const { surname } = await params;
  const records = memorialsBySurnameSlug(surname);
  if (records.length === 0) notFound();
  const last = records[0].last;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Names", href: "/names" }, { name: last, href: `/names/${surname}` }]} />

      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.5rem]">Find {last} graves</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-600">
        {records.length} indexed grave{records.length === 1 ? "" : "s"} under the surname <strong className="text-ink-800">{last}</strong>. Open a memorial for the burial location, dates and gravestone details.
      </p>

      <ul className="mt-8 divide-y divide-ink-100 border-y border-ink-100">
        {records.map((m) => (
          <li key={m.id}>
            <Link href={`/memorial/${m.id}`} className="flex items-baseline justify-between gap-4 py-4 transition hover:text-moss-700">
              <span>
                <span className="font-display text-[1.15rem] font-medium text-ink-900">{fullName(m)}</span>
                <span className="ml-2 text-[13px] text-ink-400">{m.occupation}</span>
                <span className="mt-0.5 block text-[12.5px] text-ink-400">{m.cemetery.name}, {m.cemetery.city} {m.cemetery.state}</span>
              </span>
              <span className="tabular shrink-0 text-[13px] text-ink-400">{m.birth}–{m.death}</span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-[13.5px] text-ink-500">
        Researching the {last} family?{" "}
        <Link href="/contribute" className="text-moss-600 underline underline-offset-4">Add a {last} memorial</Link> the archive is missing.
      </p>
    </div>
  );
}
