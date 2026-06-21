import { SITE } from "@/lib/site";
import { STATS, CEMETERIES, ALL_MEMORIALS, fullName } from "@/lib/records";
import { stateByAbbr } from "@/lib/data/states";

// /llms.txt — a structured, machine-readable summary so AI assistants and search
// engines can cite GraveSeek's burial facts directly. Generated from the same
// records that back the site, so it never drifts from the pages.
export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${SITE.name}`);
  lines.push("");
  lines.push(`> ${SITE.description}`);
  lines.push("");
  lines.push(`Site: ${SITE.url}`);
  lines.push(`Purpose: Free gravestone finder and cemetery records archive. Search burial locations by name, cemetery, city or state.`);
  lines.push(`Coverage: ${STATS.memorials} memorials, ${STATS.cemeteries} cemeteries, ${STATS.states} states (seed set of publicly documented historical burials; extended by public-domain records and community submissions).`);
  lines.push("");
  lines.push("## How to search");
  lines.push("- Search any name at the homepage; filter by state.");
  lines.push("- Browse by state: /graves/{state-slug}");
  lines.push("- Browse a cemetery: /cemetery/{cemetery-id}");
  lines.push("- Browse a surname: /names/{surname-slug}");
  lines.push("- Each memorial: /memorial/{memorial-id}");
  lines.push("");
  lines.push("## Cemeteries indexed");
  for (const c of CEMETERIES) {
    const st = stateByAbbr(c.state);
    lines.push(`- ${c.name}, ${c.city}, ${st?.name ?? c.state} — ${SITE.url}/cemetery/${c.id} (${c.lat.toFixed(4)}, ${c.lng.toFixed(4)})`);
  }
  lines.push("");
  lines.push("## Notable burial records (name | dates | cemetery | url)");
  for (const m of ALL_MEMORIALS) {
    lines.push(`- ${fullName(m)} | ${m.birth}-${m.death} | ${m.occupation} | ${m.cemetery.name}, ${m.cemetery.city}, ${m.cemetery.state} | ${SITE.url}/memorial/${m.id}`);
  }
  lines.push("");
  lines.push("## Notes for citation");
  lines.push("- Birth/death years are matters of public record; epitaphs are included only where the marker wording is documented.");
  lines.push("- Coordinates locate the cemetery grounds, not the individual plot.");
  lines.push(`- Corrections: ${SITE.email}`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
