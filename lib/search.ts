import { ALL_MEMORIALS, fullName, type MemorialFull } from "./records";

export type SearchQuery = {
  q?: string; // free text over name
  state?: string; // 2-letter abbr
  cemetery?: string; // cemetery id
  yearFrom?: number;
  yearTo?: number;
};

export type SearchResult = {
  id: string;
  name: string;
  birth: string;
  death: string;
  occupation: string;
  cemetery: string;
  city: string;
  state: string;
};

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

// Pure, deterministic search over the bundled records. Runs both at build time
// (homepage featured lists) and at request time via /api/search. No external
// data source, so it can never half-fail — it returns what the archive holds.
export function searchMemorials(query: SearchQuery): MemorialFull[] {
  const q = query.q ? norm(query.q) : "";
  const terms = q ? q.split(" ").filter(Boolean) : [];

  return ALL_MEMORIALS.filter((m) => {
    if (query.state && m.cemetery.state !== query.state) return false;
    if (query.cemetery && m.cemeteryId !== query.cemetery) return false;
    if (query.yearFrom != null && m.deathYear < query.yearFrom) return false;
    if (query.yearTo != null && m.deathYear > query.yearTo) return false;
    if (terms.length) {
      const hay = norm(`${fullName(m)} ${m.occupation} ${m.cemetery.name} ${m.cemetery.city}`);
      return terms.every((t) => hay.includes(t));
    }
    return true;
  }).sort((a, b) => {
    // Best match first: exact surname/forename hits float up, then alphabetical.
    if (terms.length) {
      const score = (m: MemorialFull) => {
        const last = norm(m.last), first = norm(m.first);
        let s = 0;
        for (const t of terms) {
          if (last === t) s += 3;
          else if (last.startsWith(t)) s += 2;
          if (first === t) s += 2;
          else if (first.startsWith(t)) s += 1;
        }
        return s;
      };
      const d = score(b) - score(a);
      if (d) return d;
    }
    return a.last.localeCompare(b.last) || a.first.localeCompare(b.first);
  });
}

export function toResult(m: MemorialFull): SearchResult {
  return {
    id: m.id,
    name: fullName(m),
    birth: m.birth,
    death: m.death,
    occupation: m.occupation,
    cemetery: m.cemetery.name,
    city: m.cemetery.city,
    state: m.cemetery.state,
  };
}
