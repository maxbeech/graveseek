import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { STATES } from "@/lib/data/states";
import { cemeteryCount } from "@/lib/records";

export const metadata: Metadata = {
  title: "Browse Cemeteries & Grave Records by State",
  description: "Browse cemeteries and burial records across all 50 US states and the District of Columbia. Find a grave by state on GraveSeek.",
  alternates: { canonical: "/states" },
};

export default function StatesIndex() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "States", href: "/states" }]} />
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.5rem]">Browse by state</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-600">
        Every US state and the District of Columbia. Numbers show how many cemeteries are indexed so far — states without records are waiting for their first community contribution.
      </p>
      <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-ink-100 bg-ink-100 sm:grid-cols-3 lg:grid-cols-4">
        {STATES.map((s) => {
          const n = cemeteryCount(s.abbr);
          return (
            <li key={s.abbr}>
              <Link href={`/graves/${s.slug}`} className="flex items-baseline justify-between bg-paper px-4 py-3 transition hover:bg-moss-50">
                <span className="text-[14.5px] text-ink-800">{s.name}</span>
                <span className={`tabular text-[12px] ${n > 0 ? "text-moss-600" : "text-ink-300"}`}>{n || "—"}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
