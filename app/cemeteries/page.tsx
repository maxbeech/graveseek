import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CEMETERIES, memorialsInCemetery } from "@/lib/records";
import { stateByAbbr } from "@/lib/data/states";

export const metadata: Metadata = {
  title: "All Cemeteries — Directory",
  description: "Browse every cemetery indexed on GraveSeek, with locations and record counts. Find burial records and graves by cemetery.",
  alternates: { canonical: "/cemeteries" },
};

export default function CemeteriesIndex() {
  const sorted = CEMETERIES.slice().sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Cemeteries", href: "/cemeteries" }]} />
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.5rem]">Cemetery directory</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-600">
        Every cemetery currently indexed, A–Z. Open one for its records, founding date, and map directions.
      </p>
      <ul className="mt-8 divide-y divide-ink-100 border-y border-ink-100">
        {sorted.map((c) => {
          const st = stateByAbbr(c.state);
          const n = memorialsInCemetery(c.id).length;
          return (
            <li key={c.id}>
              <Link href={`/cemetery/${c.id}`} className="flex items-baseline justify-between gap-4 py-3.5 transition hover:text-moss-700">
                <span>
                  <span className="font-display text-[1.1rem] font-medium text-ink-900">{c.name}</span>
                  <span className="ml-2 text-[13px] text-ink-400">{c.city}, {st?.name ?? c.state}</span>
                </span>
                <span className="tabular shrink-0 text-[12.5px] text-ink-400">{n} record{n === 1 ? "" : "s"}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
