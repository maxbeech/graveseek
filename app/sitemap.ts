import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { STATES } from "@/lib/data/states";
import { CEMETERIES, ALL_MEMORIALS, countiesInState, surnameIndex } from "@/lib/records";
import { POSTS } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const urls: MetadataRoute.Sitemap = [
    { url: SITE.url, lastModified: now, priority: 1 },
    { url: `${SITE.url}/states`, lastModified: now, priority: 0.8 },
    { url: `${SITE.url}/cemeteries`, lastModified: now, priority: 0.8 },
    { url: `${SITE.url}/names`, lastModified: now, priority: 0.8 },
    { url: `${SITE.url}/journal`, lastModified: now, priority: 0.6 },
    { url: `${SITE.url}/about`, lastModified: now, priority: 0.5 },
    { url: `${SITE.url}/contribute`, lastModified: now, priority: 0.5 },
    { url: `${SITE.url}/pricing`, lastModified: now, priority: 0.5 },
  ];

  for (const s of STATES) {
    urls.push({ url: `${SITE.url}/graves/${s.slug}`, lastModified: now, priority: 0.6 });
    for (const co of countiesInState(s.abbr)) {
      urls.push({ url: `${SITE.url}/graves/${s.slug}/${co.slug}`, lastModified: now, priority: 0.5 });
    }
  }
  for (const c of CEMETERIES) urls.push({ url: `${SITE.url}/cemetery/${c.id}`, lastModified: now, priority: 0.7 });
  for (const m of ALL_MEMORIALS) urls.push({ url: `${SITE.url}/memorial/${m.id}`, lastModified: now, priority: 0.7 });
  for (const n of surnameIndex()) urls.push({ url: `${SITE.url}/names/${n.slug}`, lastModified: now, priority: 0.5 });
  for (const p of POSTS) urls.push({ url: `${SITE.url}/journal/${p.slug}`, lastModified: now, priority: 0.5 });

  return urls;
}
