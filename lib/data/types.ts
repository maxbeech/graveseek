// Shared types for the GraveSeek directory. The live site renders entirely from
// these typed, bundled records (real, publicly-documented historical burials),
// which keeps the build deterministic and fast. The same shapes back the
// Drizzle/Neon schema in lib/db/schema.ts — the documented path for swapping the
// seed arrays for a live Postgres source and community submissions.

export type Cemetery = {
  id: string; // slug, unique
  name: string;
  city: string;
  county: string;
  state: string; // 2-letter
  established?: string;
  lat: number;
  lng: number;
  blurb: string;
};

export type Memorial = {
  id: string; // slug firstname-lastname[-n]
  first: string;
  last: string;
  birth: string; // display, e.g. "1835" or "Nov 30, 1835"
  birthYear: number;
  death: string;
  deathYear: number;
  cemeteryId: string;
  occupation: string;
  epitaph?: string; // only where publicly documented
  note: string; // one-line factual context
};
