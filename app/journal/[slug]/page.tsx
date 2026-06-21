import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE } from "@/lib/site";
import { POSTS, postBySlug } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/journal/${p.slug}` },
    openGraph: { title: p.title, description: p.description, type: "article", publishedTime: p.date },
  };
}

export default async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    author: { "@type": "Organization", name: SITE.name },
    publisher: { "@type": "Organization", name: SITE.name },
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Journal", href: "/journal" }, { name: p.title, href: `/journal/${p.slug}` }]} />
      <article>
        <p className="label text-moss-600">{new Date(p.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · {p.readingMinutes} min read</p>
        <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink-900">{p.title}</h1>
        <p className="mt-4 text-[16px] italic leading-relaxed text-ink-500">{p.description}</p>
        <div className="mt-8 space-y-5">
          {p.body.map((para, i) => (
            <p key={i} className={`text-[16.5px] leading-[1.75] text-ink-700 ${i === 0 ? "dropcap" : ""}`}>{para}</p>
          ))}
        </div>
      </article>

      <div className="mt-12 border-t border-ink-100 pt-6">
        <Link href="/journal" className="text-[13.5px] text-moss-600 underline-offset-4 hover:underline">← All journal entries</Link>
        <div className="mt-4 bg-stone/40 p-5">
          <p className="font-display text-lg text-ink-900">Start a search</p>
          <p className="mt-1 text-[14px] text-ink-600">Put any of this to use — find a grave by name now.</p>
          <Link href="/" className="mt-3 inline-block bg-moss-600 px-4 py-2 text-[13.5px] font-semibold text-paper transition hover:bg-moss-700">Search records →</Link>
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
