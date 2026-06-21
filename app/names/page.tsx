import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { surnameIndex } from "@/lib/records";

export const metadata: Metadata = {
  title: "Find a Grave by Surname — Name Index",
  description: "Browse burial records by surname. Find graves and memorials by last name on GraveSeek.",
  alternates: { canonical: "/names" },
};

export default function NamesIndex() {
  const names = surnameIndex();
  // Group by first letter for an A–Z index.
  const groups = new Map<string, typeof names>();
  for (const n of names) {
    const letter = n.last[0].toUpperCase();
    const arr = groups.get(letter) ?? [];
    arr.push(n);
    groups.set(letter, arr);
  }
  const letters = [...groups.keys()].sort();

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Names", href: "/names" }]} />
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-[2.5rem]">Find a grave by surname</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-600">
        Browse the family names in the archive. Each opens a landing page gathering every indexed grave under that surname.
      </p>
      <div className="mt-8 space-y-7">
        {letters.map((letter) => (
          <section key={letter}>
            <h2 className="font-display text-lg font-semibold text-moss-600">{letter}</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {groups.get(letter)!.map((n) => (
                <li key={n.slug}>
                  <Link href={`/names/${n.slug}`} className="border border-ink-200 bg-paper px-3 py-1.5 text-[13.5px] text-ink-700 transition hover:border-moss-500 hover:text-ink-900">
                    {n.last} <span className="text-ink-400">· {n.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
