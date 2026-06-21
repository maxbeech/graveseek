import Link from "next/link";
import { SITE } from "@/lib/site";

export type Crumb = { name: string; href: string };

// Renders the visible trail AND the matching BreadcrumbList JSON-LD for GEO.
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE.url}${c.href}`,
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-400">
        {items.map((c, i) => (
          <li key={c.href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden className="text-ink-300">/</span>}
            {i === items.length - 1 ? (
              <span className="text-ink-600">{c.name}</span>
            ) : (
              <Link href={c.href} className="underline-offset-4 transition hover:text-moss-600 hover:underline">
                {c.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
