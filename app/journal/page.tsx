import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "The Journal — Guides to Finding Graves & Reading Stones",
  description: "Practical guides on finding graves online, reading headstones, and using cemetery records for genealogy research.",
  alternates: { canonical: "/journal" },
};

export default function Journal() {
  const posts = POSTS.slice().sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Journal", href: "/journal" }]} />
      <h1 className="font-display text-4xl font-semibold tracking-tight text-ink-900">The Journal</h1>
      <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-ink-700">
        Field notes on finding graves, reading what&apos;s carved on a stone, and turning burial records into family history.
      </p>
      <ul className="mt-9 divide-y divide-ink-100 border-y border-ink-100">
        {posts.map((p) => (
          <li key={p.slug} className="py-6">
            <Link href={`/journal/${p.slug}`} className="group block">
              <p className="label text-ink-400">{new Date(p.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {p.readingMinutes} min</p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ink-900 transition group-hover:text-moss-700">{p.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{p.description}</p>
              <span className="mt-2 inline-block text-[13px] text-moss-600">Read →</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
